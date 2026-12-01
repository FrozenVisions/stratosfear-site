import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { parseLocation } from "../app/src/lib/route.ts";
import { renderMarkdown } from "../shared/markdown.ts";
import { PUBLISHED_POSTS } from "../shared/posts.ts";
import { articleJsonLd, breadcrumbJsonLd, organizationJsonLd, productJsonLd, sitemapXml } from "../shared/seo.ts";
import { buyLabel, type Product } from "../shared/types.ts";

const copyDir = new URL("../app/src/content/copy/", import.meta.url);

describe("content pages", () => {
  it("does not link to the Whole Lotta Vinyl website", async () => {
    const names = await readdir(copyDir);
    for (const name of names) {
      const text = await readFile(new URL(name, copyDir), "utf8");
      assert.equal(text.includes("supabase.co"), false, name);
    }
  });

  it("states the trading name, the 60-day return and the hidden draft", async () => {
    const terms = await readFile(new URL("terms.md", copyDir), "utf8");
    const shipping = await readFile(new URL("shipping.md", copyDir), "utf8");
    const post = await readFile(new URL("post-1.md", copyDir), "utf8");
    assert.match(terms, /Chris Faulkes t\/a WholelottaVinyl/);
    assert.match(terms, /Stripe takes the card payment/);
    assert.match(shipping, /60 days from delivery/);
    assert.match(shipping, /statutory 14-day right to cancel/);
    assert.match(shipping, /dispatch within one working day/i);
    assert.match(post, /E2-E4/);
    assert.match(post, /168883873972/);
    const html = renderMarkdown("[Shipping](/shipping)\n\n| Service | Price |\n| --- | --- |\n| InPost | £2.70 |");
    assert.match(html, /href="\/shipping\/"/);
    assert.match(html, /<td>InPost<\/td>/);
    const published = PUBLISHED_POSTS[0];
    assert.ok(published);
    const path = `/blog/${published.slug}/`;
    const map = sitemapXml(["/", "/about/", path, "/record/1/"]);
    assert.match(map, new RegExp(`stratosfearrecords.com${path.replaceAll("/", "\\/")}`));
    assert.match(map, /stratosfearrecords.com\/about\//);
    const article = JSON.stringify(articleJsonLd({
      headline: published.headline,
      description: published.description,
      path,
      datePublished: published.datePublished,
    }));
    assert.match(article, /"@type":"Article"/);
    assert.match(article, /Tangerine Dream/);
    const crumbs = JSON.stringify(breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: published.title, path },
    ]));
    assert.match(crumbs, /BreadcrumbList/);
    assert.match(crumbs, /stratosfearrecords.com\/blog\//);
  });

  it("routes content paths and keeps the swipe landing", () => {
    assert.equal(parseLocation("/", "").name, "swipe");
    assert.equal(parseLocation("/shop/", "").name, "swipe");
    assert.equal(parseLocation("/about/", "").name, "page");
    assert.equal(parseLocation("/", "#/sky?genre=Jazz").name, "home");
    assert.equal(parseLocation("/stratosfear-site/about/", "").name, "page");
    const record = parseLocation("/record/168883848586/", "");
    assert.deepEqual(record, { name: "record", id: "168883848586" });
    assert.equal(parseLocation("/blog/electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching/", "").name, "post");
  });

  it("describes an auction as a current bid and links the shop as an online store", () => {
    const auction = {
      id: "1",
      artist: "Tomita",
      title: "The Bermuda Triangle",
      format: "LP",
      grade: "VG/VG",
      pricePence: 1000,
      genre: "Electronic",
      photos: [],
      status: "in_stock",
      source: "ebay",
      sourceId: "1",
      catalogNumber: "ARL1-2885",
      labelName: "",
      country: "",
      year: 1979,
      blurb: "",
      notes: "",
      example: false,
      cover: { a: "#000", b: "#111", c: "#222", monogram: "01" },
      buyUrl: "https://www.ebay.co.uk/itm/1",
      listingType: "auction",
    } satisfies Product;
    const json = JSON.stringify(productJsonLd(auction));
    assert.match(json, /Current bid on eBay/);
    assert.equal(json.includes("Stripe"), false);
    assert.match(json, /"price":"10.00"/);
    assert.match(json, /MusicAlbum/);
    const org = JSON.stringify(organizationJsonLd());
    assert.match(org, /stratosfearrecords.com/);
    assert.match(org, /OnlineStore/);
    assert.match(org, /Chris Faulkes t\/a WholelottaVinyl/);
    assert.match(org, /merchantReturnDays":60/);
    assert.match(org, /tiktok.com\/@wholelottavinylstore/);
    assert.match(org, /instagram.com\/wholelottavinylstore/);
    assert.match(org, /wholelottavinyl.com/);
    assert.equal(buyLabel("auction"), "Bid on eBay");
    assert.equal(buyLabel("fixed"), "Buy on eBay");
  });
});
