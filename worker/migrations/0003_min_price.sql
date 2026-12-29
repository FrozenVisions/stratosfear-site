-- Lower the products price floor from £10 (1000 pence) to £9.95 (995 pence).
-- SQLite cannot alter a CHECK constraint in place, so the table is rebuilt.
-- cargo_items is rebuilt with it because it references products(id).

CREATE TABLE products_min_995 (
  id TEXT PRIMARY KEY,
  artist TEXT NOT NULL,
  title TEXT NOT NULL,
  format TEXT NOT NULL,
  grade TEXT NOT NULL,
  price_pence INTEGER NOT NULL CHECK (price_pence >= 995),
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

INSERT INTO products_min_995 SELECT * FROM products;

CREATE TABLE cargo_items_min_995 (
  session_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  added_at TEXT NOT NULL,
  PRIMARY KEY (session_id, product_id),
  FOREIGN KEY (product_id) REFERENCES products_min_995 (id)
);

INSERT INTO cargo_items_min_995 SELECT session_id, product_id, added_at FROM cargo_items;

DROP TABLE cargo_items;
DROP TABLE products;

ALTER TABLE products_min_995 RENAME TO products;
ALTER TABLE cargo_items_min_995 RENAME TO cargo_items;

CREATE UNIQUE INDEX IF NOT EXISTS products_source_lookup
  ON products (source, source_id)
  WHERE source_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS cargo_by_session ON cargo_items (session_id);
