import type { Product } from "../../shared/types.ts";
import { INSERT, productBinds, rowToProduct, type CargoAddResult, type ProductPatch, type ProductRow, type Store } from "./store.ts";

export class D1Store implements Store {
  constructor(private readonly db: D1Database) {}

  async ensureSeed(products: readonly Product[]): Promise<void> {
    const { results } = await this.db.prepare("SELECT id FROM products").all<{ id: string }>();
    const have = new Set(results.map((row) => row.id));
    const missing = products.filter((product) => !have.has(product.id));
    if (!missing.length) return;
    const now = new Date().toISOString();
    await this.db.batch(missing.map((product) => this.db.prepare(INSERT).bind(...productBinds(product, now))));
  }

  async listProducts(): Promise<Product[]> {
    const { results } = await this.db.prepare("SELECT * FROM products ORDER BY artist, title").all<ProductRow>();
    return results.map(rowToProduct);
  }

  async getProduct(id: string): Promise<Product | null> {
    const row = await this.db.prepare("SELECT * FROM products WHERE id = ?").bind(id).first<ProductRow>();
    return row ? rowToProduct(row) : null;
  }

  async addCargo(sessionId: string, productId: string): Promise<CargoAddResult> {
    const existing = await this.db
      .prepare("SELECT 1 AS ok FROM cargo_items WHERE session_id = ? AND product_id = ?")
      .bind(sessionId, productId)
      .first<{ ok: number }>();
    if (existing) return "exists";
    await this.db
      .prepare("INSERT INTO cargo_items (session_id, product_id, added_at) VALUES (?, ?, ?)")
      .bind(sessionId, productId, new Date().toISOString())
      .run();
    return "added";
  }

  async removeCargo(sessionId: string, productId: string): Promise<boolean> {
    const result = await this.db
      .prepare("DELETE FROM cargo_items WHERE session_id = ? AND product_id = ?")
      .bind(sessionId, productId)
      .run();
    return (result.meta.changes ?? 0) > 0;
  }

  async listCargo(sessionId: string): Promise<string[]> {
    const { results } = await this.db
      .prepare("SELECT product_id FROM cargo_items WHERE session_id = ? ORDER BY added_at ASC")
      .bind(sessionId)
      .all<{ product_id: string }>();
    return results.map((row) => row.product_id);
  }

  async insertProduct(product: Product): Promise<"created" | "conflict"> {
    try {
      const now = new Date().toISOString();
      await this.db.prepare(INSERT).bind(...productBinds(product, now)).run();
      return "created";
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (/UNIQUE/i.test(message)) return "conflict";
      throw error;
    }
  }

  async updateProduct(id: string, patch: ProductPatch): Promise<Product | null> {
    const current = await this.getProduct(id);
    if (!current) return null;
    const next: Product = {
      ...current,
      status: patch.status ?? current.status,
      pricePence: patch.pricePence ?? current.pricePence,
      grade: patch.grade ?? current.grade,
      notes: patch.notes ?? current.notes,
      photos: patch.photos ?? current.photos,
    };
    await this.db
      .prepare(
        `UPDATE products
         SET status = ?, price_pence = ?, grade = ?, notes = ?, photos_json = ?, updated_at = ?
         WHERE id = ?`,
      )
      .bind(
        next.status,
        next.pricePence,
        next.grade,
        next.notes,
        JSON.stringify(next.photos),
        new Date().toISOString(),
        id,
      )
      .run();
    return next;
  }

  async markSold(ids: readonly string[]): Promise<void> {
    const rows = ids.filter(Boolean);
    if (!rows.length) return;
    const now = new Date().toISOString();
    await this.db.batch(
      rows.map((id) => this.db.prepare("INSERT OR IGNORE INTO sold (ebay_item_id, sold_at) VALUES (?, ?)").bind(id, now)),
    );
  }

  async listSold(): Promise<string[]> {
    const { results } = await this.db.prepare("SELECT ebay_item_id FROM sold ORDER BY sold_at ASC").all<{ ebay_item_id: string }>();
    return results.map((row) => row.ebay_item_id);
  }
}
