import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { quoteBasket } from "../shared/basket.ts";
import { checkoutAllowed, checkoutSessionParams } from "../shared/checkout.ts";
import { paidItemIds, stripeSignatureHeader } from "../shared/stripe-webhook.ts";
import { EXAMPLE_PRODUCTS } from "../shared/catalog.ts";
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
  });
});
