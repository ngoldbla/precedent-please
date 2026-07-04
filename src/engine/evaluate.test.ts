import { describe, it, expect } from "vitest";
import { evaluate, resolveRuling, explainRuling } from "./evaluate";
import type { Case } from "./types";
import { CASES, CASE_BY_ID } from "../content/cases";
import { BASELINE_PRECEDENT_IDS, PRECEDENT_BY_ID } from "../content/precedents";

const ALL_UNLOCKED = [
  ...BASELINE_PRECEDENT_IDS,
  "feist-rural",
  "sony-universal",
  "harper-row",
  "campbell-acuff",
  "rogers-koons",
];

describe("resolveRuling — the growing rulebook", () => {
  it("returns the baseline ruling when the controlling precedent is not yet unlocked", () => {
    const feistCase = CASE_BY_ID["CASE-008"];
    expect(resolveRuling(feistCase, BASELINE_PRECEDENT_IDS)).toBe("INFRINGES");
  });

  it("flips the same case once its precedent is handed down (DESIGN.md §4, §5.2)", () => {
    const feistCase = CASE_BY_ID["CASE-008"];
    // Same facts, different day: the phone-directory case flips INFRINGES -> DISMISS.
    expect(resolveRuling(feistCase, BASELINE_PRECEDENT_IDS)).toBe("INFRINGES");
    expect(resolveRuling(feistCase, [...BASELINE_PRECEDENT_IDS, "feist-rural"])).toBe("DISMISS");
  });

  it("flips in both directions — a precedent can narrow fair use (Harper & Row)", () => {
    const heartCase = CASE_BY_ID["CASE-010"];
    // Before: news-reporting quote reads as FAIR USE. After: taking the heart of an
    // unpublished work becomes INFRINGES. The rulebook can take rights away, too.
    expect(resolveRuling(heartCase, BASELINE_PRECEDENT_IDS)).toBe("FAIR_USE");
    expect(resolveRuling(heartCase, [...BASELINE_PRECEDENT_IDS, "harper-row"])).toBe("INFRINGES");
  });

  it("leaves non-flip cases unchanged no matter what is unlocked", () => {
    const publicDomain = CASE_BY_ID["CASE-003"];
    expect(resolveRuling(publicDomain, BASELINE_PRECEDENT_IDS)).toBe("DISMISS");
    expect(resolveRuling(publicDomain, ALL_UNLOCKED)).toBe("DISMISS");
  });
});

describe("evaluate — grading a stamp", () => {
  it("marks a matching stamp correct", () => {
    const c = CASE_BY_ID["CASE-002"]; // literal copying -> INFRINGES
    expect(evaluate("INFRINGES", c, BASELINE_PRECEDENT_IDS).outcome).toBe("correct");
  });

  it("marks a mismatching stamp reversed and reports the true ruling + a reason", () => {
    const c = CASE_BY_ID["CASE-001"]; // idea/method -> DISMISS
    const v = evaluate("INFRINGES", c, BASELINE_PRECEDENT_IDS);
    expect(v.outcome).toBe("reversed");
    expect(v.correctRuling).toBe("DISMISS");
    expect(v.reason).toMatch(/idea, method, or blank form/i);
  });

  it("grades the mis-citation gotcha as INFRINGES even with the Parody Rule unlocked", () => {
    // CASE-012 cites Campbell, but it is satire, not parody: Rogers v. Koons controls.
    const c = CASE_BY_ID["CASE-012"];
    expect(c.claim.citedPrecedentId).toBe("campbell-acuff");
    expect(c.claim.citedCorrectly).toBe(false);
    const withParody = [...BASELINE_PRECEDENT_IDS, "campbell-acuff", "rogers-koons"];
    expect(evaluate("FAIR_USE", c, withParody).outcome).toBe("reversed");
    expect(evaluate("INFRINGES", c, withParody).outcome).toBe("correct");
  });

  it("refuses to grade an open AI-era case (DESIGN.md §6)", () => {
    const openCase: Case = { ...CASE_BY_ID["CASE-002"], id: "OPEN-1", isOpen: true };
    expect(() => evaluate("INFRINGES", openCase, ALL_UNLOCKED)).toThrow(/consistency scorer/);
  });

  it("is deterministic — identical inputs give identical verdicts", () => {
    const c = CASE_BY_ID["CASE-011"];
    const a = evaluate("FAIR_USE", c, ALL_UNLOCKED);
    const b = evaluate("FAIR_USE", c, ALL_UNLOCKED);
    expect(a).toEqual(b);
  });
});

describe("content integrity — the authored docket is self-consistent", () => {
  it("every case has a unique id", () => {
    const ids = CASES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every controlling / cited / flip precedent id exists in the rulebook", () => {
    for (const c of CASES) {
      if (c.controllingPrecedentId) expect(PRECEDENT_BY_ID[c.controllingPrecedentId], c.id).toBeDefined();
      if (c.claim.citedPrecedentId) expect(PRECEDENT_BY_ID[c.claim.citedPrecedentId], c.id).toBeDefined();
      if (c.flip) expect(PRECEDENT_BY_ID[c.flip.precedentId], c.id).toBeDefined();
    }
  });

  it("a flip's precedent is always the one unlocked before the case (no unreachable flips)", () => {
    for (const c of CASES) {
      if (c.flip) {
        expect(c.unlocksBefore ?? [], `${c.id} must unlock its own flip precedent`).toContain(
          c.flip.precedentId,
        );
      }
    }
  });

  it("resolves to a legal stamp under both the baseline and the fully-unlocked rulebook", () => {
    const legal = new Set(["INFRINGES", "FAIR_USE", "DISMISS"]);
    for (const c of CASES) {
      expect(legal.has(resolveRuling(c, BASELINE_PRECEDENT_IDS))).toBe(true);
      expect(legal.has(resolveRuling(c, ALL_UNLOCKED))).toBe(true);
    }
  });

  it("every reason string is derivable and non-empty for the resolved ruling", () => {
    for (const c of CASES) {
      const ruling = resolveRuling(c, ALL_UNLOCKED);
      expect(explainRuling(c, ruling).length, c.id).toBeGreaterThan(0);
    }
  });

  it("covers all three stamps across the first-era docket", () => {
    const rulings = new Set(CASES.map((c) => resolveRuling(c, ALL_UNLOCKED)));
    expect(rulings).toEqual(new Set(["INFRINGES", "FAIR_USE", "DISMISS"]));
  });
});
