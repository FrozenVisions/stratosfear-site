import { readFile } from "node:fs/promises";
import { catalogueFromUnknown, LIVE_CATALOGUE_URL, type CatalogueLoader, type CatalogueResult } from "../shared/live-catalogue.ts";

export async function localCatalogue(): Promise<CatalogueResult> {
  const raw = JSON.parse(await readFile(new URL("../data/ebay-active.json", import.meta.url), "utf8")) as unknown;
  return catalogueFromUnknown(raw, LIVE_CATALOGUE_URL);
}

export const loadLocalCatalogue: CatalogueLoader = () => localCatalogue();
