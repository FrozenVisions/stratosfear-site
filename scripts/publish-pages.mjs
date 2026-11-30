import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { EXAMPLE_PRODUCTS } from "../shared/catalog.ts";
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

function sleeveIndex(id) {
  let n = 0;
  for (let i = 0; i < id.length; i += 1) n = (n + id.charCodeAt(i) * (i + 1)) % 8;
  return n;
}

const first = [...EXAMPLE_PRODUCTS].sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.id.localeCompare(a.id)).slice(0, 12);
const cards = first
  .map((product, index) => {
    const n = sleeveIndex(product.id);
    const eager = index === 0 ? ' fetchpriority="high"' : "";
    return `<article class="planet">
      <img class="sleeve" src="/stratosfear-site/sleeves/s${n}-320.webp" srcset="/stratosfear-site/sleeves/s${n}-320.webp 320w, /stratosfear-site/sleeves/s${n}-640.webp 640w" sizes="(max-width: 700px) 46vw, 200px" width="320" height="320" alt="" loading="${index < 4 ? "eager" : "lazy"}"${eager}>
      <p class="artist">${product.artist}</p>
      <p class="title">${product.title}</p>
      <p class="price">${formatPrice(product.pricePence)}</p>
    </article>`;
  })
  .join("");
const boot = `<div id="boot">
  <header class="boot-head">
    <img class="logo-mark" src="/stratosfear-site/img/logo-128.webp" width="72" height="72" alt="Stratosfear Records">
    <p class="badge">Example stock — preview</p>
  </header>
  <p class="result-count">1–12 of ${EXAMPLE_PRODUCTS.length}</p>
  <div class="orbit">${cards}</div>
</div>`;
const indexUrl = new URL("../index.html", import.meta.url);
let html = await readFile(indexUrl, "utf8");
if (!html.includes('id="boot"')) html = html.replace('<div id="root">', `${boot}\n    <div id="root">`);
await writeFile(indexUrl, html);
