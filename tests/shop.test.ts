import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EXAMPLE_PRODUCTS } from "../shared/catalog.ts";
import { filterProducts, formatPrice, MIN_PRICE_PENCE, pageOf, recordGradeRank } from "../shared/types.ts";
import { swipeDecision, withPhotosFirst } from "../app/src/lib/swipe.ts";
import { createApp } from "../worker/src/app.ts";
import { MemoryStore } from "../worker/src/store.ts";
import { loadLocalCatalogue } from "./catalogue-fixture.ts";

const SESSION = "6b9f1c2e-8a4d-4e1b-9c3a-1d2e3f4a5b6c";

function app() {
  return createApp(new MemoryStore(), loadLocalCatalogue);
}

async function read(response: Response) {
  return response.json() as Promise<Record<string, unknown>>;
}

describe("example catalogue", () => {
  it("is clearly example stock, unique, and priced at £9.95 or more", () => {
    const ids = new Set<string>();
    const sources = new Set<string>();
    for (const product of EXAMPLE_PRODUCTS) {
      assert.equal(product.example, true);
      assert.equal(product.source, "example");
      assert.ok(product.pricePence >= MIN_PRICE_PENCE);
      assert.match(product.blurb, /^Example item\./);
      assert.ok(!ids.has(product.id));
      ids.add(product.id);
      const key = `${product.source}:${product.sourceId}`;
      assert.ok(!sources.has(key));
      sources.add(key);
    }
    assert.ok(EXAMPLE_PRODUCTS.length >= 10);
    assert.ok(EXAMPLE_PRODUCTS.some((product) => product.status === "sold"));
    assert.ok(EXAMPLE_PRODUCTS.some((product) => product.status === "in_stock"));
  });

  it("keeps the swipe price bands", () => {
    const jazz = filterProducts(EXAMPLE_PRODUCTS, { genre: "Jazz", band: "15-20" });
    assert.ok(jazz.every((product) => product.genre === "Jazz"));
    assert.ok(jazz.every((product) => product.pricePence > 1500 && product.pricePence <= 2000));
    const low = filterProducts(EXAMPLE_PRODUCTS, { band: "10-15" });
    assert.ok(low.every((product) => product.pricePence >= MIN_PRICE_PENCE && product.pricePence <= 1500));
    assert.equal(formatPrice(1800), "£18");
    assert.ok(recordGradeRank("M/M") > recordGradeRank("NM/VG+"));
    assert.ok(recordGradeRank("NM/EX") > recordGradeRank("EX/VG"));
    assert.ok(recordGradeRank("EX/VG+") > recordGradeRank("VG+/VG"));
    assert.ok(recordGradeRank("VG+/G") > recordGradeRank("VG/G"));
    assert.ok(recordGradeRank("VG/G") > recordGradeRank("G/G"));
    assert.equal(formatPrice(1850), "£18.50");
  });

  it("filters a thousand example records without a noticeable wait", () => {
    assert.ok(EXAMPLE_PRODUCTS.length >= 900);
    assert.ok(EXAMPLE_PRODUCTS.length <= 1200);
    const started = performance.now();
    const found = filterProducts(EXAMPLE_PRODUCTS, { genre: "Soul", format: "LP", q: "velvet", sort: "price-asc" });
    assert.ok(performance.now() - started < 40);
    assert.ok(found.length >= 1);
    assert.ok(found.every((product) => product.genre === "Soul" && product.format === "LP"));
    assert.equal(found[0].title, "Velvet Frequency");
    const priced = filterProducts(EXAMPLE_PRODUCTS, { sort: "price-desc" });
    assert.ok(priced[0].pricePence >= priced[priced.length - 1].pricePence);
    const paged = pageOf(priced, 2);
    assert.equal(paged.page, 2);
    assert.equal(paged.items.length, 24);
    assert.equal(paged.total, priced.length);
  });

  it("ranks copper matches on the artist or title and ignores hidden catalogue numbers", () => {
    const copper = filterProducts(EXAMPLE_PRODUCTS, { q: "copper" });
    assert.ok(copper.length >= 2);
    assert.ok(copper.every((product) => `${product.artist} ${product.title}`.toLowerCase().includes("copper")));
    assert.match(copper[0].artist, /^Copper\b/i);
    assert.equal(swipeDecision(320, 90), "right");
    const ordered = withPhotosFirst([
      { photos: [] as string[], id: "blank" },
      { photos: ["https://i.ebayimg.com/a.jpg"], id: "sleeve" },
      { photos: [], id: "blank-2" },
    ]);
    assert.deepEqual(ordered.map((item) => item.id), ["sleeve", "blank", "blank-2"]);
    assert.equal(swipeDecision(-320, 90), "left");
    assert.equal(swipeDecision(4, 90), "tap");
  });
});

