import { EXAMPLE_PRODUCTS } from "../../shared/catalog.ts";
import {
  GENRES,
  MIN_PRICE_PENCE,
  SOURCES,
  STATUSES,
  filterProducts,
  isUuid,
  type Product,
  type ProductQuery,
  type ProductSource,
  type ProductStatus,
} from "../../shared/types.ts";
import ebayRows from "../../data/ebay-active.json" with { type: "json" };
import { quoteBasket } from "../../shared/basket.ts";
import { checkoutAllowed, checkoutEnabled, checkoutSessionParams } from "../../shared/checkout.ts";
import { ebayActiveToProducts, type EbayActiveRow } from "../../shared/ebay-stock.ts";
import { isPostageService } from "../../shared/postage.ts";
import { paidItemIds, verifyStripeSignature } from "../../shared/stripe-webhook.ts";
import type { ProductPatch, Store } from "./store.ts";

export type AppEnv = {
  ADMIN_TOKEN?: string;
  CHECKOUT_ENABLED?: string;
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
};

const MAX_BODY = 20_000;

function shopOrigin(origin: string | null): string | null {
  if (!origin) return null;
  if (origin === "https://stratosfearrecords.com" || origin === "https://www.stratosfearrecords.com") return origin;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return origin;
  return null;
}

function corsHeaders(request: Request): HeadersInit {
  const headers: Record<string, string> = {
    "access-control-allow-methods": "GET, POST, DELETE, PATCH, OPTIONS",
    "access-control-allow-headers": "content-type, authorization",
    vary: "Origin",
  };
  const allowed = shopOrigin(request.headers.get("Origin"));
  if (allowed) headers["access-control-allow-origin"] = allowed;
  return headers;
}

function json(request: Request, data: unknown, status = 200, cache = "no-store"): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": cache,
      ...corsHeaders(request),
    },
  });
}

function empty(request: Request, status: number): Response {
  return new Response(null, { status, headers: corsHeaders(request) });
}

async function readJson(request: Request): Promise<{ ok: true; value: unknown } | { ok: false; response: Response }> {
  const claimed = Number(request.headers.get("content-length") || "0");
  if (claimed > MAX_BODY) return { ok: false, response: json(request, { error: "Body too large" }, 413) };
  const text = await request.text();
  if (text.length > MAX_BODY) return { ok: false, response: json(request, { error: "Body too large" }, 413) };
  if (!text) return { ok: true, value: {} };
  try {
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, response: json(request, { error: "Invalid JSON" }, 400) };
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

function photoList(value: unknown): string[] | null {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 8) return null;
  const photos: string[] = [];
  for (const item of value) {
    if (typeof item !== "string" || item.length > 400) return null;
    if (!/^https:\/\/[^\s]+$/i.test(item)) return null;
    photos.push(item);
  }
  return photos;
}

