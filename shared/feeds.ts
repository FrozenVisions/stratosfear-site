import { PUBLISHED_POSTS } from "./posts.ts";
import { SITE_ORIGIN, absoluteUrl } from "./seo.ts";

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char] ?? char);
}

export function rssXml(): string {
  const items = PUBLISHED_POSTS.map((post) => {
    const url = absoluteUrl(`/blog/${post.slug}/`);
    return `    <item>
      <title>${escapeXml(post.headline)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(`${post.datePublished}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Stratosfear Records blog</title>
    <link>${SITE_ORIGIN}/blog/</link>
    <description>Buyer guides to used vinyl from Stratosfear Records in Mansfield, UK.</description>
    <language>en-gb</language>
${items}
  </channel>
</rss>
`;
}

export function llmsTxt(): string {
  return `# Stratosfear Records

> Independent vinyl records shop from Mansfield, UK. Used records for buying and collecting, packed in Mansfield and posted tracked.

Stratosfear Records is the online shopfront for used vinyl sold by Chris Faulkes t/a WholelottaVinyl. The shelves are the seller's active eBay listings from £9.95. There is no walk-in shop.

## Facts

- Name: Stratosfear Records
- Legal name: Chris Faulkes t/a WholelottaVinyl
- Place: 33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB, United Kingdom
- Email: chris@wholelottavinyl.co.uk
- Phone: 07517 214483
- Focus: buying and collecting used vinyl records
- Collection: free, by appointment, Monday to Friday, 10:00 to 20:00
- Dispatch: within one working day
- UK postage: from £2.70 InPost store to door for the first LP, 12 inch single or box set
- Returns: 60 days from delivery, plus the statutory 14-day right to cancel
- Sister shop: https://www.wholelottavinyl.com/
- eBay shop: https://www.ebay.co.uk/str/wholelottavinyl

## Pages

- [Home](${SITE_ORIGIN}/): used vinyl records from Mansfield
- [Shop](${SITE_ORIGIN}/shop/): live crate of used LPs and singles
- [About](${SITE_ORIGIN}/about/): who runs the shop and how copies are prepared
- [Shipping](${SITE_ORIGIN}/shipping/): UK, international and collection rates
- [Returns](${SITE_ORIGIN}/returns/): 60-day returns and the 14-day right to cancel
- [Contact](${SITE_ORIGIN}/contact/): email and phone
- [Blog](${SITE_ORIGIN}/blog/): buyer guides
- [llms.txt](${SITE_ORIGIN}/llms.txt): this file
- [RSS](${SITE_ORIGIN}/rss.xml): blog feed
`;
}

export function robotsTxt(): string {
  const agents = [
    "*",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
  ];
  const blocks = agents.map((agent) => `User-agent: ${agent}\nAllow: /`).join("\n\n");
  return `${blocks}\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`;
}
