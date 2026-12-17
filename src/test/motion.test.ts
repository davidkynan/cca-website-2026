import { describe, expect, it } from "vitest";

import { parallaxOffset, splitCount } from "@/components/site/motion";

describe("splitCount", () => {
  it("keeps the text around the number so the stats read the same", () => {
    expect(splitCount("4500+")).toEqual({ prefix: "", target: 4500, suffix: "+" });
    expect(splitCount("96%")).toEqual({ prefix: "", target: 96, suffix: "%" });
    expect(splitCount("3")).toEqual({ prefix: "", target: 3, suffix: "" });
  });
});

describe("parallaxOffset", () => {
  it("is zero when the frame is centred and never exceeds its strength", () => {
    expect(parallaxOffset(300, 200, 800, 40)).toBeCloseTo(0);
    expect(parallaxOffset(5000, 200, 800, 40)).toBe(-40);
    expect(parallaxOffset(-5000, 200, 800, 40)).toBe(40);
  });
});