function parseProduct(value: unknown): { product: Product } | { error: string } {
  if (!isRecord(value)) return { error: "Expected an object" };
  const id = asString(value.id, 80);
  const artist = asString(value.artist, 160);
  const title = asString(value.title, 160);
  const format = asString(value.format, 40);
  const grade = asString(value.grade, 40);
  const genre = asString(value.genre, 40);
  const blurb = asString(value.blurb, 600);
  const status = asString(value.status, 20);
  const source = asString(value.source, 20);
  if (!id || !artist || !title || !format || !grade || !genre || !blurb || !status || !source) {
    return { error: "Missing required fields" };
  }
  if (!/^[a-z0-9][a-z0-9-]{1,78}$/i.test(id)) return { error: "Invalid id" };
  if (!(GENRES as readonly string[]).includes(genre)) return { error: "Unknown genre" };
  if (!(STATUSES as readonly string[]).includes(status)) return { error: "Unknown status" };
  if (!(SOURCES as readonly string[]).includes(source)) return { error: "Unknown source" };
  if (typeof value.pricePence !== "number" || !Number.isInteger(value.pricePence) || value.pricePence < MIN_PRICE_PENCE) {
    return { error: "Price must be a whole number of pence, at least 1000" };
  }
  const photos = photoList(value.photos);
  if (!photos) return { error: "Photos must be an array of https URLs" };
  const sourceId = value.sourceId === null || value.sourceId === undefined ? null : asString(value.sourceId, 120);
  if (value.sourceId !== null && value.sourceId !== undefined && !sourceId) return { error: "Invalid sourceId" };
  const coverRaw = isRecord(value.cover) ? value.cover : null;
  const cover = {
    a: asString(coverRaw?.a, 20) ?? "#efe7da",
    b: asString(coverRaw?.b, 20) ?? "#3a342c",
    c: asString(coverRaw?.c, 20) ?? "#14120f",
    monogram: (asString(coverRaw?.monogram, 4) ?? "EX").toUpperCase(),
  };
  const year = value.year === null || value.year === undefined ? null : value.year;
  if (year !== null && (typeof year !== "number" || !Number.isInteger(year) || year < 1900 || year > 2100)) {
    return { error: "Invalid year" };
  }
  const product: Product = {
    id,
    artist,
    title,
    format,
    grade,
    pricePence: value.pricePence,
    genre: genre as Product["genre"],
    photos,
    status: status as ProductStatus,
    source: source as ProductSource,
    sourceId,
    catalogNumber: asString(value.catalogNumber, 40) ?? "",
    labelName: asString(value.labelName, 80) ?? "",
    country: asString(value.country, 40) ?? "",
    year,
    blurb,
    notes: typeof value.notes === "string" ? value.notes.slice(0, 600) : "",
    example: value.example === false ? false : true,
    cover,
  };
  return { product };
}

function parsePatch(value: unknown): { patch: ProductPatch } | { error: string } {
  if (!isRecord(value)) return { error: "Expected an object" };
  const patch: ProductPatch = {};
  if (value.status !== undefined) {
    const status = asString(value.status, 20);
    if (!status || !(STATUSES as readonly string[]).includes(status)) return { error: "Unknown status" };
    patch.status = status as ProductStatus;
  }
  if (value.pricePence !== undefined) {
    if (typeof value.pricePence !== "number" || !Number.isInteger(value.pricePence) || value.pricePence < MIN_PRICE_PENCE) {
      return { error: "Price must be a whole number of pence, at least 1000" };
    }
    patch.pricePence = value.pricePence;
  }
  if (value.grade !== undefined) {
    const grade = asString(value.grade, 40);
    if (!grade) return { error: "Invalid grade" };
    patch.grade = grade;
  }
  if (value.notes !== undefined) {
    if (typeof value.notes !== "string" || value.notes.length > 600) return { error: "Invalid notes" };
    patch.notes = value.notes;
  }
  if (value.photos !== undefined) {
    const photos = photoList(value.photos);
    if (!photos) return { error: "Photos must be an array of https URLs" };
    patch.photos = photos;
  }
  if (!Object.keys(patch).length) return { error: "Nothing to update" };
  return { patch };
}

function authorize(request: Request, env: AppEnv): boolean {
  const token = env.ADMIN_TOKEN;
  if (!token) return false;
  const header = request.headers.get("authorization") || "";
  const offered = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (offered.length !== token.length) return false;
  let mismatch = 0;
  for (let i = 0; i < token.length; i += 1) mismatch |= offered.charCodeAt(i) ^ token.charCodeAt(i);
  return mismatch === 0;
}

function queryFrom(url: URL): ProductQuery {
  return {
    genre: url.searchParams.get("genre") ?? undefined,
    band: url.searchParams.get("band") ?? undefined,
    q: url.searchParams.get("q") ?? undefined,
    status: url.searchParams.get("status") ?? undefined,
  };
}

