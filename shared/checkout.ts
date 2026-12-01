import { discountedRecordAmounts, quoteBasket, type BasketLine } from "./basket.ts";
import type { PostageService } from "./postage.ts";

/** The published shop keeps checkout off until a test payment has been seen. */
export const CHECKOUT_ENABLED = false;

export type CheckoutEnv = {
  CHECKOUT_MODE?: string;
  STRIPE_SECRET_KEY?: string;
};

export function stripeKeyMode(key: string): "test" | "live" | "missing" {
  if (key.startsWith("sk_test_") || key.startsWith("rk_test_")) return "test";
  if (key.startsWith("sk_live_") || key.startsWith("rk_live_")) return "live";
  return "missing";
}

export function checkoutAllowed(env: CheckoutEnv): { ok: true } | { ok: false; status: number; error: string } {
  if (env.CHECKOUT_MODE !== "test") {
    return { ok: false, status: 403, error: "Checkout is switched off." };
  }
  const mode = stripeKeyMode(env.STRIPE_SECRET_KEY ?? "");
  if (mode === "live") return { ok: false, status: 403, error: "Live Stripe keys are refused." };
  if (mode !== "test") return { ok: false, status: 400, error: "A Stripe test key is not configured." };
  return { ok: true };
}

export type CheckoutItem = BasketLine & { title: string };

/** Body for checkout.sessions.create. Prices are recomputed here; the browser total is not trusted. */
export function checkoutSessionParams(items: readonly CheckoutItem[], service: PostageService, code: string, origin: string): Record<string, string> {
  const quote = quoteBasket(items, service, code);
  const payable = items.filter((item) => quote.payableIds.includes(item.id));
  const amounts = discountedRecordAmounts(payable.map((item) => item.pricePence), quote.discountPence);
  const params: Record<string, string> = {
    mode: "payment",
    success_url: `${origin}/?checkout=success`,
    cancel_url: `${origin}/?checkout=cancel`,
    "shipping_options[0][shipping_rate_data][type]": "fixed_amount",
    "shipping_options[0][shipping_rate_data][display_name]": "Combined postage",
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]": String(quote.postagePence),
    "shipping_options[0][shipping_rate_data][fixed_amount][currency]": "gbp",
    "metadata[discount_code]": quote.codeApplied ? "SR10" : "",
    "metadata[postage_service]": service,
    "metadata[records_pence]": String(quote.recordsPence),
    "metadata[discount_pence]": String(quote.discountPence),
    "metadata[item_ids]": quote.payableIds.join(","),
  };
  payable.forEach((item, index) => {
    params[`line_items[${index}][quantity]`] = "1";
    params[`line_items[${index}][price_data][currency]`] = "gbp";
    params[`line_items[${index}][price_data][unit_amount]`] = String(amounts[index]);
    params[`line_items[${index}][price_data][product_data][name]`] = item.title.slice(0, 120);
    params[`line_items[${index}][price_data][product_data][metadata][ebay_item]`] = item.id;
  });
  return params;
}
