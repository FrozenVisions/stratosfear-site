import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { MIN_PRICE_PENCE, type Product } from "../shared/types.ts";
import { albumTitle, wlvBuyUrl } from "../shared/wlv.ts";

describe("published shelves", () => {
  it("lists real Whole Lotta Vinyl records at £10 or more", async () => {
    const products = JSON.parse(await readFile(new URL("../app/public/stock.json", import.meta.url), "utf8")) as Product[];
    assert.ok(products.length >= 100);
    const ids = new Set<string>();
    for (const product of products) {
      assert.equal(product.example, false);
      assert.equal(product.source, "wlv");
      assert.ok(product.pricePence >= MIN_PRICE_PENCE);
      assert.ok(product.artist.length > 0 || product.title.length > 0);
      assert.ok(product.photos[0]?.startsWith("https://"));
      assert.ok(product.buyUrl?.startsWith("https://www.wholelottavinyl.com/record/"));
      assert.ok(!ids.has(product.id));
      ids.add(product.id);
    }
  });

  it("keeps the shop's own record address", () => {
    assert.equal(albumTitle("The Beatles", 'The Beatles From Me To You Vinyl Record 7" VG/VG R5015'), "From Me To You");
    assert.equal(
      wlvBuyUrl("10fe9171-58d1-5a4d-b3ad-fbca0431b44c", "Tangerine Dream", "Tangerine Dream Zeit Vinyl Record 2LP Box EX/EX REATD001 2011"),
      "https://www.wholelottavinyl.com/record/tangerine-dream-zeit-10fe9171",
    );
  });
});
