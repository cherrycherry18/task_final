# Frontend (Next.js)

Setup

1. Create `.env.local` in `frontend/` (optional):

```
NEXT_PUBLIC_API_BASE=http://localhost:4000/api
```

2. Install and run:

```bash
cd frontend
npm install
npm run dev
# http://localhost:3000
```

Notes

- Components fetch from the backend REST API using `NEXT_PUBLIC_API_BASE`.
- Ensure backend is running and CORS allows `http://localhost:3000`.
- Replace placeholder image URLs with your `assets/` paths if serving statically.







