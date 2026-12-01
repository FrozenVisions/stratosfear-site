export type PostageService = "uk-door" | "uk-locker" | "uk-tracked" | "collect" | "europe" | "americas" | "australia";

export type PostageClass = "lp" | "seven";

export const POSTAGE_SERVICES: readonly { id: PostageService; label: string }[] = [
  { id: "uk-door", label: "InPost store to door" },
  { id: "uk-locker", label: "InPost locker" },
  { id: "uk-tracked", label: "Royal Mail Tracked 24" },
  { id: "collect", label: "Collect in Mansfield" },
  { id: "europe", label: "Europe, International Tracked" },
  { id: "americas", label: "Americas, International Tracked" },
  { id: "australia", label: "Australia, International Tracked" },
];

/** A 7" parcel uses the 7" card. Any LP, 12" or box makes the whole parcel an LP parcel. */
export function postageClass(format: string): PostageClass {
  const value = format.toLowerCase();
  const seven = value.includes('7"') || value.includes("7 inch") || value === "10 x 7";
  const larger = value.includes("lp") || value.includes('12') || value.includes("box");
  if (seven && !larger) return "seven";
  return "lp";
}

const UK_LP = { "uk-door": 270, "uk-locker": 340, "uk-tracked": 470 } as const;
const UK_SEVEN = { "uk-door": 270, "uk-locker": 350, "uk-tracked": 380 } as const;
const INTL_LP = { europe: 1400, americas: 2400, australia: 3400 } as const;

export function combinedPostage(formats: readonly string[], service: PostageService): {
  pence: number;
  summary: string;
} {
  const count = formats.length;
  if (count === 0 || service === "collect") {
    return {
      pence: 0,
      summary: service === "collect" ? "Collection in Mansfield is free." : "No records to post.",
    };
  }
  const lpParcel = formats.some((format) => postageClass(format) === "lp");
  const extras = count - 1;
  const international = service === "europe" || service === "americas" || service === "australia";
  const extraPence = international ? 100 : 50;
  const first = international
    ? lpParcel
      ? INTL_LP[service]
      : 1600
    : lpParcel
      ? UK_LP[service as keyof typeof UK_LP]
      : UK_SEVEN[service as keyof typeof UK_SEVEN];
  const pence = first + extras * extraPence;
  const kind = lpParcel ? "LP / 12 inch" : "7 inch";
  const extraLabel = international ? "£1" : "50p";
  const extraText = extras === 0 ? "no extras" : `${extraLabel} × ${extras} extra record${extras === 1 ? "" : "s"}`;
  return {
    pence,
    summary: `${count} record${count === 1 ? "" : "s"} · ${kind} parcel · first record plus ${extraText}`,
  };
}