describe("products API", () => {
  it("lists example stock and hides nothing under £9.95", async () => {
    const response = await app().fetch(new Request("https://shop.test/api/products"), {});
    assert.equal(response.status, 200);
    const body = await read(response);
    const products = body.products as { pricePence: number; example: boolean }[];
    assert.ok(products.length >= 10);
    assert.ok(products.every((product) => product.example && product.pricePence >= MIN_PRICE_PENCE));
  });

  it("filters by genre and price band", async () => {
    const response = await app().fetch(
      new Request("https://shop.test/api/products?genre=Rock&band=10-15"),
      {},
    );
    const body = await read(response);
    const products = body.products as { genre: string; pricePence: number }[];
    assert.ok(products.length >= 1);
    assert.ok(products.every((product) => product.genre === "Rock" && product.pricePence <= 1500));
  });

  it("reports checkout as closed", async () => {
    const body = await read(await app().fetch(new Request("https://shop.test/api/health"), {}));
    assert.equal(body.checkout, false);
    assert.equal(body.preview, true);
    const catalogue = body.catalogue as { ok: boolean; count: number; minPricePence: number };
    assert.equal(catalogue.ok, true);
    assert.ok(catalogue.count > 0);
    assert.ok(catalogue.minPricePence >= MIN_PRICE_PENCE);
  });
});

describe("cargo", () => {
  it("adds once, rejects a second copy, and refuses sold stock", async () => {
    const api = app();
    const add = await api.fetch(
      new Request("https://shop.test/api/cargo", {
        method: "POST",
        body: JSON.stringify({ sessionId: SESSION, productId: "sf-ex-01" }),
      }),
    );
    assert.equal(add.status, 200);
    assert.equal((await read(add)).result, "added");

    const again = await api.fetch(
      new Request("https://shop.test/api/cargo", {
        method: "POST",
        body: JSON.stringify({ sessionId: SESSION, productId: "sf-ex-01" }),
      }),
    );
    const againBody = await read(again);
    assert.equal(againBody.result, "exists");
    assert.deepEqual(againBody.productIds, ["sf-ex-01"]);

    const sold = await api.fetch(
      new Request("https://shop.test/api/cargo", {
        method: "POST",
        body: JSON.stringify({ sessionId: SESSION, productId: "sf-ex-14" }),
      }),
    );
    assert.equal(sold.status, 409);

    const listed = await read(
      await api.fetch(new Request(`https://shop.test/api/cargo?sessionId=${SESSION}`), {}),
    );
    assert.deepEqual(listed.productIds, ["sf-ex-01"]);
  });

  it("removes a line", async () => {
    const api = app();
    await api.fetch(
      new Request("https://shop.test/api/cargo", {
        method: "POST",
        body: JSON.stringify({ sessionId: SESSION, productId: "sf-ex-07" }),
      }),
    );
    const removed = await read(
      await api.fetch(
        new Request("https://shop.test/api/cargo", {
          method: "DELETE",
          body: JSON.stringify({ sessionId: SESSION, productId: "sf-ex-07" }),
        }),
      ),
    );
    assert.deepEqual(removed.productIds, []);
  });
});

describe("admin", () => {
  it("stays hidden until a token is configured, then can mark an item sold", async () => {
    const api = app();
    const closed = await api.fetch(
      new Request("https://shop.test/api/admin/products", {
        method: "POST",
        headers: { authorization: "Bearer secret" },
        body: JSON.stringify({}),
      }),
      {},
    );
    assert.equal(closed.status, 404);

    const denied = await api.fetch(
      new Request("https://shop.test/api/admin/products/sf-ex-01", {
        method: "PATCH",
        body: JSON.stringify({ status: "sold" }),
      }),
      { ADMIN_TOKEN: "preview-token" },
    );
    assert.equal(denied.status, 401);

    const updated = await api.fetch(
      new Request("https://shop.test/api/admin/products/sf-ex-01", {
        method: "PATCH",
        headers: { authorization: "Bearer preview-token" },
        body: JSON.stringify({ status: "sold" }),
      }),
      { ADMIN_TOKEN: "preview-token" },
    );
    assert.equal(updated.status, 200);
    const body = await read(updated);
    assert.equal((body.product as { status: string }).status, "sold");

    const refused = await api.fetch(
      new Request("https://shop.test/api/cargo", {
        method: "POST",
        body: JSON.stringify({ sessionId: SESSION, productId: "sf-ex-01" }),
      }),
      { ADMIN_TOKEN: "preview-token" },
    );
    assert.equal(refused.status, 409);
  });
});
