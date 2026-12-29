import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { ebayActiveToProducts } from "../shared/ebay-stock.ts";
import { PAGE_FAQS, faqHtml, faqJsonLd } from "../shared/faq.ts";
import { llmsTxt, robotsTxt, rssXml } from "../shared/feeds.ts";
import { cardPhoto, ebaySrcSet } from "../shared/images.ts";
import { INDEXNOW_KEY } from "../shared/indexnow.ts";
import { renderMarkdown } from "../shared/markdown.ts";
import { PUBLISHED_POSTS } from "../shared/posts.ts";
import { PAGE_META, PUBLIC_PAGES, absoluteUrl, articleJsonLd, breadcrumbJsonLd, organizationJsonLd, productJsonLd, sitemapXml } from "../shared/seo.ts";
import { buyLabel, priceLine } from "../shared/types.ts";

const dist = new URL("../app/dist/", import.meta.url);

if (!existsSync(new URL("index.html", dist))) {
  throw new Error("app/dist/index.html is missing. Run the Vite build first.");
}

await rm(new URL("../assets", import.meta.url), { recursive: true, force: true });
await cp(new URL("index.html", dist), new URL("../index.html", import.meta.url));
await cp(new URL("assets", dist), new URL("../assets", import.meta.url), { recursive: true });
for (const name of ["img", "sleeves"]) {
  if (!existsSync(new URL(name, dist))) continue;
  await rm(new URL(`../${name}`, import.meta.url), { recursive: true, force: true });
  await mkdir(new URL(`../${name}`, import.meta.url), { recursive: true });
  await cp(new URL(name, dist), new URL(`../${name}`, import.meta.url), { recursive: true });
}
await writeFile(new URL("../.nojekyll", import.meta.url), "");
await writeFile(new URL("../CNAME", import.meta.url), "stratosfearrecords.com\n");
await rm(new URL("../stock.json", import.meta.url), { force: true });
const ebayFile = new URL("../data/ebay-active.json", import.meta.url);
if (!existsSync(ebayFile)) throw new Error("data/ebay-active.json is missing.");
await cp(ebayFile, new URL("../ebay-active.json", import.meta.url));

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

const stock = ebayActiveToProducts(JSON.parse(await readFile(ebayFile, "utf8")));
const first = stock.slice(0, 24);
const cards = first
  .map((product, index) => {
    const photo = product.photos?.[0] || "";
    const eager = index === 0 ? ' fetchpriority="high"' : "";
    const src = photo ? cardPhoto(photo) : "";
    const srcSet = photo ? ebaySrcSet(photo) : "";
    const alt = `${product.artist} — ${product.title}`;
    const cover = photo
      ? `<img class="sleeve" src="${escapeHtml(src)}"${srcSet ? ` srcset="${escapeHtml(srcSet)}" sizes="(max-width: 700px) 46vw, 220px"` : ""} width="320" height="320" alt="${escapeHtml(alt)}" loading="${index < 4 ? "eager" : "lazy"}"${eager}>`
      : `<span class="sleeve sleeve-missing">Photo on eBay</span>`;
    return `<article class="planet">
      ${cover}
      <p class="artist">${escapeHtml(product.artist)}</p>
      <p class="title">${escapeHtml(product.title)}</p>
      <p class="price">${escapeHtml(priceLine(product))}</p>
    </article>`;
  })
  .join("");
const boot = `<div id="boot">
  <header class="boot-head">
    <img class="logo-mark" src="/img/logo-128.webp" width="72" height="72" alt="Stratosfear Records">
  </header>
  <h1 class="sr-only">Stratosfear Records</h1>
  <p class="result-count">1–24 of ${stock.length}</p>
  <div class="orbit">${cards}</div>
</div>`;
const indexUrl = new URL("../index.html", import.meta.url);
const shell = await readFile(indexUrl, "utf8");

function withMeta(template, { title, description, canonical, jsonLd, prerender, image, type, robots }) {
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(/name="description"\s+content="[^"]*"/, `name="description" content="${escapeHtml(description)}"`);
  html = html.replace(/property="og:title"\s+content="[^"]*"/, `property="og:title" content="${escapeHtml(title)}"`);
  html = html.replace(/property="og:description"\s+content="[^"]*"/, `property="og:description" content="${escapeHtml(description)}"`);
  html = html.replace(/property="og:url"\s+content="[^"]*"/, `property="og:url" content="${canonical}"`);
  html = html.replace(/property="og:type"\s+content="[^"]*"/, `property="og:type" content="${type || "website"}"`);
  if (image) html = html.replace(/property="og:image"\s+content="[^"]*"/, `property="og:image" content="${escapeHtml(image)}"`);
  html = html.replace(/name="twitter:title"\s+content="[^"]*"/, `name="twitter:title" content="${escapeHtml(title)}"`);
  html = html.replace(/name="twitter:description"\s+content="[^"]*"/, `name="twitter:description" content="${escapeHtml(description)}"`);
  if (image) html = html.replace(/name="twitter:image"\s+content="[^"]*"/, `name="twitter:image" content="${escapeHtml(image)}"`);
  if (robots) {
    if (html.includes('name="robots"')) html = html.replace(/name="robots"\s+content="[^"]*"/, `name="robots" content="${escapeHtml(robots)}"`);
    else html = html.replace("</head>", `    <meta name="robots" content="${escapeHtml(robots)}" />\n  </head>`);
  }
  const tags = `<link rel="canonical" href="${canonical}">\n    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`;
  html = html.replace("</head>", `    ${tags}\n  </head>`);
  if (prerender) html = html.replace('<div id="root">', `<article id="prerender">${prerender}</article>\n    <div id="root">`);
  return html;
}

