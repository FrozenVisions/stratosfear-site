import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EXAMPLE_PRODUCTS } from "../shared/catalog.ts";
import {
  buildCrate,
  crateCanStep,
  crateGesture,
  crateIndex,
  crateLabel,
  gestureAxis,
  neighbourPhotos,
  stepRecordId,
} from "../app/src/lib/swipe.ts";

describe("reversible crate", () => {
  it("steps forward on a clear left swipe and back on a clear right swipe", () => {
    assert.equal(crateGesture(-180, 12, 90), "next");
    assert.equal(crateGesture(180, -8, 90), "prev");
    assert.equal(crateGesture(4, -3, 90), "tap");
    assert.equal(crateGesture(-48, 6, 90), "cancel");
  });

  it("ignores a drag that is not clearly horizontal", () => {
    assert.equal(crateGesture(-40, 120, 90), "scroll");
    assert.equal(crateGesture(70, 90, 90), "scroll");
    assert.equal(crateGesture(20, 28, 90), "scroll");
    assert.equal(gestureAxis(4, 3, "none"), "none");
    assert.equal(gestureAxis(24, 8, "none"), "x");
    assert.equal(gestureAxis(8, 24, "none"), "y");
    assert.equal(gestureAxis(40, 0, "y"), "y");
  });

  it("stops at the ends of the crate and never drops a record", () => {
    assert.equal(crateIndex(0, 5, "prev"), 0);
    assert.equal(crateIndex(0, 5, "next"), 1);
    assert.equal(crateIndex(4, 5, "next"), 4);
    assert.equal(crateIndex(2, 5, "prev"), 1);
    assert.equal(crateIndex(9, 5, "next"), 4);
    assert.equal(crateCanStep(0, 5, "prev"), false);
    assert.equal(crateCanStep(0, 5, "next"), true);
    assert.equal(crateCanStep(4, 5, "next"), false);
    assert.equal(crateCanStep(0, 0, "next"), false);
    assert.equal(crateLabel(0, 5), "1 / 5");
    assert.equal(crateLabel(4, 5), "5 / 5");
    assert.equal(crateLabel(0, 0), "0 / 0");
  });

  it("keeps every in-stock record, including ones already in the basket, and leads with sleeves", () => {
    const held = new Set(["sf-ex-01"]);
    const crate = buildCrate(EXAMPLE_PRODUCTS, { genre: "any", band: "any", sort: "artist" });
    assert.ok(crate.length > 0);
    assert.ok(crate.every((product) => product.status === "in_stock"));
    assert.equal(crate.some((product) => product.id === "sf-ex-14"), false);
    assert.equal(crate.some((product) => held.has(product.id)), true);

    const sleeve = { ...EXAMPLE_PRODUCTS[0], id: "sleeve", photos: ["https://cdn.example/sleeve.jpg"] };
    const blank = { ...EXAMPLE_PRODUCTS[1], id: "blank", photos: [] as string[] };
    const sold = { ...EXAMPLE_PRODUCTS[0], id: "sold-copy", status: "sold" as const, photos: ["https://cdn.example/sold.jpg"] };
    const ordered = buildCrate([sold, blank, sleeve], { genre: "any", sort: "artist" });
    assert.deepEqual(
      ordered.map((product) => product.id),
      ["sleeve", "blank"],
    );
  });

  it("names the neighbouring sleeves so they can be preloaded", () => {
    const items = [
      { photos: ["https://cdn.example/a.jpg"] },
      { photos: ["https://cdn.example/b.jpg"] },
      { photos: ["https://cdn.example/c.jpg"] },
      { photos: [] as string[] },
      { photos: ["https://cdn.example/e.jpg"] },
    ];
    assert.deepEqual(neighbourPhotos(items, 2), [
      "https://cdn.example/a.jpg",
      "https://cdn.example/b.jpg",
      "https://cdn.example/e.jpg",
    ]);
    assert.deepEqual(neighbourPhotos(items, 0), ["https://cdn.example/b.jpg", "https://cdn.example/c.jpg"]);
  });

  it("steps through the open record without leaving the filtered list", () => {
    const ids = ["a", "b", "c"];
    assert.equal(stepRecordId(ids, "b", "next"), "c");
    assert.equal(stepRecordId(ids, "b", "prev"), "a");
    assert.equal(stepRecordId(ids, "a", "prev"), null);
    assert.equal(stepRecordId(ids, "c", "next"), null);
    assert.equal(stepRecordId(ids, "missing", "next"), null);
  });
});
