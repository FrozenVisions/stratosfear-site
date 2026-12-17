import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { combinedPostage } from "../shared/postage.ts";
import { quoteBasket } from "../shared/basket.ts";
import { checkoutAllowed, checkoutSessionParams } from "../shared/checkout.ts";
import { paidItemIds, stripeSignatureHeader } from "../shared/stripe-webhook.ts";
import { EXAMPLE_PRODUCTS } from "../shared/catalog.ts";
import ebayRows from "../data/ebay-active.json" with { type: "json" };
import { createApp } from "../worker/src/app.ts";
import { MemoryStore } from "../worker/src/store.ts";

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
    assert.equal(quote.postagePence, 425);
    assert.equal(quote.totalPence, 3125);
    const params = checkoutSessionParams(
      [
        { id: "a", title: "One", format: "LP", pricePence: 1000 },
        { id: "b", title: "Two", format: "LP", pricePence: 2000 },
      ],
      "uk-tracked",
      "sr10",
    );
    assert.equal(params["shipping_options[0][shipping_rate_data][fixed_amount][amount]"], "425");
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

  it("matches eBay's separate postage: Tracked 48 £3.75, InPost £2.70, 50p per extra", () => {
    const one = ["LP"];
    const three = ["LP", '7"', "12\""];
    assert.equal(combinedPostage(one, "uk-tracked").pence, 375);
    assert.equal(combinedPostage(one, "uk-door").pence, 270);
    assert.equal(combinedPostage(three, "uk-tracked").pence, 475);
    assert.equal(combinedPostage(three, "uk-door").pence, 370);
    assert.equal(combinedPostage(['7"'], "uk-tracked").pence, 375);
    assert.equal(combinedPostage(['7"', '7"'], "uk-door").pence, 320);
    assert.equal(combinedPostage(three, "uk-locker").pence, 370);
    assert.equal(combinedPostage(three, "collect").pence, 0);
    assert.equal(combinedPostage(one, "europe").pence, 1400);
    assert.equal(combinedPostage(three, "americas").pence, 2600);
    assert.equal(combinedPostage(three, "australia").pence, 3600);
    assert.equal(combinedPostage(['7"', '7"'], "europe").pence, 1700);
  });

  it("refuses to open checkout while the flag is off, and refuses a test key", async () => {
    assert.equal(checkoutAllowed({}).ok, false);
    assert.equal(checkoutAllowed({ CHECKOUT_ENABLED: "true", STRIPE_SECRET_KEY: "sk_test_x" }).ok, false);
    assert.equal(checkoutAllowed({ CHECKOUT_ENABLED: "true", STRIPE_SECRET_KEY: "rk_live_x" }).ok, true);
    const response = await createApp(new MemoryStore()).fetch(
      new Request("https://shop.test/api/checkout", { method: "POST", body: "{}" }),
    );
    assert.equal(response.status, 403);
    const health = await (await createApp(new MemoryStore()).fetch(new Request("https://shop.test/api/health"))).json() as { checkout: boolean };
    assert.equal(health.checkout, false);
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
    const response = await createApp(store).fetch(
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

  it("refuses checkout for an id already recorded as sold", async () => {
    const store = new MemoryStore();
    const id = String(ebayRows[0]?.item);
    await store.markSold([id]);
    const listed = (await (await createApp(store).fetch(new Request("https://shop.test/api/sold"))).json()) as { ids: string[] };
    assert.equal(listed.ids.includes(id), true);
    const response = await createApp(store).fetch(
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
    const app = createApp(new MemoryStore());
    const shop = await app.fetch(new Request("https://shop.test/api/health", { headers: { origin: "https://www.stratosfearrecords.com" } }));
    assert.equal(shop.headers.get("access-control-allow-origin"), "https://www.stratosfearrecords.com");
    const local = await app.fetch(new Request("https://shop.test/api/health", { headers: { origin: "http://127.0.0.1:4173" } }));
    assert.equal(local.headers.get("access-control-allow-origin"), "http://127.0.0.1:4173");
    const blocked = await app.fetch(new Request("https://shop.test/api/sold", { headers: { origin: "https://example.com" } }));
    assert.equal(blocked.status, 403);
    assert.equal(blocked.headers.get("access-control-allow-origin"), null);
  });
});

describe("webhook acknowledges events that are not Stratosfear's", () => {
  const secret = `whsec_${btoa("stratosfear-webhook-secret")}`;
  async function deliver(payload: string, header?: string, store = new MemoryStore()) {
    return createApp(store).fetch(
      new Request("https://shop.test/api/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": header ?? (await stripeSignatureHeader(payload, secret)) },
        body: payload,
      }),
      { STRIPE_WEBHOOK_SECRET: secret },
    );
  }

  it("returns 200 and fulfils nothing for a Whole Lotta Vinyl checkout session", async () => {
    const store = new MemoryStore();
    const payload = JSON.stringify({
      type: "checkout.session.completed",
      data: { object: { payment_status: "paid", metadata: { cart: "[]", courier_carrier: "Royal Mail" } } },
    });
    const response = await deliver(payload, undefined, store);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { received: true, fulfilled: false });
    assert.deepEqual(await store.listSold(), []);
  });

  it("returns 200 for an event type it does not use", async () => {
    const response = await deliver(JSON.stringify({ type: "charge.succeeded", data: { object: {} } }));
    assert.equal(response.status, 200);
  });

  it("still returns 400 for a bad or missing signature", async () => {
    const payload = JSON.stringify({ type: "checkout.session.completed", data: { object: { payment_status: "paid", metadata: { item_ids: "1" } } } });
    assert.equal((await deliver(payload, `t=${Math.floor(Date.now() / 1000)},v1=${"0".repeat(64)}`)).status, 400);
    assert.equal((await deliver(payload, "")).status, 400);
  });
});
