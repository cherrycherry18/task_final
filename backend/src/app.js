import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import routes from './routes/index.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true
}));
// Minimal request logger for diagnostics
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Static assets
// 1) Serve project-root assets at /assets (assign/assets)
// 2) Also serve backend-local assets at /assets (backend/assets)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRootAssets = path.join(__dirname, '..', '..', 'assets');
const backendLocalAssets = path.join(__dirname, '..', 'assets');
const projectRootAssetsCap = path.join(__dirname, '..', '..', 'Assets');
app.use('/assets', express.static(projectRootAssets));
app.use('/assets', express.static(backendLocalAssets));
app.use('/assets', express.static(projectRootAssetsCap));

const endpoints = [
  { method: 'GET', path: '/api/health' },
  { method: 'GET', path: '/api/new-collections' },
  { method: 'GET', path: '/api/why-choose-us' },
  { method: 'GET', path: '/api/rooms' },
  { method: 'GET', path: '/api/categories' },
  { method: 'GET', path: '/api/reviews' },
];

app.get(['/','/api'], (req, res) => {
  res.json({ status: 'ok', service: 'assign-backend', endpoints });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'assign-backend' });
});

app.use('/api', routes);
// Also mount routes at root for convenience (so /rooms also works)
app.use('/', routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;



