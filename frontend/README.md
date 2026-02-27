# Invoice Generator (Next.js + Supabase)

## 1) Install requirements

- Node.js 20+
- npm (or pnpm)
- Supabase account

## 2) Install dependencies

```bash
npm install
```

## 3) Environment variables

Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## 4) Setup database in Supabase

1. Open Supabase project.
2. Go to SQL Editor.
3. Run SQL from `db/migrations.sql`.

## 5) Run app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Architecture

- Frontend: Next.js 14 App Router
- Backend: Supabase Auth + Postgres + RLS
- PDF: Client-side via `jsPDF`

## Structure

```
app/
  (marketing)/
  (auth)/
  (app)/
  admin/
  api/stripe/webhook/
components/
lib/
db/
```
