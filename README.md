# Stratosfear Records

A records-only vinyl shop from Mansfield, UK, run by Chris Faulkes. The shelves are his active eBay listings at £9.95 or more. Checkout on this site does not take payment yet; each record links to its eBay listing.

The front end is a Vite + React shop with a dim canvas space scene behind the pages. The API is a Cloudflare Worker with D1: products, a cargo hold, and an admin path that stays off until a token is set.

## Preview the shop

```bash
npm install
npm run dev
```

Open http://127.0.0.1:4173/stratosfear-site/

- The first screen is the swipe deck. Explore the sky opens the planets, search, and list.
- The background is a still Milky Way with planets at the edges. A few stars twinkle slowly, and `prefers-reduced-motion` leaves them still. There is no spacecraft.
- Ambient is off until the button is tapped.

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

Prices are integer pence and must be at least 995 (£9.95). `source` is `example`, `wlv`, `ebay` or `discogs`, with `source_id`, so a later sold-sync can mark the same item sold once.

Admin calls need `Authorization: Bearer <token>`. Do not commit the token. For local dev, put it in `.dev.vars` (gitignored):

```
ADMIN_TOKEN=replace-me
```

## Deploy the front end (GitHub Pages, free)

The live site is `https://stratosfearrecords.com/`. `https://frozenvisions.github.io/stratosfear-site/` redirects there. `CNAME` in the repo root is what GitHub Pages reads.

Pages stays on the existing setting: legacy, branch `main`, folder `/`. The Vite app lives in `app/`. `npm run build` writes the static site to the repo root (`index.html`, `assets/`, `img/`, and an empty `.nojekyll`) with assets at the root (`/assets/`, `/img/`). That root is what Pages serves on stratosfearrecords.com. Do not switch the source to GitHub Actions.

`.github/workflows/rebuild-pages.yml` runs when `app/` or `shared/` changes on `main`, rebuilds, and commits the root output with `GITHUB_TOKEN` only if it differs. The commit message includes `[skip ci]`, and the workflow does not listen to the root output, so it does not loop. There is no Pages deploy job.

The Pages build has no Worker. The shelves are `data/ebay-active.json`, copied to `ebay-active.json` at the site root, and cargo stays in `localStorage`.

## Deploy the API (Cloudflare, free tier)

No account is wired up in this repo, and no DNS or domain is changed. When you have a free Cloudflare account:

1. `npx wrangler login`
2. `npx wrangler d1 create stratosfear`
3. Put the printed database id into `wrangler.jsonc` (`d1_databases[0].database_id`). The placeholder id is only for local dev.
4. `npx wrangler d1 migrations apply stratosfear --remote`
5. `npx wrangler deploy`

Checkout prices baskets from the published `https://stratosfearrecords.com/ebay-active.json`, not from a catalogue bundled into the Worker. After this change, apply `worker/migrations/0003_min_price.sql` with the same remote migrate command, then deploy once. Later stock syncs only need the Pages rebuild.
6. Optional: `npx wrangler secret put ADMIN_TOKEN`
7. Checkout stays off until both of these are set, then deploy again:

```bash
printf '%s' 'true' | npx wrangler secret put CHECKOUT_ENABLED
npx wrangler secret put STRIPE_SECRET_KEY
npx wrangler secret put STRIPE_WEBHOOK_SECRET
```

`STRIPE_SECRET_KEY` must be a live restricted key (`rk_live_…`). Test keys are refused. `CHECKOUT_ENABLED` is `"true"` in `wrangler.jsonc`. Point the webhook at `https://stratosfear-records.wholelottavinyl.workers.dev/api/stripe/webhook` for `checkout.session.completed` and `checkout.session.async_payment_succeeded`. After this repo changes, apply any pending files in `worker/migrations/` with `npx wrangler d1 migrations apply stratosfear --remote` and redeploy from the box. `GET /api/health` reports the live catalogue count and minimum price. The site build reads `VITE_API_BASE` from `.env.production`. Success and cancel pages are `/checkout/success/` and `/checkout/cancel/`.

8. Rebuild the site with the Worker origin:

```bash
VITE_API_BASE=https://stratosfear-records.<account>.workers.dev npm run build
```

Leave `VITE_API_BASE` empty when the site and the API share an origin. Do not point a custom domain at this until you mean to go live. `workers.dev` on the free plan is enough for a private preview.

`npm run api:dry-run` checks that the Worker bundles. It does not create remote resources.

## Going live later

Still intentionally off:

- **Real stock.** The public shelves are `data/ebay-active.json`. Prices and photos come from that eBay report. Do not invent prices, and do not use another record's photo.
- **Sold sync.** When a copy sells on one channel, `PATCH /api/admin/products/:id` with `{ "status": "sold" }`. The unique `(source, source_id)` index is there so the same item is not listed twice. Cargo refuses a sold row.
- **Payments.** Checkout stays off until `CHECKOUT_ENABLED` and `STRIPE_SECRET_KEY` are set on the Worker. No key is in this repo.
- **Domain.** `stratosfearrecords.com` is the public host. DNS is managed on Vercel.
- **Admin UI.** The API is ready; there is no admin screen, so the token stays out of the browser.

## Layout

- `app/` Vite shop and the causeway flight. `app/public/img/` is the shop mark
- `index.html`, `assets/`, `img/`, `.nojekyll` at the repo root: the site Pages serves
- `data/ebay-active.json` the shelves, from the eBay active-listings report
- `shared/catalog.ts` fictional rows kept for the worker tests only; the shop does not show them
- `worker/` Cloudflare Worker and D1 migration
