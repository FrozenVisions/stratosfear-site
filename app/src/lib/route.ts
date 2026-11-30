export type Route =
  | { name: "home" }
  | { name: "browse"; genre: string; band: string; q: string }
  | { name: "record"; id: string }
  | { name: "swipe" }
  | { name: "cargo" };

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
  if (parts[0] === "swipe") return { name: "swipe" };
  if (parts[0] === "cargo") return { name: "cargo" };
  return { name: "home" };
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
  if (url.hash !== `#${fragment}`) {
    url.hash = fragment;
    history.pushState(null, "", url.href);
  }
  emitLocation();
}
