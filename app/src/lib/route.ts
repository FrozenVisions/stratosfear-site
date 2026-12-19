export const CONTENT_PAGES = ["about", "contact", "feedback", "shipping", "blog", "ebay", "terms", "privacy", "returns"] as const;
export type ContentPageId = (typeof CONTENT_PAGES)[number];

export type Route =
  | { name: "home" }
  | { name: "browse"; genre: string; band: string; q: string }
  | { name: "record"; id: string }
  | { name: "swipe" }
  | { name: "cargo" }
  | { name: "page"; page: ContentPageId | "checkout-success" | "checkout-cancel" }
  | { name: "post"; slug: string };

export function parseHash(hash: string): Route {
  const raw = (hash || "#/").replace(/^#/, "");
  const [path, query = ""] = raw.split("?");
  const params = new URLSearchParams(query);
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "browse") {
    return {
      name: "browse",
      genre: params.get("genre") || "all",
      band: params.get("band") || "any",
      q: params.get("q") || "",
    };
  }
  if (parts[0] === "record" && parts[1]) return { name: "record", id: decodeURIComponent(parts[1]) };
  if (parts[0] === "sky") return { name: "home" };
  if (parts[0] === "swipe") return { name: "swipe" };
  if (parts[0] === "cargo") return { name: "cargo" };
  return { name: "swipe" };
}

export function parseLocation(pathname: string, hash: string, base = "/", search = ""): Route {
  let path = pathname || "/";
  path = path.replace(/^\/stratosfear-site(?=\/|$)/, "") || "/";
  const root = base.endsWith("/") ? base.slice(0, -1) : base;
  if (root && path.startsWith(root)) path = path.slice(root.length);
  path = path.replace(/\/index\.html$/, "").replace(/\/+$/, "");
  const parts = path.split("/").filter(Boolean);
  const query = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const q = query.get("q") || "";
  if (parts[0] === "record" && parts[1]) return { name: "record", id: decodeURIComponent(parts[1]) };
  if (parts[0] === "blog" && parts[1]) return { name: "post", slug: decodeURIComponent(parts[1]) };
  if ((parts[0] === "shop" || parts.length === 0) && q) {
    return { name: "browse", genre: query.get("genre") || "all", band: query.get("band") || "any", q };
  }
  if (parts[0] === "shop") return { name: "swipe" };
  if (parts[0] === "checkout" && (parts[1] === "success" || parts[1] === "cancel")) {
    return { name: "page", page: parts[1] === "success" ? "checkout-success" : "checkout-cancel" };
  }
  if (parts[0] && (CONTENT_PAGES as readonly string[]).includes(parts[0])) {
    return { name: "page", page: parts[0] as ContentPageId };
  }
  return parseHash(hash);
}

export function browseHash(genre: string, band: string, q: string): string {
  const params = new URLSearchParams();
  if (genre && genre !== "all") params.set("genre", genre);
  if (band && band !== "any") params.set("band", band);
  if (q) params.set("q", q);
  const qs = params.toString();
  return `/browse${qs ? `?${qs}` : ""}`;
}

type LocationListener = () => void;
const locationListeners = new Set<LocationListener>();

export function subscribeLocation(listener: LocationListener): () => void {
  locationListeners.add(listener);
  return () => locationListeners.delete(listener);
}

function emitLocation(): void {
  for (const listener of locationListeners) listener();
}

export function navigate(hash: string): void {
  const fragment = hash.startsWith("#") ? hash.slice(1) : hash;
  const url = new URL(location.href);
  const base = import.meta.env.BASE_URL || "/";
  const root = new URL(base, location.origin);
  const parts = fragment.split("?")[0]?.split("/").filter(Boolean) ?? [];
  const head = parts[0] || "";
  const homePath = root.pathname.endsWith("/") ? root.pathname : `${root.pathname}/`;
  if (fragment === "/swipe" || fragment === "/" || fragment === "/shop" || head === "shop") {
    url.pathname = homePath;
    url.hash = "";
  } else if (head === "blog" && parts[1]) {
    url.pathname = `${homePath}blog/${parts[1]}/`;
    url.hash = "";
  } else if ((CONTENT_PAGES as readonly string[]).includes(head)) {
    url.pathname = `${homePath}${head}/`;
    url.hash = "";
  } else {
    url.pathname = homePath;
    url.hash = fragment;
  }
  url.search = "";
  const next = `${url.pathname}${url.search}${url.hash}`;
  const current = `${location.pathname}${location.search}${location.hash}`;
  if (next !== current) history.pushState(null, "", url.href);
  emitLocation();
}
