import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isSoftwareRenderer, nextQualityTier, qualityFromSignals, type GpuSignals } from "../app/src/lib/quality.ts";

const capable: GpuSignals = {
  forced: null,
  nowebgl: false,
  context: "ok",
  renderer: "ANGLE (Intel, Intel(R) Iris(R) Xe Graphics)",
  frameMs: 4,
  memory: 8,
  cores: 8,
};

describe("graphics tier", () => {
  it("lets the query override the probe", () => {
    assert.equal(qualityFromSignals({ ...capable, forced: "high" }), "high");
    assert.equal(qualityFromSignals({ ...capable, forced: "low", context: "ok", frameMs: 2 }), "low");
    assert.equal(qualityFromSignals({ ...capable, forced: "none", context: "none" }), "none");
  });

  it("defaults a weak gpu to low", () => {
    assert.equal(qualityFromSignals({ ...capable, context: "caveat" }), "low");
    assert.equal(qualityFromSignals({ ...capable, renderer: "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)))" }), "low");
    assert.equal(qualityFromSignals({ ...capable, renderer: "llvmpipe (LLVM 15)" }), "low");
    assert.equal(qualityFromSignals({ ...capable, frameMs: 12.1 }), "low");
    assert.equal(qualityFromSignals({ ...capable, memory: 2 }), "low");
    assert.equal(qualityFromSignals({ ...capable, cores: 2 }), "low");
    assert.equal(qualityFromSignals({ ...capable, nowebgl: true }), "none");
    assert.equal(qualityFromSignals({ ...capable, context: "none" }), "none");
  });

  it("starts a capable desktop at medium", () => {
    assert.equal(qualityFromSignals(capable), "medium");
    assert.equal(qualityFromSignals({ ...capable, frameMs: 12 }), "medium");
    assert.equal(isSoftwareRenderer("ANGLE (NVIDIA, NVIDIA GeForce RTX 4060)"), false);
  });

  it("steps up to high only while frames stay under 12ms", () => {
    assert.equal(nextQualityTier("medium", 11.9), "high");
    assert.equal(nextQualityTier("medium", 12), "medium");
    assert.equal(nextQualityTier("medium", 16), "medium");
    assert.equal(nextQualityTier("medium", 20), "medium");
    assert.equal(nextQualityTier("medium", 20.1), "low");
    assert.equal(nextQualityTier("high", 8), "high");
    assert.equal(nextQualityTier("high", 21), "medium");
    assert.equal(nextQualityTier("low", 8), "low");
  });
});
