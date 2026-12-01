import { discountedRecordAmounts, quoteBasket, type BasketLine } from "./basket.ts";
import type { PostageService } from "./postage.ts";
import { SITE_ORIGIN } from "./seo.ts";

/** EU, EEA and Switzerland. UK postage uses GB on its own. */
export const EUROPE_COUNTRIES = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT",
  "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "CH",
] as const;

export function shippingCountries(service: PostageService): readonly string[] | null {
  if (service === "collect") return null;
  if (service === "uk-door" || service === "uk-locker" || service === "uk-tracked") return ["GB"];
  if (service === "americas") return ["US", "CA"];
  if (service === "australia") return ["AU", "NZ"];
  return EUROPE_COUNTRIES;
}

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
    "phone_number_collection[enabled]": "true",
  };
  const countries = shippingCountries(service);
  countries?.forEach((country, index) => {
    params[`shipping_address_collection[allowed_countries][${index}]`] = country;
  });
  quote.payable.forEach((item, index) => {
    params[`line_items[${index}][quantity]`] = "1";
    params[`line_items[${index}][price_data][currency]`] = "gbp";
    params[`line_items[${index}][price_data][unit_amount]`] = String(amounts[index]);
    params[`line_items[${index}][price_data][product_data][name]`] = (titles.get(item.id) ?? item.id).slice(0, 120);
    params[`line_items[${index}][price_data][product_data][metadata][ebay_item]`] = item.id;
  });
  return params;
}
