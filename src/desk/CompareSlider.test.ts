import { describe, it, expect } from "vitest";
import { pctFromClientX, nudge } from "./CompareSlider";

describe("pctFromClientX", () => {
  it("maps the midpoint to 50%", () => {
    expect(pctFromClientX(100, 0, 200)).toBe(50);
  });

  it("respects a non-zero track offset", () => {
    expect(pctFromClientX(150, 50, 200)).toBe(50);
  });

  it("clamps below the left edge to 0", () => {
    expect(pctFromClientX(-40, 0, 200)).toBe(0);
  });

  it("clamps past the right edge to 100", () => {
    expect(pctFromClientX(300, 0, 200)).toBe(100);
  });

  it("returns 0 for a zero-width track", () => {
    expect(pctFromClientX(100, 0, 0)).toBe(0);
  });
});

describe("nudge", () => {
  it("increments on ArrowRight / ArrowUp", () => {
    expect(nudge(50, "ArrowRight")).toBe(51);
    expect(nudge(50, "ArrowUp")).toBe(51);
  });

  it("decrements on ArrowLeft / ArrowDown", () => {
    expect(nudge(50, "ArrowLeft")).toBe(49);
    expect(nudge(50, "ArrowDown")).toBe(49);
  });

  it("clamps at the extremes", () => {
    expect(nudge(100, "ArrowRight")).toBe(100);
    expect(nudge(0, "ArrowLeft")).toBe(0);
  });

  it("snaps to 0 on Home and 100 on End", () => {
    expect(nudge(42, "Home")).toBe(0);
    expect(nudge(42, "End")).toBe(100);
  });

  it("returns null for keys it does not handle", () => {
    expect(nudge(50, "a")).toBeNull();
    expect(nudge(50, "Enter")).toBeNull();
  });
});
