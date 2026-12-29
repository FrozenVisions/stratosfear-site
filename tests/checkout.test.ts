import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { quoteBasket } from "../shared/basket.ts";
import { checkoutAllowed, checkoutSessionParams } from "../shared/checkout.ts";
import { paidItemIds, stripeSignatureHeader } from "../shared/stripe-webhook.ts";
import { EXAMPLE_PRODUCTS } from "../shared/catalog.ts";
import ebayRows from "../data/ebay-active.json" with { type: "json" };
import { ebayActiveToProducts, type EbayActiveRow } from "../shared/ebay-stock.ts";
import { createApp } from "../worker/src/app.ts";
import { MemoryStore } from "../worker/src/store.ts";
import { loadLocalCatalogue } from "./catalogue-fixture.ts";

function app(store = new MemoryStore()) {
  return createApp(store, loadLocalCatalogue);
}

describe("checkout stays off until the live key is allowed", () => {
  it("prices two LPs with SR10 on the server rules", () => {
    const quote = quoteBasket(
      [
        { id: "a", format: "LP", pricePence: 1000 },
        { id: "b", format: "LP", pricePence: 2000 },
      ],
      "uk-tracked",
      "SR10",
    );
    assert.equal(quote.recordsPence, 3000);
    assert.equal(quote.discountPence, 300);
    assert.equal(quote.postagePence, 520);
    assert.equal(quote.totalPence, 3220);
    const params = checkoutSessionParams(
      [
        { id: "a", title: "One", format: "LP", pricePence: 1000 },
        { id: "b", title: "Two", format: "LP", pricePence: 2000 },
      ],
      "uk-tracked",
      "sr10",
    );
    assert.equal(params["shipping_options[0][shipping_rate_data][fixed_amount][amount]"], "520");
    assert.equal(params.success_url, "https://stratosfearrecords.com/checkout/success/");
    assert.equal(params["payment_method_types"], undefined);
    assert.equal(params["phone_number_collection[enabled]"], "true");
    assert.equal(params["shipping_address_collection[allowed_countries][0]"], "GB");
    const europe = checkoutSessionParams([{ id: "a", title: "One", format: "LP", pricePence: 1000 }], "europe", "");
    assert.equal(europe["shipping_address_collection[allowed_countries][0]"], "AT");
    assert.equal(Object.values(europe).includes("GB"), false);
    const americas = checkoutSessionParams([{ id: "a", title: "One", format: "LP", pricePence: 1000 }], "americas", "");
    assert.deepEqual(
      [americas["shipping_address_collection[allowed_countries][0]"], americas["shipping_address_collection[allowed_countries][1]"]],
      ["US", "CA"],
    );
    const australia = checkoutSessionParams([{ id: "a", title: "One", format: "LP", pricePence: 1000 }], "australia", "");
    assert.deepEqual(
      [australia["shipping_address_collection[allowed_countries][0]"], australia["shipping_address_collection[allowed_countries][1]"]],
      ["AU", "NZ"],
    );
    const collect = checkoutSessionParams([{ id: "a", title: "One", format: "LP", pricePence: 1000 }], "collect", "");
    assert.equal(collect["shipping_address_collection[allowed_countries][0]"], undefined);
    assert.equal(collect["phone_number_collection[enabled]"], "true");
  });

  it("refuses to open checkout while the flag is off, and refuses a test key", async () => {
    assert.equal(checkoutAllowed({}).ok, false);
    assert.equal(checkoutAllowed({ CHECKOUT_ENABLED: "true", STRIPE_SECRET_KEY: "sk_test_x" }).ok, false);
    assert.equal(checkoutAllowed({ CHECKOUT_ENABLED: "true", STRIPE_SECRET_KEY: "rk_live_x" }).ok, true);
    const response = await app().fetch(
      new Request("https://shop.test/api/checkout", { method: "POST", body: "{}" }),
    );
    assert.equal(response.status, 403);
    const health = await (await app().fetch(new Request("https://shop.test/api/health"))).json() as {
      checkout: boolean;
      catalogue: { ok: boolean; count: number; minPricePence: number };
    };
    assert.equal(health.checkout, false);
    assert.equal(health.catalogue.ok, true);
    assert.ok(health.catalogue.count > 0);
    assert.equal(health.catalogue.minPricePence, 995);
  });

  it("marks a paid Checkout Session sold and does not call eBay", async () => {
    assert.equal(paidItemIds({ type: "checkout.session.completed", data: { object: { payment_status: "unpaid", metadata: { item_ids: "x" } } } }), null);
    const store = new MemoryStore();
    const product = EXAMPLE_PRODUCTS[0]!;
    const secret = `whsec_${btoa("stratosfear-webhook-secret")}`;
    const payload = JSON.stringify({
      type: "checkout.session.completed",
      data: { object: { payment_status: "paid", metadata: { item_ids: product.id } } },
    });
    const response = await app(store).fetch(
      new Request("https://shop.test/api/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": await stripeSignatureHeader(payload, secret) },
        body: payload,
      }),
      { STRIPE_WEBHOOK_SECRET: secret },
    );
    assert.equal(response.status, 200);
    const body = (await response.json()) as { fulfilled: boolean; ebayEndQueued: string[] };
    assert.equal(body.fulfilled, true);
    assert.deepEqual(body.ebayEndQueued, [product.id]);
    assert.equal((await store.getProduct(product.id))?.status, "sold");
    assert.equal((await store.listSold()).includes(product.id), true);
  });

  it("prices a £9.95 record from the live shelves", () => {
    const products = ebayActiveToProducts(ebayRows as EbayActiveRow[]);
    const cheap = products.find((product) => product.pricePence === 995);
    assert.ok(cheap, "the shelves include a £9.95 record");
    const quote = quoteBasket(
      [{ id: cheap.id, format: cheap.format, pricePence: cheap.pricePence }],
      "uk-door",
      "",
    );
    assert.equal(quote.recordsPence, 995);
    assert.equal(quote.payable.length, 1);
  });

  it("opens checkout at the published £9.95 price and ignores a client price", async () => {
    const products = ebayActiveToProducts(ebayRows as EbayActiveRow[]);
    const cheap = products.find((product) => product.pricePence === 995);
    assert.ok(cheap, "the shelves include a £9.95 record");
    const originalFetch = globalThis.fetch;
    let stripeBody = "";
    globalThis.fetch = (async (input, init) => {
      const url = String(input);
      if (url.startsWith("https://api.stripe.com/")) {
        stripeBody = String(init?.body ?? "");
        return new Response(JSON.stringify({ url: "https://checkout.stripe.test/session" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }
      return originalFetch(input, init);
    }) as typeof fetch;
    try {
      const response = await app().fetch(
        new Request("https://shop.test/api/checkout", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ids: [cheap.id], service: "uk-door", code: "", pricePence: 1 }),
        }),
        { CHECKOUT_ENABLED: "true", STRIPE_SECRET_KEY: "rk_live_example" },
      );
      assert.equal(response.status, 200);
      assert.match(stripeBody, /line_items%5B0%5D%5Bprice_data%5D%5Bunit_amount%5D=995/);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("refuses checkout when the published catalogue is unavailable", async () => {
    const originalFetch = globalThis.fetch;
    let stripeCalled = false;
    globalThis.fetch = (async (input, init) => {
      if (String(input).startsWith("https://api.stripe.com/")) stripeCalled = true;
      return originalFetch(input, init);
    }) as typeof fetch;
    try {
      const response = await createApp(new MemoryStore(), async () => ({
        ok: false,
        source: "https://stratosfearrecords.com/ebay-active.json",
        error: "Catalogue source is unavailable.",
      })).fetch(
        new Request("https://shop.test/api/checkout", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ids: [String(ebayRows[0]?.item)], service: "uk-door", code: "" }),
        }),
        { CHECKOUT_ENABLED: "true", STRIPE_SECRET_KEY: "rk_live_example" },
      );
      assert.equal(response.status, 503);
      assert.equal(stripeCalled, false);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("refuses checkout for an id already recorded as sold", async () => {
    const store = new MemoryStore();
    const id = String(ebayRows[0]?.item);
    await store.markSold([id]);
    const listed = (await (await app(store).fetch(new Request("https://shop.test/api/sold"))).json()) as { ids: string[] };
    assert.equal(listed.ids.includes(id), true);
    const response = await app(store).fetch(
      new Request("https://shop.test/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ids: [id], service: "uk-door", code: "" }),
      }),
      { CHECKOUT_ENABLED: "true", STRIPE_SECRET_KEY: "rk_live_example" },
    );
    assert.equal(response.status, 409);
  });

  it("allows the shop and localhost, and refuses another origin", async () => {
    const api = app();
    const shop = await api.fetch(new Request("https://shop.test/api/health", { headers: { origin: "https://www.stratosfearrecords.com" } }));
    assert.equal(shop.headers.get("access-control-allow-origin"), "https://www.stratosfearrecords.com");
    const local = await api.fetch(new Request("https://shop.test/api/health", { headers: { origin: "http://127.0.0.1:4173" } }));
    assert.equal(local.headers.get("access-control-allow-origin"), "http://127.0.0.1:4173");
    const blocked = await api.fetch(new Request("https://shop.test/api/sold", { headers: { origin: "https://example.com" } }));
    assert.equal(blocked.status, 403);
    assert.equal(blocked.headers.get("access-control-allow-origin"), null);
  });
});
