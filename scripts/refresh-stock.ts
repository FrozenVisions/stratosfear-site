import { writeFile, readFile } from "node:fs/promises";
import { shelfRowToProduct, type ShelfRow } from "../shared/wlv.ts";
import { MIN_PRICE_PENCE, type Product } from "../shared/types.ts";

const SHOP = "https://www.wholelottavinyl.com";
const OUT = new URL("../app/public/stock.json", import.meta.url);

type Node = { t?: number; s?: unknown; i?: number; o?: number; a?: Node[]; p?: { k?: string[]; v?: Node[] } };

function decode(node: Node | null | undefined, refs = new Map<number, unknown>()): unknown {
  if (!node || typeof node.t !== "number") return null;
  if (node.t === 4) {
    if (typeof node.i !== "number" || !refs.has(node.i)) throw new Error(`Missing stock reference ${node.i}`);
    return refs.get(node.i);
  }
  const keep = (value: unknown) => {
    if (typeof node.i === "number") refs.set(node.i, value);
    return value;
  };
  if (node.t === 0) return keep(Number(node.s));
  if (node.t === 1) return keep(String(node.s ?? ""));
  if (node.t === 2) {
    const special: Record<number, unknown> = { 0: null, 1: undefined, 2: true, 3: false };
    return keep(special[Number(node.s)] ?? null);
  }
  if (node.t === 9) {
    const list: unknown[] = [];
    keep(list);
    for (const item of node.a ?? []) list.push(decode(item, refs));
    return list;
  }
  if (node.t === 10 || node.t === 11) {
    const out: Record<string, unknown> = {};
    keep(out);
    const keys = node.p?.k ?? [];
    const values = node.p?.v ?? [];
    keys.forEach((key, index) => {
      out[key] = decode(values[index], refs);
    });
    return out;
  }
  throw new Error(`Unexpected stock value type ${node.t}`);
}

let nextId = 0;
function encode(value: unknown): Node {
  if (typeof value === "number") return { t: 0, s: value };
  if (typeof value === "string") return { t: 1, s: value };
  if (value === null || value === undefined) return { t: 2, s: 0 };
  if (typeof value === "boolean") return { t: 2, s: value ? 2 : 3 };
  if (Array.isArray(value)) return { t: 9, i: nextId++, a: value.map((item) => encode(item)), o: 0 };
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  return { t: 10, i: nextId++, p: { k: keys, v: keys.map((key) => encode(record[key])) } };
}

async function text(url: string): Promise<string> {
  const response = await fetch(url, { headers: { accept: "text/html,application/javascript,*/*" } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

async function shopHashes(): Promise<string[]> {
  const html = await text(SHOP);
  const src = html.match(/\/assets\/records\.functions-[A-Za-z0-9_-]+\.js/)?.[0];
  if (!src) throw new Error("The shop page no longer publishes a records function");
  const js = await text(`${SHOP}${src}`);
  return [...js.matchAll(/method:`GET`\}\)\.handler\(t\(`([a-f0-9]{64})`\)/g)].map((match) => match[1] ?? "");
}

async function callShop(hash: string, page: number): Promise<Record<string, unknown> | null> {
  nextId = 0;
  const payload = { t: encode({ data: { price_min: MIN_PRICE_PENCE, page, pageSize: 24 } }), f: 0, m: [] };
  const url = `${SHOP}/_serverFn/${hash}?${new URLSearchParams({ payload: JSON.stringify(payload) })}`;
  const response = await fetch(url, { headers: { accept: "application/json", "x-tsr-serverFn": "true" } });
  if (!response.ok) return null;
  const body = decode((await response.json()) as Node) as { result?: Record<string, unknown> };
  const result = body?.result;
  if (!result || !Array.isArray(result.records) || typeof result.total !== "number") return null;
  return result;
}

async function findShopHash(hashes: string[]): Promise<string> {
  for (const hash of hashes) {
    const result = await callShop(hash, 1);
    if (result) return hash;
  }
  throw new Error("None of the public shop functions returned a record list");
}

function rowsOf(result: Record<string, unknown>): ShelfRow[] {
  return (result.records as ShelfRow[]).filter((row) => row && typeof row.id === "string" && typeof row.pricePence === "number");
}

async function main(): Promise<void> {
  const hash = await findShopHash(await shopHashes());
  const first = await callShop(hash, 1);
  if (!first) throw new Error("The shop list did not load");
  const total = Number(first.total);
  const pageSize = Number(first.pageSize) || 24;
  const pages = Math.ceil(total / pageSize);
  const rows = rowsOf(first);
  for (let page = 2; page <= pages; page += 1) {
    const result = await callShop(hash, page);
    if (!result) throw new Error(`Shop page ${page} did not load`);
    rows.push(...rowsOf(result));
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
  const priced = rows.filter((row) => row.pricePence >= MIN_PRICE_PENCE && row.title?.trim());
  const unfiled = priced.filter((row) => !row.genre?.trim());
  if (unfiled.length) console.log(`Skipping ${unfiled.length} records with no genre`);
  const products = priced.filter((row) => row.genre?.trim()).map((row) => shelfRowToProduct(row));
  const ids = new Set(products.map((product) => product.id));
  if (ids.size !== products.length) throw new Error("The shop list contained a duplicate record");
  if (products.length < 100) throw new Error(`Only ${products.length} records at £10 or more; refusing to replace the shelves`);
  let previous = 0;
  try {
    previous = (JSON.parse(await readFile(OUT, "utf8")) as Product[]).length;
  } catch {
    previous = 0;
  }
  if (previous > 0 && products.length < previous * 0.5) {
    throw new Error(`Stock fell from ${previous} to ${products.length}; refusing to publish a partial list`);
  }
  products.sort((a, b) => {
    const named = (product: Product) => (product.artist ? 0 : 1);
    return named(a) - named(b) || a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title) || a.id.localeCompare(b.id);
  });
  await writeFile(OUT, `${JSON.stringify(products)}\n`);
  const prices = products.map((product) => product.pricePence);
  console.log(
    JSON.stringify({
      count: products.length,
      min: Math.min(...prices),
      max: Math.max(...prices),
      samples: products.slice(0, 2).map((product) => product.buyUrl),
    }),
  );
}

await main();
