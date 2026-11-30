# Stratosfear Records

A records-only vinyl shop from Mansfield, UK, run by Chris Faulkes. This repository is a **preview**. The shelves are example stock. Checkout does not take payment.

The front end is a Vite + React shop with a real-time causeway flight (three.js, original ship built in code). The API is a Cloudflare Worker with D1: products, a cargo hold, and an admin path that stays off until a token is set.

## Preview the shop

```bash
npm install
npm run dev
```

Open http://127.0.0.1:4173/stratosfear-site/

- The causeway plays for about 8 seconds, then lands in the shop. **Skip** or Escape leaves it early.
- `?view=store` skips the flight.
- `?nowebgl=1` uses the flat canvas flight. `prefers-reduced-motion` uses a short still fade.
- `?quality=low|medium|high` forces a graphics tier. With no override, a software renderer, a major performance caveat, or a probe frame over 12 ms starts at low. Anything else starts at medium. The flight steps up to high only when frames stay under 12 ms, and steps down when they stay over 20 ms.

```bash
npm test
npm run build
npm run preview
```

## API, locally

The shop works with the bundled example catalogue if the API is down (this is what GitHub Pages does). To run the Worker against local D1:

```bash
npm run api:migrate
npm run dev:api
```

In another terminal, `npm run dev`. Vite proxies `/api` to `http://127.0.0.1:8787`.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Preview flag. `checkout` is always `false`. |
| GET | `/api/products` | Example catalogue. Filters: `genre`, `band` (`10-15`, `15-20`, `20plus`, `any`), `q`, `status`. |
| GET | `/api/products/:id` | One pressing. |
| GET | `/api/cargo?sessionId=` | Cargo for a client session UUID. |
| POST | `/api/cargo` | `{ sessionId, productId }`. No duplicates. Sold rows are refused. |
| DELETE | `/api/cargo` | Remove one line. |
| POST | `/api/admin/products` | Create a row. Hidden unless `ADMIN_TOKEN` is set. |
| PATCH | `/api/admin/products/:id` | Update status, price, grade, notes, photos. |

Prices are integer pence and must be at least 1000 (£10). `source` is `example`, `wlv`, `ebay` or `discogs`, with `source_id`, so a later sold-sync can mark the same item sold once.

Admin calls need `Authorization: Bearer <token>`. Do not commit the token. For local dev, put it in `.dev.vars` (gitignored):

```
ADMIN_TOKEN=replace-me
```

## Deploy the front end (GitHub Pages, free)

The live site is a project page: `https://frozenvisions.github.io/stratosfear-site/`.

Pages stays on the existing setting: legacy, branch `main`, folder `/`. The Vite app lives in `app/`. `npm run build` writes the static site to the repo root (`index.html`, `assets/`, `img/`, and an empty `.nojekyll`) with every asset prefixed `/stratosfear-site/`. That root is what Pages serves. Do not switch the source to GitHub Actions.

`.github/workflows/rebuild-pages.yml` runs when `app/` or `shared/` changes on `main`, rebuilds, and commits the root output with `GITHUB_TOKEN` only if it differs. The commit message includes `[skip ci]`, and the workflow does not listen to the root output, so it does not loop. There is no Pages deploy job.

The Pages build has no Worker, so the shop uses the example catalogue in the bundle and keeps cargo in `localStorage`.

## Deploy the API (Cloudflare, free tier)

No account is wired up in this repo, and no DNS or domain is changed. When you have a free Cloudflare account:

1. `npx wrangler login`
2. `npx wrangler d1 create stratosfear`
3. Put the printed database id into `wrangler.jsonc` (`d1_databases[0].database_id`). The placeholder id is only for local dev.
4. `npx wrangler d1 migrations apply stratosfear --remote`
5. `npx wrangler deploy`
6. Optional: `npx wrangler secret put ADMIN_TOKEN`
7. Rebuild the site with the Worker origin:

```bash
VITE_API_BASE=https://stratosfear-records.<account>.workers.dev npm run build
```

Leave `VITE_API_BASE` empty when the site and the API share an origin. Do not point a custom domain at this until you mean to go live. `workers.dev` on the free plan is enough for a private preview.

`npm run api:dry-run` checks that the Worker bundles. It does not create remote resources.

## Going live later

Still intentionally off:

- **Real stock.** Replace example rows from Whole Lotta Vinyl, eBay or Discogs. Keep `source` and `source_id`. Do not invent prices. Photos are `https` URLs on the product; until then the sleeves are generated.
- **Sold sync.** When a copy sells on one channel, `PATCH /api/admin/products/:id` with `{ "status": "sold" }`. The unique `(source, source_id)` index is there so the same item is not listed twice. Cargo refuses a sold row.
- **Payments.** Checkout shows “coming soon”. No Stripe (or other) keys are present. Add a provider only when you are ready to take money, on a paid or free tier you choose then, and only after the stock is real.
- **Postage.** The cargo page says postage is not calculated yet. Mansfield collection and UK postage need real rates.
- **Domain and DNS.** Not purchased and not changed here. Point a domain only after the shop should be public.
- **Admin UI.** The API is ready; there is no admin screen, so the token stays out of the browser.

## Layout

- `app/` Vite shop and the causeway flight. `app/public/img/` is the shop mark
- `index.html`, `assets/`, `img/`, `.nojekyll` at the repo root: the site Pages serves
- `shared/catalog.ts` fictional example stock, about a thousand EXAMPLE rows so the shelves can be tested at scale
- `worker/` Cloudflare Worker and D1 migration
