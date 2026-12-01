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

const UK_LP = { "uk-door": 270, "uk-locker": 340, "uk-tracked": 470 } as const;
const UK_SEVEN = { "uk-door": 270, "uk-locker": 350, "uk-tracked": 380 } as const;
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
  const first = international
    ? lpParcel
      ? INTL_LP[service]
      : 1600
    : lpParcel
      ? UK_LP[service]
      : UK_SEVEN[service];
  const kind = lpParcel ? "LP / 12 inch" : "7 inch";
  const extraLabel = international ? "£1" : "50p";
  const extraText = extras === 0 ? "no extras" : `${extraLabel} × ${extras} extra`;
  return { pence: first + extras * extra, summary: `${formats.length} records · ${kind} parcel · first record plus ${extraText}` };
}
