import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Roots we scan for files
const projectRootAssets = path.join(__dirname, '..', '..', 'assets');
const projectRootAssetsCap = path.join(__dirname, '..', '..', 'Assets');
const backendLocalAssets = path.join(__dirname, '..', 'assets');

const assetRoots = [projectRootAssets, projectRootAssetsCap, backendLocalAssets];

let isIndexed = false;
/** Map of lowercase basename -> array of relative paths under /assets */
const basenameToRelPaths = new Map();

function indexAssetsOnce() {
  if (isIndexed) return;
  for (const root of assetRoots) {
    try {
      if (!fs.existsSync(root)) continue;
      walkAndIndex(root, root);
    } catch (_) {
      // ignore
    }
  }
  isIndexed = true;
}

function walkAndIndex(currentDir, root) {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      walkAndIndex(full, root);
    } else if (entry.isFile()) {
      const rel = path.relative(root, full).split(path.sep).join('/');
      const base = path.basename(entry.name).toLowerCase();
      const list = basenameToRelPaths.get(base) || [];
      list.push(rel);
      basenameToRelPaths.set(base, list);
    }
  }
}

function normalizeLeadingAssets(p) {
  // Ensure it starts with /assets and uses forward slashes
  let out = p.replace(/\\/g, '/');
  if (out.startsWith('/Assets')) out = '/assets' + out.substring('/Assets'.length);
  if (!out.startsWith('/assets')) out = '/assets/' + out;
  return out;
}

export function resolveAssetPath(input) {
  if (!input || typeof input !== 'string') return null;
  indexAssetsOnce();

  let val = input.trim();
  // If already a web path under /assets, normalize and return
  if (val.startsWith('/assets') || val.startsWith('/Assets')) {
    return encodeURI(normalizeLeadingAssets(val));
  }

  // Otherwise, try to match by basename anywhere under known roots
  const base = path.basename(val).toLowerCase();
  const candidates = basenameToRelPaths.get(base);
  if (candidates && candidates.length > 0) {
    // Prefer the shortest relative path (shallower directory) for determinism
    const best = candidates.slice().sort((a, b) => a.length - b.length)[0];
    return encodeURI(`/assets/${best}`);
  }

  // As a last resort, if a file exists at any absolute path, attempt to compute a rel path
  try {
    for (const root of assetRoots) {
      if (!fs.existsSync(root)) continue;
      const tryPath = path.join(root, val);
      if (fs.existsSync(tryPath)) {
        const rel = path.relative(root, tryPath).split(path.sep).join('/');
        return encodeURI(`/assets/${rel}`);
      }
    }
  } catch (_) {
    // ignore
  }

  // Could not resolve; return original string encoded (might still be a valid URL)
  return encodeURI(val);
}



