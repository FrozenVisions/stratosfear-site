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
    const electronic = PUBLISHED_POSTS.find(
      (item) => item.slug === "electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching",
    );
    assert.ok(electronic);
    const path = `/blog/${electronic.slug}/`;
    const map = sitemapXml(["/", "/about/", path, "/record/1/"]);
    assert.match(map, new RegExp(`stratosfearrecords.com${path.replaceAll("/", "\\/")}`));
    assert.match(map, /stratosfearrecords.com\/about\//);
    const article = JSON.stringify(articleJsonLd({
      headline: electronic.headline,
      description: electronic.description,
      path,
      datePublished: electronic.datePublished,
    }));
    assert.match(article, /"@type":"Article"/);
    assert.match(article, /Tangerine Dream/);
    const crumbs = JSON.stringify(breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: electronic.title, path },
    ]));
    assert.match(crumbs, /BreadcrumbList/);
    assert.match(crumbs, /stratosfearrecords.com\/blog\//);

    const grading = PUBLISHED_POSTS.find((item) => item.slug === "used-vinyl-grading-guide-uk");
    assert.ok(grading);
    assert.equal(PUBLISHED_POSTS[0]?.slug, "used-vinyl-grading-guide-uk");
    assert.equal(grading.file, "post-6.md");
    assert.equal(grading.datePublished, "2026-12-24");
    assert.match(grading.title, /used vinyl grading guide UK/);
    assert.match(grading.headline, /used vinyl grading guide UK/);
    assert.match(grading.description, /used vinyl grading guide UK/);
    assert.ok(`${grading.title} | Stratosfear Records`.length <= 60);
    assert.ok(grading.description.length <= 155);
    const gradingCopy = await readFile(new URL("post-6.md", copyDir), "utf8");
    assert.match(gradingCopy, new RegExp(`^# ${grading.headline}`));
    assert.match(gradingCopy, /^## .*used vinyl grading guide UK/m);
    assert.match(gradingCopy, /22 December 2026/);
    for (const id of [
      "168884666240",
      "168884694519",
      "168883838525",
      "168872854711",
      "168872854677",
      "168874065472",
      "168884699973",
      "168874061439",
      "168878074256",
      "168871662866",
      "168876659426",
      "168872854674",
      "168872854727",
      "168872854733",
    ]) {
      assert.match(gradingCopy, new RegExp(`/record/${id}/`));
    }
    assert.equal(gradingCopy.toLowerCase().includes("wholelottavinyl"), false);
    assert.equal(/buyback|trade-in|valuation|sell your/i.test(gradingCopy), false);
    assert.equal(gradingCopy.includes("£"), false);
    assert.equal(/first pressing/i.test(gradingCopy), true);
    const gradingPath = `/blog/${grading.slug}/`;
    const gradingMap = sitemapXml(["/", gradingPath], { [gradingPath]: grading.datePublished });
    assert.match(gradingMap, /stratosfearrecords\.com\/blog\/used-vinyl-grading-guide-uk\/<\/loc><lastmod>2026-12-24<\/lastmod>/);
    const gradingArticle = JSON.stringify(articleJsonLd({
      headline: grading.headline,
      description: grading.description,
      path: gradingPath,
      datePublished: grading.datePublished,
    }));
    assert.match(gradingArticle, /"@type":"Article"/);
    assert.match(gradingArticle, /used vinyl grading guide UK/);
    assert.match(gradingArticle, /2026-12-24/);
    const gradingCrumbs = JSON.stringify(breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: grading.title, path: gradingPath },
    ]));
    assert.match(gradingCrumbs, /BreadcrumbList/);
    assert.match(gradingCrumbs, /used-vinyl-grading-guide-uk/);

    const rock = PUBLISHED_POSTS.find((item) => item.slug === "rock-vinyl-records-uk");
    assert.ok(rock);
    assert.equal(PUBLISHED_POSTS[1]?.slug, "rock-vinyl-records-uk");
    assert.equal(rock.file, "post-5.md");
    assert.equal(rock.datePublished, "2026-12-22");
    assert.match(rock.title, /rock vinyl records UK/);
    assert.match(rock.headline, /rock vinyl records UK/);
    assert.match(rock.description, /rock vinyl records UK/);
    assert.ok(`${rock.title} | Stratosfear Records`.length <= 60);
    assert.ok(rock.description.length <= 155);
    const rockCopy = await readFile(new URL("post-5.md", copyDir), "utf8");
    assert.match(rockCopy, new RegExp(`^# ${rock.headline}`));
    assert.match(rockCopy, /^## .*rock vinyl records UK/m);
    assert.match(rockCopy, /21 December 2026/);
    for (const id of [
      "168871672227",
      "168897777929",
      "168889008144",
      "168894223525",
      "168871662866",
      "168884388866",
      "168872854727",
      "168884666240",
      "168878156296",
      "168872854726",
      "168872854725",
      "168871672223",
      "168878081529",
      "168872854733",
      "168872854730",
      "168890810187",
      "168897776500",
    ]) {
      assert.match(rockCopy, new RegExp(`/record/${id}/`));
    }
    assert.equal(rockCopy.includes("168887091710"), false);
    assert.equal(rockCopy.includes("168887092997"), false);
    assert.equal(rockCopy.toLowerCase().includes("wholelottavinyl"), false);
    assert.equal(/buyback|trade-in|valuation|sell your/i.test(rockCopy), false);
    assert.equal(rockCopy.includes("£"), false);
    assert.equal(/first pressing/i.test(rockCopy), true);
    const rockPath = `/blog/${rock.slug}/`;
    const rockMap = sitemapXml(["/", rockPath], { [rockPath]: rock.datePublished });
    assert.match(rockMap, /stratosfearrecords\.com\/blog\/rock-vinyl-records-uk\/<\/loc><lastmod>2026-12-22<\/lastmod>/);
    const rockArticle = JSON.stringify(articleJsonLd({
      headline: rock.headline,
      description: rock.description,
      path: rockPath,
      datePublished: rock.datePublished,
    }));
    assert.match(rockArticle, /"@type":"Article"/);
    assert.match(rockArticle, /rock vinyl records UK/);
    assert.match(rockArticle, /2026-12-22/);
    const rockCrumbs = JSON.stringify(breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: rock.title, path: rockPath },
    ]));
    assert.match(rockCrumbs, /BreadcrumbList/);
    assert.match(rockCrumbs, /rock-vinyl-records-uk/);

    const folk = PUBLISHED_POSTS.find((item) => item.slug === "folk-vinyl-records-uk");
    assert.ok(folk);
    assert.equal(PUBLISHED_POSTS[2]?.slug, "folk-vinyl-records-uk");
    assert.equal(folk.file, "post-4.md");
    assert.equal(folk.datePublished, "2026-12-20");
    assert.match(folk.title, /folk vinyl records UK/);
    assert.match(folk.headline, /folk vinyl records UK/);
    assert.match(folk.description, /folk vinyl records UK/);
    assert.ok(`${folk.title} | Stratosfear Records`.length <= 60);
    assert.ok(folk.description.length <= 155);
    const folkCopy = await readFile(new URL("post-4.md", copyDir), "utf8");
    assert.match(folkCopy, new RegExp(`^# ${folk.headline}`));
    assert.match(folkCopy, /^## .*folk vinyl records UK/m);
    assert.match(folkCopy, /19 December 2026/);
    for (const id of [
      "168888999081",
      "168872854694",
      "168876684949",
      "168897777927",
      "168872854677",
      "168897777937",
      "168872854712",
    ]) {
      assert.match(folkCopy, new RegExp(`/record/${id}/`));
    }
    assert.equal(folkCopy.toLowerCase().includes("wholelottavinyl"), false);
    assert.equal(/buyback|trade-in|valuation|sell your/i.test(folkCopy), false);
    assert.equal(folkCopy.includes("£"), false);
    assert.equal(/first pressing/i.test(folkCopy), true);
    const folkPath = `/blog/${folk.slug}/`;
    const folkMap = sitemapXml(["/", folkPath], { [folkPath]: folk.datePublished });
    assert.match(folkMap, /stratosfearrecords\.com\/blog\/folk-vinyl-records-uk\/<\/loc><lastmod>2026-12-20<\/lastmod>/);
    const folkArticle = JSON.stringify(articleJsonLd({
      headline: folk.headline,
      description: folk.description,
      path: folkPath,
      datePublished: folk.datePublished,
    }));
    assert.match(folkArticle, /"@type":"Article"/);
    assert.match(folkArticle, /folk vinyl records UK/);
    assert.match(folkArticle, /2026-12-20/);
    const folkCrumbs = JSON.stringify(breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: folk.title, path: folkPath },
    ]));
    assert.match(folkCrumbs, /BreadcrumbList/);
    assert.match(folkCrumbs, /folk-vinyl-records-uk/);

    const jazz = PUBLISHED_POSTS.find((item) => item.slug === "jazz-vinyl-records-uk");
    assert.ok(jazz);
    assert.equal(PUBLISHED_POSTS[3]?.slug, "jazz-vinyl-records-uk");
    assert.equal(jazz.file, "post-3.md");
    assert.equal(jazz.datePublished, "2026-12-18");
    assert.match(jazz.title, /jazz vinyl records UK/);
    assert.match(jazz.headline, /jazz vinyl records UK/);
    assert.match(jazz.description, /jazz vinyl records UK/);
    const jazzCopy = await readFile(new URL("post-3.md", copyDir), "utf8");
    assert.match(jazzCopy, new RegExp(`^# ${jazz.headline}`));
    assert.match(jazzCopy, /^## .*jazz vinyl records UK/m);
    for (const id of [
      "168876659426",
      "168883870754",
      "168880295737",
      "168876695628",
      "168897776482",
      "168743534285",
      "168871672242",
      "168855539148",
      "168824176355",
      "168741845127",
      "168897776545",
    ]) {
      assert.match(jazzCopy, new RegExp(`/record/${id}/`));
    }
    assert.equal(jazzCopy.toLowerCase().includes("wholelottavinyl"), false);
    assert.equal(/buyback/i.test(jazzCopy), false);
    assert.equal(jazzCopy.includes("£"), false);
    const jazzWords = jazzCopy.split(/\s+/).filter(Boolean).length;
    assert.ok(jazzWords >= 1100 && jazzWords <= 1350, `jazz post is ${jazzWords} words`);
    const jazzPath = `/blog/${jazz.slug}/`;
    const jazzMap = sitemapXml(["/", jazzPath], { [jazzPath]: jazz.datePublished });
    assert.match(jazzMap, /stratosfearrecords\.com\/blog\/jazz-vinyl-records-uk\/<\/loc><lastmod>2026-12-18<\/lastmod>/);
    const jazzArticle = JSON.stringify(articleJsonLd({
      headline: jazz.headline,
      description: jazz.description,
      path: jazzPath,
      datePublished: jazz.datePublished,
    }));
    assert.match(jazzArticle, /"@type":"Article"/);
    assert.match(jazzArticle, /jazz vinyl records UK/);
    assert.match(jazzArticle, /2026-12-18/);
    const jazzCrumbs = JSON.stringify(breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: jazz.title, path: jazzPath },
    ]));
    assert.match(jazzCrumbs, /BreadcrumbList/);
    assert.match(jazzCrumbs, /jazz-vinyl-records-uk/);

    const soul = PUBLISHED_POSTS.find((item) => item.slug === "soul-vinyl-records-uk");
    assert.ok(soul);
    assert.equal(PUBLISHED_POSTS[4]?.slug, "soul-vinyl-records-uk");
    assert.equal(soul.file, "post-2.md");
    assert.equal(soul.datePublished, "2026-12-16");
    const soulCopy = await readFile(new URL("post-2.md", copyDir), "utf8");
    assert.match(soulCopy, new RegExp(`^# ${soul.headline}`));
    const soulPath = `/blog/${soul.slug}/`;
    const soulMap = sitemapXml(["/", "/about/", soulPath, "/record/1/"]);
    assert.match(soulMap, /stratosfearrecords\.com\/blog\/soul-vinyl-records-uk\//);
    const soulArticle = JSON.stringify(articleJsonLd({
      headline: soul.headline,
      description: soul.description,
      path: soulPath,
      datePublished: soul.datePublished,
    }));
    assert.match(soulArticle, /"@type":"Article"/);
    assert.match(soulArticle, /Curtis Mayfield/);
    assert.match(soulArticle, /Soul vinyl records UK/);
    const soulCrumbs = JSON.stringify(breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: soul.title, path: soulPath },
    ]));
    assert.match(soulCrumbs, /BreadcrumbList/);
    assert.match(soulCrumbs, /soul-vinyl-records-uk/);
    const blog = await readFile(new URL("blog.md", copyDir), "utf8");
    const gradingLink = blog.indexOf("/blog/used-vinyl-grading-guide-uk");
    const rockLink = blog.indexOf("/blog/rock-vinyl-records-uk");
    const folkLink = blog.indexOf("/blog/folk-vinyl-records-uk");
    const jazzLink = blog.indexOf("/blog/jazz-vinyl-records-uk");
    const soulLink = blog.indexOf("/blog/soul-vinyl-records-uk");
    const electronicLink = blog.indexOf("/blog/electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching");
    assert.ok(gradingLink >= 0 && rockLink > gradingLink && folkLink > rockLink && jazzLink > folkLink && soulLink > jazzLink && electronicLink > soulLink);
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
    const soulRoute = parseLocation("/blog/soul-vinyl-records-uk/", "");
    assert.equal(soulRoute.name, "post");
    assert.equal(soulRoute.name === "post" ? soulRoute.slug : "", "soul-vinyl-records-uk");
    const jazzRoute = parseLocation("/blog/jazz-vinyl-records-uk/", "");
    assert.equal(jazzRoute.name, "post");
    assert.equal(jazzRoute.name === "post" ? jazzRoute.slug : "", "jazz-vinyl-records-uk");
    const folkRoute = parseLocation("/blog/folk-vinyl-records-uk/", "");
    assert.equal(folkRoute.name, "post");
    assert.equal(folkRoute.name === "post" ? folkRoute.slug : "", "folk-vinyl-records-uk");
    const rockRoute = parseLocation("/blog/rock-vinyl-records-uk/", "");
    assert.equal(rockRoute.name, "post");
    assert.equal(rockRoute.name === "post" ? rockRoute.slug : "", "rock-vinyl-records-uk");
    const gradingRoute = parseLocation("/blog/used-vinyl-grading-guide-uk/", "");
    assert.equal(gradingRoute.name, "post");
    assert.equal(gradingRoute.name === "post" ? gradingRoute.slug : "", "used-vinyl-grading-guide-uk");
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
    assert.match(org, /MusicStore/);
    assert.match(org, /Chris Faulkes t\/a WholelottaVinyl/);
    assert.match(org, /merchantReturnDays":60/);
    assert.match(org, /tiktok.com\/@wholelottavinylstore/);
    assert.match(org, /instagram.com\/wholelottavinylstore/);
    assert.match(org, /wholelottavinyl.com/);
    assert.equal(buyLabel("auction"), "Bid on eBay");
    assert.equal(buyLabel("fixed"), "Buy on eBay");
  });
});
