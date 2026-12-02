import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { ebayActiveToProducts, type EbayActiveRow } from "../shared/ebay-stock.ts";
import { buyLabel, filterProducts, priceLine, SORTS } from "../shared/types.ts";

describe("eBay active listings", () => {
  it("is the only shelf, at eBay prices from £10 up", async () => {
    const raw = await readFile(new URL("../data/ebay-active.json", import.meta.url), "utf8");
    assert.equal(raw.includes("wholelottavinyl"), false);
    assert.equal(raw.includes("supabase.co"), false);
    const rows = JSON.parse(raw) as EbayActiveRow[];
    assert.ok(rows.length > 0);
    const products = ebayActiveToProducts(rows);
    // The daily eBay sync changes the count, so check it against the data, not a fixed number.
    assert.equal(products.length, rows.length);
    assert.equal(new Set(products.map((product) => product.id)).size, products.length);
    const prices = products.map((product) => product.pricePence);
    assert.ok(Math.min(...prices) >= 1000, "every record is £10 or more");
    assert.equal(Math.max(...prices), Math.max(...rows.map((row) => Math.round(row.price * 100))));
    for (const row of rows) {
      assert.ok(row.price >= 10, `${row.item} is under £10`);
      assert.equal(row.ebay_url, `https://www.ebay.co.uk/itm/${row.item}`);
    }
    assert.equal(rows.filter((row) => row.listing_type === "AUCTION").length, 0);
    assert.equal(products.filter((product) => product.listingType === "auction").length, 0);
    const sample = products[0]!;
    assert.equal(sample.buyUrl, `https://www.ebay.co.uk/itm/${sample.id}`);
    assert.equal(priceLine(sample), `£${sample.pricePence / 100}`);
    assert.equal(buyLabel(sample.listingType), "Buy on eBay");
    for (const product of products) {
      assert.equal(product.genreGuessed, true);
      assert.equal(product.source, "ebay");
      assert.match(product.buyUrl ?? "", /^https:\/\/www\.ebay\.co\.uk\/itm\/\d+$/);
      assert.ok(product.photos.every((url) => url.startsWith("https://i.ebayimg.com/")));
    }
    assert.ok(!SORTS.some((item) => /best seller/i.test(item.label)));
    assert.deepEqual(SORTS.map((item) => item.label), [
      "Popular",
      "Newest in",
      "Price, low to high",
      "Price, high to low",
      "Artist A–Z",
      "Best grade",
    ]);
  });

  it("sorts by watchers, arrival, price, artist, and grade", () => {
    const products = ebayActiveToProducts([
      {
        item: "1",
        ebay_url: "https://www.ebay.co.uk/itm/1",
        title: "Later",
        artist: "Zed",
        price: 12,
        listing_type: "FIXED_PRICE",
        watchers: 1,
        start_date: "2026-01-01",
        grade: "G/G",
        genre: "Rock",
      },
      {
        item: "2",
        ebay_url: "https://www.ebay.co.uk/itm/2",
        title: "First",
        artist: "Amy",
        price: 40,
        listing_type: "AUCTION",
        watchers: 9,
        start_date: "2026-06-01",
        grade: "M/M",
        genre: "Jazz",
      },
    ]);
    assert.equal(filterProducts(products, { sort: "popular" })[0]?.id, "2");
    assert.equal(filterProducts(products, { sort: "newest" })[0]?.id, "2");
    assert.equal(filterProducts(products, { sort: "price-asc" })[0]?.id, "1");
    assert.equal(filterProducts(products, { sort: "price-desc" })[0]?.id, "2");
    assert.equal(filterProducts(products, { sort: "artist" })[0]?.artist, "Amy");
    assert.equal(filterProducts(products, { sort: "grade" })[0]?.id, "2");
    assert.equal(products[1]?.listingType, "fixed");
    assert.equal(products[1]?.pricePence, 4000);
    assert.equal(priceLine(products[1]!), "£40");
  });
});
