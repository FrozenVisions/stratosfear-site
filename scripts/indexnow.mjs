#!/usr/bin/env node
/**
 * Ping IndexNow for new, updated, or removed URLs.
 *
 *   npm run indexnow
 *   npm run indexnow -- https://stratosfearrecords.com/blog/soul-vinyl-records-uk/
 *   npm run indexnow -- --removed https://stratosfearrecords.com/record/123/
 */
import { readFile } from "node:fs/promises";

const INDEXNOW_KEY = "a7c4e91b2f6d48a0b3e5c7d91f2a8b64";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const origin = "https://stratosfearrecords.com";

function usage() {
  console.error("Usage: npm run indexnow -- [--removed] [url ...]");
  process.exit(1);
}

const args = process.argv.slice(2);
if (args.includes("-h") || args.includes("--help")) usage();
const removed = args.includes("--removed");
const listed = args.filter((arg) => arg !== "--removed");

async function sitemapUrls() {
  const xml = await readFile(new URL("../sitemap.xml", import.meta.url), "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).filter(Boolean);
}

const urls = listed.length ? listed : await sitemapUrls();
if (!urls.length) {
  console.error("No URLs to submit.");
  process.exit(1);
}

const payload = {
  host: "stratosfearrecords.com",
  key: INDEXNOW_KEY,
  keyLocation: `${origin}/${INDEXNOW_KEY}.txt`,
  urlList: urls,
};
const response = await fetch(INDEXNOW_ENDPOINT, {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

const body = await response.text();
console.log(
  JSON.stringify(
    {
      ok: response.ok,
      status: response.status,
      removed,
      key: INDEXNOW_KEY,
      submitted: urls.length,
      body: body || null,
    },
    null,
    2,
  ),
);
if (!response.ok) process.exit(1);
