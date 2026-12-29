import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CATALOGUE_CACHE_MS,
  catalogueFromUnknown,
  LIVE_CATALOGUE_URL,
  loadLiveCatalogue,
  resetCatalogueCache,
} from "../shared/live-catalogue.ts";

const sample = [
  {
    item: "995",
    ebay_url: "https://www.ebay.co.uk/itm/995",
    title: "Floor copy",
    artist: "Floor",
    price: 9.95,
    listing_type: "FIXED_PRICE",
    photos: ["https://i.ebayimg.com/images/g/floor/s-l1600.jpg"],
  },
];

describe("live catalogue", () => {
  it("reads sellable rows from the published list and keeps the £9.95 floor", () => {
    const catalogue = catalogueFromUnknown(sample);
    assert.equal(catalogue.ok, true);
    if (!catalogue.ok) return;
    assert.equal(catalogue.source, LIVE_CATALOGUE_URL);
    assert.equal(catalogue.count, 1);
    assert.equal(catalogue.minPricePence, 995);
    const cheap = catalogueFromUnknown([{ ...sample[0], price: 9.94 }]);
    assert.equal(cheap.ok, false);
  });

  it("rejects a malformed catalogue instead of inventing stock", () => {
    assert.equal(catalogueFromUnknown({ item: "1" }).ok, false);
    assert.equal(catalogueFromUnknown([]).ok, false);
    assert.equal(catalogueFromUnknown("nope").ok, false);
  });

  it("fetches the fixed published URL and caches only briefly", async () => {
    resetCatalogueCache();
    const urls: string[] = [];
    const fetchImpl: typeof fetch = async (input) => {
      urls.push(String(input));
      return new Response(JSON.stringify(sample), { status: 200, headers: { "content-type": "application/json" } });
    };
    const first = await loadLiveCatalogue(fetchImpl, 1_000);
    const second = await loadLiveCatalogue(fetchImpl, 1_000 + CATALOGUE_CACHE_MS - 1);
    const third = await loadLiveCatalogue(fetchImpl, 1_000 + CATALOGUE_CACHE_MS);
    assert.equal(first.ok, true);
    assert.equal(second.ok, true);
    assert.equal(third.ok, true);
    assert.equal(urls.length, 2);
    assert.match(urls[0] ?? "", /^https:\/\/stratosfearrecords\.com\/ebay-active\.json\?t=\d+$/);
    resetCatalogueCache();
  });

  it("fails closed when the published source is unavailable or malformed", async () => {
    resetCatalogueCache();
    const down = await loadLiveCatalogue(async () => new Response("nope", { status: 503 }), 5_000);
    assert.equal(down.ok, false);
    const bad = await loadLiveCatalogue(async () => new Response("{", { status: 200 }), 50_000);
    assert.equal(bad.ok, false);
    resetCatalogueCache();
  });
});
