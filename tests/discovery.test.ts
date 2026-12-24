import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PAGE_FAQS, faqHtml, faqJsonLd } from "../shared/faq.ts";
import { llmsTxt, robotsTxt, rssXml } from "../shared/feeds.ts";
import { cardPhoto, ebaySrcSet } from "../shared/images.ts";
import { INDEXNOW_KEY, indexNowPayload } from "../shared/indexnow.ts";
import { parseLocation } from "../app/src/lib/route.ts";
import { organizationJsonLd } from "../shared/seo.ts";

describe("discovery files and helpers", () => {
  it("allows the named AI crawlers and points at the sitemap", () => {
    const robots = robotsTxt();
    for (const agent of ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"]) {
      assert.match(robots, new RegExp(`User-agent: ${agent}\\nAllow: /`));
    }
    assert.match(robots, /Sitemap: https:\/\/stratosfearrecords.com\/sitemap.xml/);
  });

  it("publishes llms.txt facts from the live shop, without buyback copy", () => {
    const text = llmsTxt();
    assert.match(text, /Stratosfear Records/);
    assert.match(text, /Mansfield, UK/);
    assert.match(text, /buying and collecting used vinyl/);
    assert.equal(/buyback|we buy your records|sell your vinyl/i.test(text), false);
  });

  it("lists published blog posts in RSS", () => {
    const rss = rssXml();
    assert.match(rss, /<rss version="2.0">/);
    assert.match(rss, /used-vinyl-grading-guide-uk/);
    assert.match(rss, /rock-vinyl-records-uk/);
    assert.match(rss, /folk-vinyl-records-uk/);
    assert.match(rss, /jazz-vinyl-records-uk/);
    assert.match(rss, /soul-vinyl-records-uk/);
    assert.match(rss, /electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching/);
  });

  it("keeps FAQ JSON-LD aligned with the visible questions", () => {
    const items = PAGE_FAQS.shipping ?? [];
    assert.ok(items.length >= 2);
    const html = faqHtml(PAGE_FAQS.home ?? []);
    const json = JSON.stringify(faqJsonLd(items));
    assert.match(html, /What is Stratosfear Records/);
    assert.match(json, /"@type":"FAQPage"/);
    assert.match(json, /How much is UK vinyl postage/);
  });

  it("uses a real shop search URL and MusicStore markup", () => {
    const org = JSON.stringify(organizationJsonLd());
    assert.match(org, /MusicStore/);
    assert.match(org, /shop\/\?q=\{search_term_string\}/);
    const route = parseLocation("/shop/", "", "/", "?q=kraftwerk");
    assert.equal(route.name, "browse");
    assert.equal(route.name === "browse" ? route.q : "", "kraftwerk");
  });

  it("rewrites eBay photos to card-sized URLs", () => {
    const url = "https://i.ebayimg.com/images/g/abc/s-l1600.jpg";
    assert.equal(cardPhoto(url), "https://i.ebayimg.com/images/g/abc/s-l500.jpg");
    assert.match(ebaySrcSet(url) ?? "", /s-l500\.jpg 500w/);
  });

  it("builds an IndexNow payload with the public key file", () => {
    assert.match(INDEXNOW_KEY, /^[a-f0-9]{8,128}$/);
    const payload = indexNowPayload(["https://stratosfearrecords.com/"]);
    assert.equal(payload.key, INDEXNOW_KEY);
    assert.equal(payload.keyLocation, `https://stratosfearrecords.com/${INDEXNOW_KEY}.txt`);
  });
});
