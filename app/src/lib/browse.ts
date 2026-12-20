import { isSortId, type SortId } from "../../../shared/types.ts";

export type BrowseState = {
  genre: string;
  band: string;
  q: string;
  format: string;
  grade: string;
  sort: SortId;
  page: number;
  layout: "sky" | "list";
};

export function readBrowse(hash: string, search = ""): BrowseState {
  const params = new URLSearchParams(hash.split("?")[1] || "");
  const query = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const sort = params.get("sort");
  const page = Number(params.get("page") || "1");
  return {
    genre: params.get("genre") || query.get("genre") || "all",
    band: params.get("band") || query.get("band") || "any",
    q: params.get("q") || query.get("q") || "",
    format: params.get("format") || "any",
    grade: params.get("grade") || "any",
    sort: isSortId(sort) ? sort : "popular",
    page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
    layout: params.get("layout") === "list" ? "list" : "sky",
  };
}

export function browseParams(state: BrowseState, overrides: Partial<BrowseState> = {}): URLSearchParams {
  const next = { ...state, ...overrides };
  const params = new URLSearchParams();
  if (next.genre !== "all") params.set("genre", next.genre);
  if (next.band !== "any") params.set("band", next.band);
  if (next.format !== "any") params.set("format", next.format);
  if (next.grade !== "any") params.set("grade", next.grade);
  if (next.sort !== "popular") params.set("sort", next.sort);
  if (next.q) params.set("q", next.q);
  if (next.page > 1) params.set("page", String(next.page));
  if (next.layout === "list") params.set("layout", "list");
  return params;
}

export function browsePath(path: string, state: BrowseState, overrides: Partial<BrowseState> = {}): string {
  const qs = browseParams(state, overrides).toString();
  return `${path}${qs ? `?${qs}` : ""}`;
}
