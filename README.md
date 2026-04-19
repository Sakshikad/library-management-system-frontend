# Library Management System — Web Client

React (TypeScript) + Vite + Tailwind CSS SPA for browsing books, borrowing/returning, and admin CRUD.

This folder is intended to be its **own Git repository** when you publish it.

## Prerequisites

- Node.js 18+
- Running API (see the `server` project README)

## Install

```bash
npm install
```

## Environment

Copy `.env.example` to `.env`. Vite exposes only variables prefixed with `VITE_`:

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Base URL of the API (default `http://localhost:5000/api`) |

Example:

```env
VITE_API_URL=http://localhost:5000/api
```

> **Note:** The app stores the JWT in `localStorage` for simplicity. In production, prefer `httpOnly` cookies or a hardened storage strategy and always serve over HTTPS.

## Scripts

```bash
npm run dev      # Vite dev server (default http://localhost:5173)
npm run build    # Typecheck + production bundle
npm run preview  # Preview production build
npm run test     # Vitest + React Testing Library
npm run lint     # ESLint
```

## User roles

- **User:** View books, filter by status, borrow/return (PATCH status).
- **Admin:** Same as user, plus add, edit, and delete books.

Log in with credentials from the API (e.g. default admin from the server README, or a user created via `POST /api/auth/register`).

## Tech stack

- React 19, React Router 7
- Axios with request/response interceptors (Bearer token, 401 → logout and redirect to `/login`)
- Tailwind CSS v4 (Vite plugin)
