import { ebayActiveToProducts, type EbayActiveRow } from "./ebay-stock.ts";
import type { Product } from "./types.ts";

/** Published shop shelves. Checkout never reads prices from the client or a bundled copy. */
export const LIVE_CATALOGUE_URL = "https://stratosfearrecords.com/ebay-active.json";

/** Short enough that a twice-daily stock sync is visible quickly. */
export const CATALOGUE_CACHE_MS = 30_000;

const MAX_CATALOGUE_BYTES = 2_000_000;
const FETCH_TIMEOUT_MS = 8_000;

export type CatalogueOk = {
  ok: true;
  source: string;
  count: number;
  minPricePence: number;
  products: Product[];
};

export type CatalogueErr = {
  ok: false;
  source: string;
  error: string;
};

export type CatalogueResult = CatalogueOk | CatalogueErr;

export type CatalogueLoader = () => Promise<CatalogueResult>;

type CacheEntry = { at: number; result: CatalogueOk };

let cache: CacheEntry | null = null;

export function resetCatalogueCache(): void {
  cache = null;
}

export function catalogueFromUnknown(value: unknown, source = LIVE_CATALOGUE_URL): CatalogueResult {
  if (!Array.isArray(value)) {
    return { ok: false, source, error: "Catalogue is not a list." };
  }
  const products = ebayActiveToProducts(value as EbayActiveRow[]);
  if (!products.length) {
    return { ok: false, source, error: "Catalogue has no sellable records." };
  }
  return {
    ok: true,
    source,
    count: products.length,
    minPricePence: Math.min(...products.map((product) => product.pricePence)),
    products,
  };
}

function cacheBustedUrl(now: number): string {
  const bucket = Math.floor(now / CATALOGUE_CACHE_MS);
  return `${LIVE_CATALOGUE_URL}?t=${bucket}`;
}

export async function loadLiveCatalogue(
  fetchImpl: typeof fetch = fetch,
  now = Date.now(),
): Promise<CatalogueResult> {
  if (cache && now - cache.at < CATALOGUE_CACHE_MS) return cache.result;

  let response: Response;
  try {
    response = await fetchImpl(cacheBustedUrl(now), {
      headers: { accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch {
    return { ok: false, source: LIVE_CATALOGUE_URL, error: "Catalogue source is unavailable." };
  }

  if (!response.ok) {
    return { ok: false, source: LIVE_CATALOGUE_URL, error: "Catalogue source is unavailable." };
  }

  const text = await response.text();
  if (!text || text.length > MAX_CATALOGUE_BYTES) {
    return { ok: false, source: LIVE_CATALOGUE_URL, error: "Catalogue source is malformed." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text) as unknown;
  } catch {
    return { ok: false, source: LIVE_CATALOGUE_URL, error: "Catalogue source is malformed." };
  }

  const result = catalogueFromUnknown(parsed, LIVE_CATALOGUE_URL);
  if (result.ok) cache = { at: now, result };
  return result;
}