export function createApp(store: Store) {
  return {
    async fetch(request: Request, env: AppEnv = {}): Promise<Response> {
      const url = new URL(request.url);
      if (request.method === "OPTIONS") return empty(request, 204);
      const origin = request.headers.get("Origin");
      if (origin && !shopOrigin(origin)) return json(request, { error: "Origin is not allowed." }, 403);

      const path = url.pathname.replace(/\/+$/, "") || "/";
      // Stripe webhook first: it needs no seed data and must answer 2xx for events that are not ours,
      // even if D1 is slow.
      if (path === "/api/stripe/webhook" && request.method === "POST") {
        const secret = env.STRIPE_WEBHOOK_SECRET ?? "";
        if (!secret.startsWith("whsec_")) return json(request, { error: "Webhook secret is not configured." }, 400);
        const payload = await request.text();
        const signature = request.headers.get("stripe-signature") ?? "";
        if (!(await verifyStripeSignature(payload, signature, secret))) {
          return json(request, { error: "Bad signature" }, 400);
        }
        let event: unknown;
        try {
          event = JSON.parse(payload) as unknown;
        } catch {
          return json(request, { error: "Invalid JSON" }, 400);
        }
        const ids = isRecord(event) ? paidItemIds(event as { type?: string; data?: { object?: { payment_status?: string; metadata?: { item_ids?: string } } } }) : null;
        // The endpoint receives every Checkout Session on the WholeLottaVinyl account.
        // Anything that is not a paid Stratosfear basket (no item_ids) is acknowledged and ignored.
        if (!ids || ids.length === 0) return json(request, { received: true, fulfilled: false });
        await store.markSold(ids);
        const queued: string[] = [];
        for (const id of ids) {
          try {
            await store.ensureSeed(EXAMPLE_PRODUCTS);
            const product = await store.getProduct(id);
            if (product && product.status !== "sold") {
              await store.updateProduct(id, {
                status: "sold",
                notes: "Paid via Stripe Checkout. This worker does not call eBay.",
              });
            }
          } catch {
            // The sold table above is the record that matters. Do not fail the delivery over the product row.
          }
          queued.push(id);
        }
        return json(request, { received: true, fulfilled: true, ebayEndQueued: queued });
      }

      try {
        await store.ensureSeed(EXAMPLE_PRODUCTS);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Database unavailable";
        return json(request, { error: "Database is not ready", detail: message }, 503);
      }


      if (request.method === "GET" && path === "/api/health") {
        return json(request, {
          ok: true,
          service: "stratosfear-records",
          preview: true,
          checkout: checkoutEnabled(env),
        });
      }

      if (request.method === "GET" && path === "/api/products") {
        const products = filterProducts(await store.listProducts(), queryFrom(url));
        return json(request, { products, preview: true, exampleOnly: true }, 200, "public, max-age=60");
      }

      const productMatch = path.match(/^\/api\/products\/([a-z0-9-]+)$/i);
      if (request.method === "GET" && productMatch) {
        const product = await store.getProduct(productMatch[1]);
        if (!product) return json(request, { error: "Not found" }, 404);
        return json(request, { product }, 200, "public, max-age=60");
      }

      if (path === "/api/admin/products") {
        if (!env.ADMIN_TOKEN) return json(request, { error: "Admin API is not configured" }, 404);
        if (!authorize(request, env)) return json(request, { error: "Unauthorised" }, 401);
        if (request.method === "POST") {
          const body = await readJson(request);
          if (!body.ok) return body.response;
          const parsed = parseProduct(body.value);
          if ("error" in parsed) return json(request, { error: parsed.error }, 400);
          const result = await store.insertProduct(parsed.product);
          if (result === "conflict") return json(request, { error: "A product with that id or source id already exists" }, 409);
          return json(request, { product: parsed.product }, 201);
        }
        return json(request, { error: "Method not allowed" }, 405);
      }

      const adminMatch = path.match(/^\/api\/admin\/products\/([a-z0-9-]+)$/i);
      if (adminMatch) {
        if (!env.ADMIN_TOKEN) return json(request, { error: "Admin API is not configured" }, 404);
        if (!authorize(request, env)) return json(request, { error: "Unauthorised" }, 401);
        if (request.method === "PATCH") {
          const body = await readJson(request);
          if (!body.ok) return body.response;
          const parsed = parsePatch(body.value);
          if ("error" in parsed) return json(request, { error: parsed.error }, 400);
          const product = await store.updateProduct(adminMatch[1], parsed.patch);
          if (!product) return json(request, { error: "Not found" }, 404);
          return json(request, { product });
        }
        return json(request, { error: "Method not allowed" }, 405);
      }

      if (path === "/api/cargo" && request.method === "GET") {
        const sessionId = url.searchParams.get("sessionId") || "";
        if (!isUuid(sessionId)) return json(request, { error: "sessionId must be a UUID" }, 400);
        const ids = await store.listCargo(sessionId);
        return json(request, { sessionId, productIds: ids });
      }

      if (path === "/api/cargo" && (request.method === "POST" || request.method === "DELETE")) {
        const body = await readJson(request);
        if (!body.ok) return body.response;
        if (!isRecord(body.value)) return json(request, { error: "Expected an object" }, 400);
        const sessionId = asString(body.value.sessionId, 80) ?? "";
        const productId = asString(body.value.productId, 80) ?? "";
        if (!isUuid(sessionId)) return json(request, { error: "sessionId must be a UUID" }, 400);
        if (!/^[a-z0-9-]+$/i.test(productId)) return json(request, { error: "Invalid productId" }, 400);
        if (request.method === "DELETE") {
          await store.removeCargo(sessionId, productId);
          return json(request, { sessionId, productIds: await store.listCargo(sessionId) });
        }
        const product = await store.getProduct(productId);
        if (!product) return json(request, { error: "Not found" }, 404);
        if (product.status !== "in_stock") return json(request, { error: "That record is already sold" }, 409);
        const result = await store.addCargo(sessionId, productId);
        return json(request, {
          result,
          sessionId,
          productIds: await store.listCargo(sessionId),
        });
      }

      if (path === "/api/sold" && request.method === "GET") {
        return json(request, { ids: await store.listSold() });
      }

      if (path === "/api/checkout" && request.method === "POST") {
        const gate = checkoutAllowed(env);
        if (!gate.ok) return json(request, { error: gate.error }, gate.status);
        const body = await readJson(request);
        if (!body.ok) return body.response;
        if (!isRecord(body.value)) return json(request, { error: "Expected an object" }, 400);
        const ids = Array.isArray(body.value.ids) ? body.value.ids.filter((id): id is string => typeof id === "string") : [];
        const service = asString(body.value.service, 40) ?? "";
        const code = asString(body.value.code, 40) ?? "";
        if (!isPostageService(service)) return json(request, { error: "Choose a postage service." }, 400);
        if (!ids.length) return json(request, { error: "The basket is empty." }, 400);
        const sold = new Set(await store.listSold());
        if (ids.some((id) => sold.has(id))) return json(request, { error: "A record in the basket has already sold." }, 409);
        const catalogue = ebayActiveToProducts(ebayRows as EbayActiveRow[]);
        const items = [];
        for (const id of ids) {
          const product = catalogue.find((item) => item.id === id);
          if (!product || product.status !== "in_stock") return json(request, { error: "A record in the basket is no longer for sale." }, 409);
          items.push({
            id: product.id,
            title: `${product.artist} — ${product.title}`,
            format: product.format,
            pricePence: product.pricePence,
            listingType: "fixed" as const,
          });
        }
        const quote = quoteBasket(items, service, code);
        if (quote.payable.length !== items.length) return json(request, { error: "The basket could not be priced." }, 400);
        const params = checkoutSessionParams(items, service, code);
        const stripe = await fetch("https://api.stripe.com/v1/checkout/sessions", {
          method: "POST",
          headers: {
            authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
            "content-type": "application/x-www-form-urlencoded",
            "stripe-version": "2026-11-18.endive",
          },
          body: new URLSearchParams(params),
        });
        const payload = (await stripe.json()) as { url?: string; error?: { message?: string } };
        if (!stripe.ok || !payload.url) return json(request, { error: payload.error?.message || "Stripe did not open checkout." }, 502);
        return json(request, { url: payload.url });
      }

      return json(request, { error: "Not found" }, 404);
    },
  };
}
