export type PostageService = "uk-door" | "uk-locker" | "uk-tracked" | "collect" | "europe" | "americas" | "australia";

const SERVICES = ["uk-door", "uk-locker", "uk-tracked", "collect", "europe", "americas", "australia"] as const;

export function isPostageService(value: string): value is PostageService {
  return (SERVICES as readonly string[]).includes(value);
}

export function postageClass(format: string): "lp" | "seven" {
  const value = format.toLowerCase();
  const seven = value.includes('7"') || value.includes("7 inch") || value === "10 x 7";
  const larger = value.includes("lp") || value.includes("12") || value.includes("box");
  if (seven && !larger) return "seven";
  return "lp";
}

/**
 * UK postage matches eBay's separate postage from 8 Dec 2026, the same for every format:
 * Royal Mail Tracked 48 £3.75 (the default), InPost store to door £2.70.
 * "uk-locker" is no longer offered on eBay. It stays accepted so a basket opened on an
 * older page still prices, and it costs the same as InPost store to door.
 */
const UK_FIRST = { "uk-door": 270, "uk-locker": 270, "uk-tracked": 375 } as const;
const INTL_LP = { europe: 1400, americas: 2400, australia: 3400 } as const;

/** One parcel. The first record sets the rate. Each extra record adds 50p in the UK or £1 abroad. */
export function combinedPostage(formats: readonly string[], service: PostageService): { pence: number; summary: string } {
  if (formats.length === 0 || service === "collect") {
    return { pence: 0, summary: service === "collect" ? "Collection in Mansfield is free." : "No records to post." };
  }
  const lpParcel = formats.some((format) => postageClass(format) === "lp");
  const extras = formats.length - 1;
  const international = service === "europe" || service === "americas" || service === "australia";
  const extra = international ? 100 : 50;
  const first = international ? (lpParcel ? INTL_LP[service] : 1600) : UK_FIRST[service];
  const kind = international ? (lpParcel ? " · LP / 12 inch parcel" : " · 7 inch parcel") : "";
  const extraLabel = international ? "£1" : "50p";
  const extraText = extras === 0 ? "no extras" : `${extraLabel} × ${extras} extra`;
  return { pence: first + extras * extra, summary: `${formats.length} records${kind} · first record plus ${extraText}` };
}
