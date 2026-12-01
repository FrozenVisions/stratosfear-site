import { GENRES, MIN_PRICE_PENCE, type Genre, type Product } from "./types.ts";

/** One row of the eBay active-listings report. `price` is whole pounds. */
export type EbayActiveRow = {
  item: string | number;
  ebay_url: string;
  raw_title?: string;
  artist?: string | null;
  title?: string | null;
  format?: string | null;
  grade?: string | null;
  catno?: string | null;
  year?: number | null;
  price: number;
  listing_type?: string | null;
  photos?: string[] | null;
  genre?: string | null;
  genre_guessed?: boolean;
  parse_guessed?: boolean;
  watchers?: number | null;
  start_date?: string | null;
};

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function planet(genre: string): Genre {
  if ((GENRES as readonly string[]).includes(genre)) return genre as Genre;
  return "Rock";
}

export function ebayRowToProduct(row: EbayActiveRow): Product | null {
  const item = String(row.item ?? "").trim();
  const title = clean(row.title) || clean(row.raw_title);
  const pounds = Number(row.price);
  if (!item || !title || !Number.isFinite(pounds)) return null;
  const pricePence = Math.round(pounds * 100);
  if (pricePence < MIN_PRICE_PENCE) return null;
  const genreName = clean(row.genre) || "Rock";
  const photos = (row.photos ?? []).filter(
    (url): url is string => typeof url === "string" && url.startsWith("https://i.ebayimg.com/"),
  );
  return {
    id: item,
    artist: clean(row.artist),
    title,
    format: clean(row.format),
    grade: clean(row.grade),
    pricePence,
    genre: planet(genreName),
    shelfGenre: genreName,
    genreGuessed: true,
    parseGuessed: Boolean(row.parse_guessed),
    photos,
    status: "in_stock",
    source: "ebay",
    sourceId: item,
    catalogNumber: clean(row.catno),
    labelName: "",
    country: "",
    year: typeof row.year === "number" ? row.year : null,
    watchers: typeof row.watchers === "number" ? row.watchers : 0,
    startDate: clean(row.start_date) || undefined,
    blurb: "",
    notes: "",
    example: false,
    cover: { a: "#12141c", b: "#d7c4a3", c: "#1b2430", monogram: item.slice(-2) },
    buyUrl: clean(row.ebay_url) || `https://www.ebay.co.uk/itm/${item}`,
    // eBay's active report stores the Buy It Now amount in "Current price".
    // That column is not a bid. An earlier read marked 183 rows AUCTION by
    // treating Current price as a bid. This seller has no auction listings.
    listingType: "fixed",
  };
}

export function ebayActiveToProducts(rows: readonly EbayActiveRow[]): Product[] {
  const products: Product[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    const product = ebayRowToProduct(row);
    if (!product || seen.has(product.id)) continue;
    seen.add(product.id);
    products.push(product);
  }
  return products;
}
