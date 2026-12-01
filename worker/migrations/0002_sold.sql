-- Paid Checkout Sessions record the eBay item id here.
-- The worker does not end the eBay listing.

CREATE TABLE IF NOT EXISTS sold (
  ebay_item_id TEXT PRIMARY KEY,
  sold_at TEXT NOT NULL
);
