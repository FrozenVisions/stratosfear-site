import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { formatPrice } from "../shared/types.ts";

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
const stockFile = new URL("stock.json", dist);
if (existsSync(stockFile)) await cp(stockFile, new URL("../stock.json", import.meta.url));

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

const stock = JSON.parse(await readFile(new URL("../app/public/stock.json", import.meta.url), "utf8"));
const first = stock.slice(0, 24);
const cards = first
  .map((product, index) => {
    const photo = product.photos?.[0] || "";
    const eager = index === 0 ? ' fetchpriority="high"' : "";
    return `<article class="planet">
      <img class="sleeve" src="${escapeHtml(photo)}" width="320" height="320" alt="" loading="${index < 4 ? "eager" : "lazy"}"${eager}>
      <p class="artist">${escapeHtml(product.artist)}</p>
      <p class="title">${escapeHtml(product.title)}</p>
      <p class="price">${formatPrice(product.pricePence)}</p>
    </article>`;
  })
  .join("");
const boot = `<div id="boot">
  <header class="boot-head">
    <img class="logo-mark" src="/stratosfear-site/img/logo-128.webp" width="72" height="72" alt="Stratosfear Records">
  </header>
  <p class="result-count">1–24 of ${stock.length}</p>
  <div class="orbit">${cards}</div>
</div>`;
const indexUrl = new URL("../index.html", import.meta.url);
let html = await readFile(indexUrl, "utf8");
if (!html.includes('id="boot"')) html = html.replace('<div id="root">', `${boot}\n    <div id="root">`);
await writeFile(indexUrl, html);
