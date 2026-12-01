import { combinedPostage, type PostageService } from "./postage.ts";

export const DISCOUNT_CODE = "sr10";

export type BasketLine = {
  id: string;
  format: string;
  pricePence: number;
  listingType?: "fixed" | "auction";
};

export function quoteBasket(lines: readonly BasketLine[], service: PostageService, code: string) {
  const payable = lines.filter((line) => line.listingType !== "auction");
  const recordsPence = payable.reduce((sum, line) => sum + line.pricePence, 0);
  const codeApplied = code.trim().toLowerCase() === DISCOUNT_CODE && recordsPence > 0;
  const discountPence = codeApplied ? Math.round(recordsPence * 0.1) : 0;
  const postage = combinedPostage(payable.map((line) => line.format), service);
  return {
    recordsPence,
    discountPence,
    codeApplied,
    postagePence: postage.pence,
    postageSummary: postage.summary,
    totalPence: recordsPence - discountPence + postage.pence,
    payable,
  };
}

export function discountedRecordAmounts(prices: readonly number[], discountPence: number): number[] {
  const total = prices.reduce((sum, price) => sum + price, 0);
  if (discountPence <= 0 || total <= 0) return prices.slice();
  const amounts = prices.map((price) => price - Math.floor((discountPence * price) / total));
  let drift = total - discountPence - amounts.reduce((sum, price) => sum + price, 0);
  const order = [...prices.keys()].sort((a, b) => prices[b]! - prices[a]!);
  for (const index of order) {
    if (drift === 0) break;
    amounts[index] = (amounts[index] ?? 0) - 1;
    drift -= 1;
  }
  return amounts;
}