function pageGraph(crumbs, faqKey) {
  const graph = [organizationJsonLd()];
  if (crumbs?.length) graph.push(breadcrumbJsonLd(crumbs));
  const faq = faqKey ? PAGE_FAQS[faqKey] : undefined;
  if (faq?.length) graph.push(faqJsonLd(faq));
  return graph;
}

const shareImage = absoluteUrl("/img/og.jpg");

const org = organizationJsonLd();
let home = shell;
if (!home.includes('id="boot"')) home = home.replace('<div id="root">', `${boot}\n    <div id="root">`);
const homeFaq = PAGE_FAQS.home ?? [];
home = withMeta(home, {
  title: PAGE_META.home.title,
  description: PAGE_META.home.description,
  canonical: absoluteUrl("/"),
  jsonLd: pageGraph(null, "home"),
  prerender: `<h1>Stratosfear Records</h1>
<p class="answer-first">Stratosfear Records is an independent online vinyl shop in Mansfield, UK, selling used LPs and singles for buying and collecting, from £9.95.</p>
${faqHtml(homeFaq)}`,
  image: shareImage,
});
await writeFile(indexUrl, home);

const copyDir = new URL("../app/src/content/copy/", import.meta.url);
await rm(new URL("../featured", import.meta.url), { recursive: true, force: true });
const paths = ["/"];
for (const id of PUBLIC_PAGES) {
  const meta = PAGE_META[id];
  const file = new URL(`${id}.md`, copyDir);
  const body = existsSync(file) ? renderMarkdown(await readFile(file, "utf8")) : "";
  const crumbs = [
    { name: "Home", path: "/" },
    { name: meta.title.split("|")[0].trim(), path: meta.path },
  ];
  const pageHtml = withMeta(shell, {
    title: meta.title,
    description: meta.description,
    canonical: absoluteUrl(meta.path),
    jsonLd: pageGraph(crumbs, id),
    prerender: body,
    image: shareImage,
  });
  const dir = new URL(`../${id}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), pageHtml);
  paths.push(meta.path);
}

for (const [id, folder] of [
  ["checkout-success", "checkout/success"],
  ["checkout-cancel", "checkout/cancel"],
]) {
  const meta = PAGE_META[id];
  const file = new URL(`${id}.md`, copyDir);
  const body = existsSync(file) ? renderMarkdown(await readFile(file, "utf8")) : "";
  const pageHtml = withMeta(shell, {
    title: meta.title,
    description: meta.description,
    canonical: absoluteUrl(meta.path),
    jsonLd: org,
    prerender: body,
    image: shareImage,
    robots: "noindex,follow",
  });
  const dir = new URL(`../${folder}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), pageHtml);
}

const lastmodByPath = {};
for (const post of PUBLISHED_POSTS) {
  lastmodByPath[`/blog/${post.slug}/`] = post.datePublished;
}

for (const post of PUBLISHED_POSTS) {
  const file = new URL(post.file, copyDir);
  const markdown = await readFile(file, "utf8");
  const body = renderMarkdown(markdown);
  const path = `/blog/${post.slug}/`;
  const faq = PAGE_FAQS[post.slug] ?? [];
  const pageHtml = withMeta(shell, {
    title: `${post.title} | Stratosfear Records`,
    description: post.description,
    canonical: absoluteUrl(path),
    type: "article",
    image: shareImage,
    jsonLd: [
      org,
      articleJsonLd({
        headline: post.headline,
        description: post.description,
        path,
        datePublished: post.datePublished,
      }),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog/" },
        { name: post.title, path },
      ]),
      ...(faq.length ? [faqJsonLd(faq)] : []),
    ],
    prerender: body,
  });
  const dir = new URL(`../blog/${post.slug}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), pageHtml);
  paths.push(path);
}

await rm(new URL("../record", import.meta.url), { recursive: true, force: true });
for (const product of stock) {
  const summary = `<h1>${escapeHtml(product.artist)} — ${escapeHtml(product.title)}</h1><p>${escapeHtml(product.grade)} · ${escapeHtml(priceLine(product))}${product.listingType === "auction" ? " · Auction" : ""}</p>${product.buyUrl ? `<p><a href="${escapeHtml(product.buyUrl)}">${buyLabel(product.listingType)}</a></p>` : ""}`;
  const photo = product.photos.find((item) => item.startsWith("https://i.ebayimg.com/"));
  const description = `${product.artist} — ${product.title}. ${product.format || "Vinyl"}, grade ${product.grade}, ${priceLine(product)}. Used vinyl packed in Mansfield.`;
  const pageHtml = withMeta(shell, {
    title: `${product.artist} — ${product.title} | Stratosfear Records`,
    description,
    canonical: absoluteUrl(`/record/${product.id}/`),
    jsonLd: [
      org,
      productJsonLd(product),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop/" },
        { name: `${product.artist} — ${product.title}`, path: `/record/${product.id}/` },
      ]),
    ],
    prerender: summary,
    image: photo || shareImage,
  });
  const dir = new URL(`../record/${product.id}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), pageHtml);
  paths.push(`/record/${product.id}/`);
}

await writeFile(new URL("../sitemap.xml", import.meta.url), sitemapXml(paths, lastmodByPath));
await writeFile(new URL("../robots.txt", import.meta.url), robotsTxt());
await writeFile(new URL("../llms.txt", import.meta.url), llmsTxt());
await writeFile(new URL("../rss.xml", import.meta.url), rssXml());
await writeFile(new URL(`../${INDEXNOW_KEY}.txt`, import.meta.url), `${INDEXNOW_KEY}\n`);
