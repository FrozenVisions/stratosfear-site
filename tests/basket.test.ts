import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { quoteBasket } from "../shared/basket.ts";
import { checkoutAllowed, checkoutSessionParams, CHECKOUT_ENABLED } from "../shared/checkout.ts";
import { combinedPostage } from "../shared/postage.ts";
import { stripeSignatureHeader, verifyStripeSignature } from "../shared/stripe-signature.ts";
import { createApp } from "../worker/src/app.ts";
import { MemoryStore } from "../worker/src/store.ts";

describe("combined postage and SR10", () => {
  it("adds 50p for a second LP and keeps the discount off the postage", () => {
    const postage = combinedPostage(["LP", "LP"], "uk-tracked");
    assert.equal(postage.pence, 520);
    const quote = quoteBasket(
      [
        { id: "a", format: "LP", pricePence: 1000, listingType: "fixed" },
        { id: "b", format: "12\"", pricePence: 2000, listingType: "fixed" },
      ],
      "uk-tracked",
      " sr10 ",
    );
    assert.equal(quote.codeApplied, true);
    assert.equal(quote.recordsPence, 3000);
    assert.equal(quote.discountPence, 300);
    assert.equal(quote.postagePence, 520);
    assert.equal(quote.totalPence, 3220);
    assert.equal(CHECKOUT_ENABLED, false);
  });

  it("uses the 7 inch card only when every record is a 7 inch", () => {
    assert.equal(combinedPostage(['7"', '7"'], "uk-locker").pence, 400);
    assert.equal(combinedPostage(['7"', "LP"], "uk-locker").pence, 390);
    assert.equal(combinedPostage(["LP", "LP"], "europe").pence, 1500);
    assert.equal(combinedPostage(['7"'], "australia").pence, 1600);
    assert.equal(combinedPostage(["LP", "LP"], "collect").pence, 0);
  });

  it("leaves auctions out of the payable basket", () => {
    const quote = quoteBasket(
      [
        { id: "a", format: "LP", pricePence: 1000, listingType: "auction" },
        { id: "b", format: "LP", pricePence: 1500, listingType: "fixed" },
      ],
      "uk-door",
      "SR10",
    );
    assert.deepEqual(quote.auctionIds, ["a"]);
    assert.equal(quote.recordsPence, 1500);
    assert.equal(quote.discountPence, 150);
    assert.equal(quote.postagePence, 270);
  });

  it("refuses a live Stripe key and a switched-off checkout", async () => {
    assert.deepEqual(checkoutAllowed({}), { ok: false, status: 403, error: "Checkout is switched off." });
    assert.equal(checkoutAllowed({ CHECKOUT_MODE: "test", STRIPE_SECRET_KEY: "sk_live_secret" }).ok, false);
    assert.equal(checkoutAllowed({ CHECKOUT_MODE: "test", STRIPE_SECRET_KEY: "rk_test_restricted" }).ok, true);
    const params = checkoutSessionParams(
      [{ id: "1", title: "Artist — Title", format: "LP", pricePence: 1000, listingType: "fixed" }],
      "uk-tracked",
      "SR10",
      "https://shop.test",
    );
    assert.equal(params["shipping_options[0][shipping_rate_data][fixed_amount][amount]"], "470");
    assert.equal(params["line_items[0][price_data][unit_amount]"], "900");
    assert.equal(params["metadata[item_ids]"], "1");
    const api = createApp(new MemoryStore());
    const refused = await api.fetch(new Request("https://shop.test/api/checkout", { method: "POST", body: "{}" }));
    assert.equal(refused.status, 403);
  });

  it("marks a paid session sold and only queues an eBay end", async () => {
    const api = createApp(new MemoryStore());
    const secret = `whsec_${btoa("stratosfear-test-secret")}`;
    const payload = JSON.stringify({
      type: "checkout.session.completed",
      data: { object: { payment_status: "paid", metadata: { item_ids: "sf-ex-01" } } },
    });
    const header = await stripeSignatureHeader(secret, payload, Math.floor(Date.now() / 1000));
    assert.equal(await verifyStripeSignature(payload, header, secret), true);
    const response = await api.fetch(
      new Request("https://shop.test/api/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": header },
        body: payload,
      }),
      { STRIPE_WEBHOOK_SECRET: secret },
    );
    const body = (await response.json()) as { sold: string[]; ebayEndQueue: string[] };
    assert.deepEqual(body.sold, ["sf-ex-01"]);
    assert.deepEqual(body.ebayEndQueue, ["sf-ex-01"]);
    const listed = (await (await api.fetch(new Request("https://shop.test/api/products/sf-ex-01"))).json()) as { product: { status: string; notes: string } };
    assert.equal(listed.product.status, "sold");
    assert.match(listed.product.notes, /No eBay write/);
  });
});
