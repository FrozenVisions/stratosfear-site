import type { Product, ProductSource, ProductStatus } from "../../shared/types.ts";

export type CargoAddResult = "added" | "exists";

export type ProductPatch = {
  status?: ProductStatus;
  pricePence?: number;
  grade?: string;
  notes?: string;
  photos?: string[];
};

export interface Store {
  ensureSeed(products: readonly Product[]): Promise<void>;
  listProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | null>;
  addCargo(sessionId: string, productId: string): Promise<CargoAddResult>;
  removeCargo(sessionId: string, productId: string): Promise<boolean>;
  listCargo(sessionId: string): Promise<string[]>;
  insertProduct(product: Product): Promise<"created" | "conflict">;
  updateProduct(id: string, patch: ProductPatch): Promise<Product | null>;
  markSold(ids: readonly string[]): Promise<void>;
  listSold(): Promise<string[]>;
}

export type ProductRow = {
  id: string;
  artist: string;
  title: string;
  format: string;
  grade: string;
  price_pence: number;
  genre: Product["genre"];
  photos_json: string;
  status: ProductStatus;
  source: ProductSource;
  source_id: string | null;
  catalog_number: string | null;
  label_name: string | null;
  country: string | null;
  year: number | null;
  blurb: string;
  notes: string | null;
  example: number;
  cover_json: string;
};

export function rowToProduct(row: ProductRow): Product {
  const cover = JSON.parse(row.cover_json) as Product["cover"];
  const photos = JSON.parse(row.photos_json) as string[];
  return {
    id: row.id,
    artist: row.artist,
    title: row.title,
    format: row.format,
    grade: row.grade,
    pricePence: row.price_pence,
    genre: row.genre,
    photos,
    status: row.status,
    source: row.source,
    sourceId: row.source_id,
    catalogNumber: row.catalog_number ?? "",
    labelName: row.label_name ?? "",
    country: row.country ?? "",
    year: row.year,
    blurb: row.blurb,
    notes: row.notes ?? "",
    example: row.example === 1,
    cover,
  };
}

export const INSERT = `INSERT INTO products (
  id, artist, title, format, grade, price_pence, genre, photos_json, status, source,
  source_id, catalog_number, label_name, country, year, blurb, notes, example, cover_json,
  created_at, updated_at
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

export function productBinds(product: Product, now: string): unknown[] {
  return [
    product.id,
    product.artist,
    product.title,
    product.format,
    product.grade,
    product.pricePence,
    product.genre,
    JSON.stringify(product.photos),
    product.status,
    product.source,
    product.sourceId,
    product.catalogNumber,
    product.labelName,
    product.country,
    product.year,
    product.blurb,
    product.notes,
    product.example ? 1 : 0,
    JSON.stringify(product.cover),
    now,
    now,
  ];
}

export class MemoryStore implements Store {
  private products = new Map<string, Product>();
  private cargo: { sessionId: string; productId: string; addedAt: string }[] = [];
  private sold = new Set<string>();

  async ensureSeed(products: readonly Product[]): Promise<void> {
    for (const product of products) {
      if (!this.products.has(product.id)) this.products.set(product.id, structuredClone(product));
    }
  }

  async listProducts(): Promise<Product[]> {
    return [...this.products.values()].sort((a, b) =>
      a.artist === b.artist ? a.title.localeCompare(b.title) : a.artist.localeCompare(b.artist),
    );
  }

  async getProduct(id: string): Promise<Product | null> {
    const product = this.products.get(id);
    return product ? structuredClone(product) : null;
  }

  async addCargo(sessionId: string, productId: string): Promise<CargoAddResult> {
    if (this.cargo.some((item) => item.sessionId === sessionId && item.productId === productId)) {
      return "exists";
    }
    this.cargo.push({ sessionId, productId, addedAt: new Date().toISOString() });
    return "added";
  }

  async removeCargo(sessionId: string, productId: string): Promise<boolean> {
    const before = this.cargo.length;
    this.cargo = this.cargo.filter((item) => !(item.sessionId === sessionId && item.productId === productId));
    return this.cargo.length !== before;
  }

  async listCargo(sessionId: string): Promise<string[]> {
    return this.cargo.filter((item) => item.sessionId === sessionId).map((item) => item.productId);
  }

  async insertProduct(product: Product): Promise<"created" | "conflict"> {
    if (this.products.has(product.id)) return "conflict";
    for (const existing of this.products.values()) {
      if (existing.source === product.source && existing.sourceId && existing.sourceId === product.sourceId) {
        return "conflict";
      }
    }
    this.products.set(product.id, structuredClone(product));
    return "created";
  }

  async updateProduct(id: string, patch: ProductPatch): Promise<Product | null> {
    const current = this.products.get(id);
    if (!current) return null;
    const next: Product = {
      ...current,
      status: patch.status ?? current.status,
      pricePence: patch.pricePence ?? current.pricePence,
      grade: patch.grade ?? current.grade,
      notes: patch.notes ?? current.notes,
      photos: patch.photos ?? current.photos,
    };
    this.products.set(id, next);
    return structuredClone(next);
  }

  async markSold(ids: readonly string[]): Promise<void> {
    for (const id of ids) if (id) this.sold.add(id);
  }

  async listSold(): Promise<string[]> {
    return [...this.sold];
  }
}
