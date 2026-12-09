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
- Set `NEXT_PUBLIC_APP_URL` to the Docelix application origin used for signup links. It defaults to `https://main.docelix.at`.
- Set server-only `DOCELIX_API_URL` to the backend API base URL when needed. In local development it defaults to `http://127.0.0.1:3001/api`; run the Express backend on port 3001 (for example, `PORT=3001 npm run dev`). In production it defaults to the hosted Docelix API. Demo submissions use this API base URL.
- Published blog posts are served from the backend and managed at `/[lang]/admin`.
- Base subscription prices and included users are fetched without caching from the backend `/stripe/plans` endpoint (`https://docelix.onrender.com/api` in production; override with `DOCELIX_API_URL`). Both monthly and annual amounts are net prices; VAT is calculated at checkout.
- Replace legal placeholders only after commercial and legal approval.
- The product mockups use synthetic data and are built as accessible HTML/CSS.

## Published pricing

Cards and calculators use live base prices and included seat allowances through `/api/subscription-plans`. Missing prices show a contact option, never a hardcoded base-price fallback. Older API versions without `limits.seats` use the approved included-user allowances; API seat limits take precedence when supplied. Additional-user and optional add-on rates remain published rates in `src/lib/pricing.ts`; the current backend plans response does not supply them. Checkout and purchase eligibility remain in the authenticated app. Run `npm run pricing:check` after changing rates or allowances.
