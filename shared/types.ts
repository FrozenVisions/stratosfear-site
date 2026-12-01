export const GENRES = ["Jazz", "Soul", "Electronic", "Rock", "Prog"] as const;

export type Genre = (typeof GENRES)[number];

export type ProductStatus = "in_stock" | "sold";

export type ProductSource = "example" | "wlv" | "ebay" | "discogs";

export type CoverSeed = {
  a: string;
  b: string;
  c: string;
  monogram: string;
};

/** A pressing the shop can list. Example rows are fictional. */
export type Product = {
  id: string;
  artist: string;
  title: string;
  format: string;
  grade: string;
  pricePence: number;
  genre: Genre;
  /** The genre name from the source shop, when it is finer than the constellation. */
  shelfGenre?: string;
  photos: string[];
  status: ProductStatus;
  source: ProductSource;
  sourceId: string | null;
  catalogNumber: string;
  labelName: string;
  country: string;
  year: number | null;
  blurb: string;
  notes: string;
  example: boolean;
  cover: CoverSeed;
  /** Whole Lotta Vinyl product page, when this row came from that shop. */
  buyUrl?: string;
};

export type PriceBandId = "10-15" | "15-20" | "20plus" | "any";

export type PriceBand = {
  id: PriceBandId;
  label: string;
  test: (pricePence: number) => boolean;
};

export const PRICE_BANDS: readonly PriceBand[] = [
  { id: "10-15", label: "£10–15", test: (p) => p >= 1000 && p <= 1500 },
  { id: "15-20", label: "£15–20", test: (p) => p > 1500 && p <= 2000 },
  { id: "20plus", label: "£20+", test: (p) => p > 2000 },
  { id: "any", label: "Any", test: (p) => p >= 1000 },
];

export const MIN_PRICE_PENCE = 1000;

export const SOURCES: readonly ProductSource[] = ["example", "wlv", "ebay", "discogs"];

export const STATUSES: readonly ProductStatus[] = ["in_stock", "sold"];

export function genreLabel(genre: string): string {
  if (genre === "Prog") return "Prog / Krautrock";
  if (genre === "any" || genre === "all") return "Any";
  return genre;
}

export function bandById(id: string | null | undefined): PriceBand {
  return PRICE_BANDS.find((band) => band.id === id) ?? PRICE_BANDS[PRICE_BANDS.length - 1];
}

export function formatPrice(pence: number): string {
  const whole = pence % 100 === 0;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(pence / 100);
}

export type SortId = "newest" | "price-asc" | "price-desc";

export type ProductQuery = {
  genre?: string;
  band?: string;
  format?: string;
  grade?: string;
  q?: string;
  status?: string;
  sort?: SortId | string;
};

export const PAGE_SIZE = 24;

export function filterProducts(products: readonly Product[], query: ProductQuery): Product[] {
  const q = query.q?.trim().toLowerCase() ?? "";
  const band = query.band && query.band !== "any" ? bandById(query.band) : null;
  const matched = products.filter((product) => {
    if (product.pricePence < MIN_PRICE_PENCE) return false;
    if (query.status && product.status !== query.status) return false;
    if (query.genre && query.genre !== "all" && query.genre !== "any" && product.genre !== query.genre) {
      return false;
    }
    if (query.format && query.format !== "any" && product.format !== query.format) return false;
    if (query.grade && query.grade !== "any" && product.grade !== query.grade) return false;
    if (band && query.band !== "any" && !band.test(product.pricePence)) return false;
    return searchRank(product, q) < 99;
  });
  const sort = query.sort || "newest";
  return matched.slice().sort((a, b) => {
    if (q) {
      const rank = searchRank(a, q) - searchRank(b, q);
      if (rank !== 0) return rank;
    }
    if (sort === "price-asc") return a.pricePence - b.pricePence || a.id.localeCompare(b.id);
    if (sort === "price-desc") return b.pricePence - a.pricePence || a.id.localeCompare(b.id);
    return (b.year ?? 0) - (a.year ?? 0) || b.id.localeCompare(a.id);
  });
}

function searchRank(product: Product, q: string): number {
  if (!q) return 0;
  const artist = product.artist.toLowerCase();
  const title = product.title.toLowerCase();
  if (artist === q || title === q) return 0;
  if (artist.startsWith(q)) return 1;
  if (title.startsWith(q)) return 2;
  const words = `${artist} ${title}`.split(/[^a-z0-9]+/);
  if (words.includes(q)) return 3;
  if (artist.includes(q) || title.includes(q)) return 4;
  return 99;
}

export function pageOf<T>(items: readonly T[], page: number, size = PAGE_SIZE): {
  items: T[];
  page: number;
  pages: number;
  total: number;
  start: number;
} {
  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / size));
  const safe = Math.min(Math.max(1, page || 1), pages);
  const start = (safe - 1) * size;
  return { items: items.slice(start, start + size), page: safe, pages, total, start };
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_RE.test(value);
}
