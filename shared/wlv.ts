import type { CoverSeed, Genre, Product } from "./types.ts";

/** Whole Lotta Vinyl genres, folded onto the five constellations. */
const CONSTELLATION: Record<string, Genre> = {
  Jazz: "Jazz",
  "Soul & Funk": "Soul",
  Disco: "Soul",
  Reggae: "Soul",
  "Latin & World": "Soul",
  "Electronic & Dance": "Electronic",
  "Hip Hop": "Electronic",
  Rock: "Rock",
  Pop: "Rock",
  "Punk & New Wave": "Rock",
  Metal: "Rock",
  Blues: "Rock",
  Folk: "Rock",
  "Folk & Country": "Rock",
  Classical: "Prog",
  "Classical & Opera": "Prog",
  Soundtracks: "Prog",
};

export function constellationFor(genre: string | null | undefined): Genre | null {
  const name = genre?.trim() ?? "";
  if (!name) return null;
  const mapped = CONSTELLATION[name];
  if (!mapped) throw new Error(`No constellation for Whole Lotta Vinyl genre “${name}”`);
  return mapped;
}

export function albumTitle(artist: string, rawTitle: string): string {
  let title = rawTitle.trim();
  const name = artist.trim();
  if (name && title.toLowerCase().startsWith(name.toLowerCase())) title = title.slice(name.length).trim();
  const cut = title.search(/\s+vinyl records?\b/i);
  if (cut > 0) title = title.slice(0, cut).trim();
  return title || rawTitle.trim();
}

function slugPart(value: string): string {
  const head = value.split(/\s+vinyl\s+records?\b/i)[0] || value;
  const slug = head
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (slug.length <= 70) return slug;
  return slug.slice(0, 70).replace(/-[^-]*$/, "") || slug.slice(0, 70);
}

/** Same record URL the Whole Lotta Vinyl shop publishes. */
export function wlvBuyUrl(id: string, artist: string | null, rawTitle: string): string {
  const title = slugPart(rawTitle);
  const artistSlug = slugPart(artist ?? "");
  const bare = artistSlug.replace(/^the-/, "");
  const stem =
    !artistSlug || [artistSlug, bare].some((part) => title === part || title.startsWith(`${part}-`))
      ? title
      : slugPart(`${artist} ${rawTitle}`);
  const short = id.replace(/-/g, "").slice(0, 8).toLowerCase();
  return `https://www.wholelottavinyl.com/record/${stem ? `${stem}-${short}` : short}`;
}

function cover(id: string): CoverSeed {
  return { a: "#12141c", b: "#d7c4a3", c: "#1b2430", monogram: id.slice(0, 2).toUpperCase() };
}

export type ShelfRow = {
  id: string;
  title: string;
  artist: string | null;
  genre: string | null;
  decade: string | null;
  condition: string | null;
  format: string | null;
  description: string | null;
  moreInformation: string | null;
  pricePence: number;
  sleeveUrl: string | null;
  sleeveCardUrl: string | null;
  catalogueCode: string | null;
};

export function shelfRowToProduct(row: ShelfRow): Product {
  const shelfGenre = row.genre?.trim() ?? "";
  const genre = constellationFor(shelfGenre);
  if (!genre) throw new Error(`Record ${row.id} has no genre`);
  const photos = [row.sleeveUrl, row.sleeveCardUrl].filter((url): url is string => Boolean(url && url.startsWith("https://")));
  const blurb = (row.description || row.moreInformation || "").trim();
  return {
    id: row.id,
    artist: row.artist?.trim() || "",
    title: albumTitle(row.artist ?? "", row.title),
    format: row.format?.trim() || "",
    grade: row.condition?.trim() || "",
    pricePence: row.pricePence,
    genre,
    shelfGenre,
    photos,
    status: "in_stock",
    source: "wlv",
    sourceId: row.id,
    catalogNumber: row.catalogueCode?.trim() || "",
    labelName: "",
    country: "",
    year: null,
    blurb,
    notes: row.decade?.trim() || "",
    example: false,
    cover: cover(row.id),
    buyUrl: wlvBuyUrl(row.id, row.artist ?? "", row.title),
  };
}
