import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { ebayActiveToProducts } from "../shared/ebay-stock.ts";
import { renderMarkdown } from "../shared/markdown.ts";
import { PAGE_META, PUBLIC_PAGES, absoluteUrl, organizationJsonLd, productJsonLd, sitemapXml } from "../shared/seo.ts";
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
    const cover = photo
      ? `<img class="sleeve" src="${escapeHtml(photo)}" width="320" height="320" alt="" loading="${index < 4 ? "eager" : "lazy"}"${eager}>`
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
  <p class="result-count">1–24 of ${stock.length}</p>
  <div class="orbit">${cards}</div>
</div>`;
const indexUrl = new URL("../index.html", import.meta.url);
const shell = await readFile(indexUrl, "utf8");

function withMeta(template, { title, description, canonical, jsonLd, prerender }) {
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(/name="description"\s+content="[^"]*"/, `name="description" content="${escapeHtml(description)}"`);
  const tags = `<link rel="canonical" href="${canonical}">\n    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`;
  html = html.replace("</head>", `    ${tags}\n  </head>`);
  if (prerender) html = html.replace('<div id="root">', `<article id="prerender">${prerender}</article>\n    <div id="root">`);
  return html;
}

const org = organizationJsonLd();
let home = shell;
if (!home.includes('id="boot"')) home = home.replace('<div id="root">', `${boot}\n    <div id="root">`);
home = withMeta(home, {
  title: PAGE_META.home.title,
  description: PAGE_META.home.description,
  canonical: absoluteUrl("/"),
  jsonLd: org,
  prerender: "",
});
await writeFile(indexUrl, home);

const copyDir = new URL("../app/src/content/copy/", import.meta.url);
const paths = ["/"];
for (const id of PUBLIC_PAGES) {
  const meta = PAGE_META[id];
  const file = new URL(`${id}.md`, copyDir);
  const body = existsSync(file) ? renderMarkdown(await readFile(file, "utf8")) : "";
  const pageHtml = withMeta(shell, {
    title: meta.title,
    description: meta.description,
    canonical: absoluteUrl(meta.path),
    jsonLd: org,
    prerender: body,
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
  });
  const dir = new URL(`../${folder}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), pageHtml);
  paths.push(meta.path);
}

await rm(new URL("../record", import.meta.url), { recursive: true, force: true });
for (const product of stock) {
  const summary = `<p>${escapeHtml(product.artist)}</p><h1>${escapeHtml(product.title)}</h1><p>${escapeHtml(product.grade)} · ${escapeHtml(priceLine(product))}${product.listingType === "auction" ? " · Auction" : ""}</p>${product.buyUrl ? `<p><a href="${escapeHtml(product.buyUrl)}">${buyLabel(product.listingType)}</a></p>` : ""}`;
  const pageHtml = withMeta(shell, {
    title: `${product.artist} — ${product.title} | Stratosfear Records`,
    description: `${product.artist} ${product.title}, ${product.grade}, ${priceLine(product)}. Packed in Mansfield.`,
    canonical: absoluteUrl(`/record/${product.id}/`),
    jsonLd: [org, productJsonLd(product)],
    prerender: summary,
  });
  const dir = new URL(`../record/${product.id}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), pageHtml);
  paths.push(`/record/${product.id}/`);
}

await writeFile(new URL("../sitemap.xml", import.meta.url), sitemapXml(paths));
await writeFile(
  new URL("../robots.txt", import.meta.url),
  `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`,
);
