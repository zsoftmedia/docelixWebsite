# Docelix marketing website

Bilingual Next.js marketing website for Docelix. It is intentionally isolated from the existing application in the repository root.

## Run locally

Port 3000 is used by the Docelix API (and the app), so the website runs on **3002**.

```bash
# 1. Docelix API (separate terminal) – http://localhost:3000
cd docelix
npm run dev

# 2. Website – http://localhost:3002
cd EasyAngebot/website
npm install --legacy-peer-deps   # first time only
npm run dev
```

Open `http://localhost:3002`. The root route redirects to German; English is available at `/en`.
The gift form is at `http://localhost:3002/win-your-gift`.

In development the website calls the local API at `http://localhost:3000/api`. To use another API
(e.g. staging), create `website/.env.local`:

```bash
NEXT_PUBLIC_DOCELIX_API_URL=https://docelix-staging.onrender.com/api
```

`http://localhost:3002` is already allowed by the Docelix API's CORS list. Submissions from local
development are written to whatever database that API uses, and the confirmation email goes through its
SMTP settings (locally usually Mailpit, so nothing reaches a real inbox).

Development output is stored in `.next-dev`; production builds use `.next`.
The separate directories prevent `npm run build` from corrupting a running
development server. Restart the dev server after changing `next.config.mjs`.

## Configuration

- Set `NEXT_PUBLIC_SITE_URL=https://docelix.at` for canonical URLs and the sitemap.
- Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` for administrator sign-in. Admin API access is still verified by the backend `ADMIN_EMAILS` allowlist.
- Sign-up and login links point to the web app at `https://main.docelix.at` (`/register`, `/login`), set in `src/lib/site.ts`.
- Set server-only `DOCELIX_API_URL` to the backend API base URL when needed. In local development it defaults to `http://127.0.0.1:3001/api`; run the Express backend on port 3001 (for example, `PORT=3001 npm run dev`). In production it defaults to the hosted Docelix API. Demo submissions use this API base URL.
- Published blog posts are served from the backend and managed at `/[lang]/admin`.
- Replace legal placeholders only after commercial and legal approval.
- The product mockups use synthetic data and are built as accessible HTML/CSS.

## Published pricing

Plan cards render from a snapshot of the app's plan catalogue in `src/lib/published-pricing.json`, read through `src/lib/publishedPricing.ts`; update the snapshot whenever app pricing changes. Amounts are net prices; VAT is calculated at checkout. The additional-user rate is in `src/lib/pricing.ts`. Checkout and purchase eligibility remain in the authenticated app.
