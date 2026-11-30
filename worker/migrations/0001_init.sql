-- Stratosfear Records preview schema.
-- Example rows are inserted by the Worker from shared/catalog.ts when the table is empty.
-- source + source_id lets a future sold-sync mark the same item sold once
-- whether it came from Whole Lotta Vinyl, eBay or Discogs.

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  artist TEXT NOT NULL,
  title TEXT NOT NULL,
  format TEXT NOT NULL,
  grade TEXT NOT NULL,
  price_pence INTEGER NOT NULL CHECK (price_pence >= 1000),
  genre TEXT NOT NULL,
  photos_json TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL CHECK (status IN ('in_stock', 'sold')),
  source TEXT NOT NULL CHECK (source IN ('example', 'wlv', 'ebay', 'discogs')),
  source_id TEXT,
  catalog_number TEXT,
  label_name TEXT,
  country TEXT,
  year INTEGER,
  blurb TEXT NOT NULL,
  notes TEXT,
  example INTEGER NOT NULL DEFAULT 1 CHECK (example IN (0, 1)),
  cover_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS products_source_lookup
  ON products (source, source_id)
  WHERE source_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS cargo_items (
  session_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  added_at TEXT NOT NULL,
  PRIMARY KEY (session_id, product_id),
  FOREIGN KEY (product_id) REFERENCES products (id)
);

CREATE INDEX IF NOT EXISTS cargo_by_session ON cargo_items (session_id);
