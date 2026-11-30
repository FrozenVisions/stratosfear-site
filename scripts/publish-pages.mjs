import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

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
