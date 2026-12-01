import { discountedRecordAmounts, quoteBasket, type BasketLine } from "./basket.ts";
import type { PostageService } from "./postage.ts";
import { SITE_ORIGIN } from "./seo.ts";

export type CheckoutEnv = {
  CHECKOUT_ENABLED?: string;
  STRIPE_SECRET_KEY?: string;
};

/** Off unless CHECKOUT_ENABLED is the string "true". */
export function checkoutEnabled(env: { CHECKOUT_ENABLED?: string }): boolean {
  return env.CHECKOUT_ENABLED === "true";
}

export function checkoutAllowed(env: CheckoutEnv): { ok: true } | { ok: false; status: number; error: string } {
  if (!checkoutEnabled(env)) return { ok: false, status: 403, error: "Checkout is switched off." };
  const key = env.STRIPE_SECRET_KEY ?? "";
  if (key.startsWith("sk_test_") || key.startsWith("rk_test_")) {
    return { ok: false, status: 403, error: "This worker takes a live key. Test keys are refused." };
  }
  if (!(key.startsWith("sk_live_") || key.startsWith("rk_live_"))) {
    return { ok: false, status: 400, error: "A live Stripe restricted key is not configured." };
  }
  return { ok: true };
}

export function checkoutSessionParams(
  items: readonly (BasketLine & { title: string })[],
  service: PostageService,
  code: string,
): Record<string, string> {
  const quote = quoteBasket(items, service, code);
  const titles = new Map(items.map((item) => [item.id, item.title]));
  const amounts = discountedRecordAmounts(
    quote.payable.map((item) => item.pricePence),
    quote.discountPence,
  );
  const params: Record<string, string> = {
    mode: "payment",
    success_url: `${SITE_ORIGIN}/checkout/success/`,
    cancel_url: `${SITE_ORIGIN}/checkout/cancel/`,
    "shipping_options[0][shipping_rate_data][type]": "fixed_amount",
    "shipping_options[0][shipping_rate_data][display_name]": "Combined postage",
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]": String(quote.postagePence),
    "shipping_options[0][shipping_rate_data][fixed_amount][currency]": "gbp",
    "metadata[discount_code]": quote.codeApplied ? "SR10" : "",
    "metadata[postage_service]": service,
    "metadata[item_ids]": quote.payable.map((item) => item.id).join(","),
    integration_identifier: "stratosfear-checkout-m4q8w2ln",
  };
  quote.payable.forEach((item, index) => {
    params[`line_items[${index}][quantity]`] = "1";
    params[`line_items[${index}][price_data][currency]`] = "gbp";
    params[`line_items[${index}][price_data][unit_amount]`] = String(amounts[index]);
    params[`line_items[${index}][price_data][product_data][name]`] = (titles.get(item.id) ?? item.id).slice(0, 120);
    params[`line_items[${index}][price_data][product_data][metadata][ebay_item]`] = item.id;
  });
  return params;
}
