import { describe, it, expect } from "vitest";
import { evaluate, resolveRuling, explainRuling, controllingPrecedentId } from "./evaluate";
import type { Case, Ruling } from "./types";
import { LEVELS, CASE_BY_ID, CASES } from "../content/levels";
import { BASELINE_PRECEDENT_IDS, PRECEDENT_BY_ID } from "../content/precedents";

/** The permanent rulebook the player holds *entering* level index `i`. */
function permanentBefore(i: number): string[] {
  return [...BASELINE_PRECEDENT_IDS, ...LEVELS.slice(0, i).map((l) => l.canonizes)];
}
/** The active rulebook *during* level index `i` (permanent + that level's working rule). */
function activeDuring(i: number): string[] {
  return [...permanentBefore(i), LEVELS[i].workingPrecedentId];
}

/** The intended correct stamp for every case, under its own level's active rulebook. */
const ANSWER_KEY: Record<string, Ruling> = {
  "L1-S1": "DISMISS", "L1-S2": "INFRINGES", "L1-S3": "DISMISS", "L1-BOSS": "DISMISS",
  "L2-S1": "DISMISS", "L2-S2": "INFRINGES", "L2-S3": "DISMISS", "L2-BOSS": "DISMISS",
  "L3-S1": "FAIR_USE", "L3-S2": "INFRINGES", "L3-S3": "DISMISS", "L3-BOSS": "FAIR_USE",
  "L4-S1": "INFRINGES", "L4-S2": "FAIR_USE", "L4-S3": "INFRINGES", "L4-BOSS": "INFRINGES",
  "L5-S1": "FAIR_USE", "L5-S2": "INFRINGES", "L5-S3": "FAIR_USE", "L5-BOSS": "FAIR_USE",
  "L6-S1": "INFRINGES", "L6-S2": "FAIR_USE", "L6-S3": "INFRINGES", "L6-BOSS": "INFRINGES",
};

describe("resolveRuling — ordered flips (the growing rulebook)", () => {
  it("returns the baseline ruling when no flip precedent is active", () => {
    const c = CASE_BY_ID["L2-S1"]; // phone directory
    expect(resolveRuling(c, BASELINE_PRECEDENT_IDS)).toBe("INFRINGES");
  });

  it("flips the same case once its precedent is canonized (DESIGN.md §4, §5.2)", () => {
    const c = CASE_BY_ID["L2-S1"];
    expect(resolveRuling(c, BASELINE_PRECEDENT_IDS)).toBe("INFRINGES");
    expect(resolveRuling(c, [...BASELINE_PRECEDENT_IDS, "feist-rural"])).toBe("DISMISS");
  });

  it("a later precedent NARROWS an earlier one — last active flip wins", () => {
    // The satire case: Campbell alone would make it FAIR USE; Rogers narrows it back.
    const c = CASE_BY_ID["L6-S1"];
    expect(resolveRuling(c, BASELINE_PRECEDENT_IDS)).toBe("INFRINGES");
    expect(resolveRuling(c, [...BASELINE_PRECEDENT_IDS, "campbell-acuff"])).toBe("FAIR_USE");
    expect(resolveRuling(c, [...BASELINE_PRECEDENT_IDS, "campbell-acuff", "rogers-koons"])).toBe("INFRINGES");
  });

  it("controllingPrecedentId reports the last active flip", () => {
    const c = CASE_BY_ID["L6-S1"];
    expect(controllingPrecedentId(c, [...BASELINE_PRECEDENT_IDS, "campbell-acuff"])).toBe("campbell-acuff");
    expect(controllingPrecedentId(c, [...BASELINE_PRECEDENT_IDS, "campbell-acuff", "rogers-koons"])).toBe("rogers-koons");
  });
});

describe("evaluate — grading a stamp", () => {
  it("grades every authored case correct under its own level's active rulebook", () => {
    LEVELS.forEach((lvl, i) => {
      const active = activeDuring(i);
      for (const c of [...lvl.synopses, lvl.boss]) {
        const want = ANSWER_KEY[c.id];
        expect(want, `answer key missing ${c.id}`).toBeDefined();
        expect(evaluate(want, c, active, PRECEDENT_BY_ID).outcome, `${c.id} should be upheld`).toBe("correct");
      }
    });
  });

  it("marks a mismatching stamp reversed and sources the reason from the controlling rule", () => {
    const c = CASE_BY_ID["L2-S1"]; // Feist facts case, during L2
    const v = evaluate("INFRINGES", c, activeDuring(1), PRECEDENT_BY_ID);
    expect(v.outcome).toBe("reversed");
    expect(v.correctRuling).toBe("DISMISS");
    expect(v.reason).toMatch(/Facts Rule/); // the precedent's own holding
  });

  it("uses the threshold reason for a gate DISMISS, not a precedent holding", () => {
    const c = CASE_BY_ID["L1-S3"]; // wrong-venue distractor
    const v = evaluate("DISMISS", c, activeDuring(0), PRECEDENT_BY_ID);
    expect(v.outcome).toBe("correct");
    expect(v.reason).toMatch(/trademark\/patent/i);
  });

  it("grades the mis-citation gotcha as INFRINGES even though it cites the Parody Rule", () => {
    const c = CASE_BY_ID["L6-BOSS"];
    expect(c.claim.citedPrecedentId).toBe("campbell-acuff");
    expect(c.claim.citedCorrectly).toBe(false);
    const active = activeDuring(5);
    expect(evaluate("FAIR_USE", c, active, PRECEDENT_BY_ID).outcome).toBe("reversed");
    expect(evaluate("INFRINGES", c, active, PRECEDENT_BY_ID).outcome).toBe("correct");
  });

  it("refuses to grade an open AI-era case (DESIGN.md §6)", () => {
    const openCase: Case = { ...CASE_BY_ID["L1-S2"], id: "OPEN-1", isOpen: true };
    expect(() => evaluate("INFRINGES", openCase, activeDuring(0))).toThrow(/consistency scorer/);
  });

  it("is deterministic — identical inputs give identical verdicts", () => {
    const c = CASE_BY_ID["L5-S1"];
    const active = activeDuring(4);
    expect(evaluate("FAIR_USE", c, active, PRECEDENT_BY_ID)).toEqual(
      evaluate("FAIR_USE", c, active, PRECEDENT_BY_ID),
    );
  });
});

describe("content integrity — the authored campaign is self-consistent", () => {
  it("every case id is unique", () => {
    const ids = CASES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every level canonizes its own working rule, which must be a non-baseline precedent", () => {
    for (const lvl of LEVELS) {
      expect(lvl.canonizes, `${lvl.id} canonizes its working rule`).toBe(lvl.workingPrecedentId);
      const p = PRECEDENT_BY_ID[lvl.workingPrecedentId];
      expect(p, `${lvl.id} working precedent exists`).toBeDefined();
      expect(p.baseline, `${lvl.id} working precedent is unlockable`).toBe(false);
    }
  });

  it("every flip / cited / controlling precedent id exists in the rulebook", () => {
    for (const c of CASES) {
      if (c.controllingPrecedentId) expect(PRECEDENT_BY_ID[c.controllingPrecedentId], c.id).toBeDefined();
      if (c.claim.citedPrecedentId) expect(PRECEDENT_BY_ID[c.claim.citedPrecedentId], c.id).toBeDefined();
      for (const f of c.flips ?? []) expect(PRECEDENT_BY_ID[f.precedentId], c.id).toBeDefined();
    }
  });

  it("a synopsis only flips on precedents that are actually active during its level", () => {
    LEVELS.forEach((lvl, i) => {
      const active = new Set(activeDuring(i));
      for (const c of [...lvl.synopses, lvl.boss]) {
        for (const f of c.flips ?? []) {
          expect(active.has(f.precedentId), `${c.id} flips on ${f.precedentId} not active in ${lvl.id}`).toBe(true);
        }
      }
    });
  });

  it("every boss is flagged and carries an epilogue reveal", () => {
    for (const lvl of LEVELS) {
      expect(lvl.boss.isBoss, `${lvl.id} boss flagged`).toBe(true);
      expect(lvl.boss.epilogue?.realCase, `${lvl.id} boss epilogue`).toBeTruthy();
    }
  });

  it("covers all three stamps across the campaign", () => {
    const rulings = new Set(CASES.map((c) => resolveRuling(c, [...BASELINE_PRECEDENT_IDS, ...LEVELS.map((l) => l.canonizes)])));
    expect(rulings).toEqual(new Set(["INFRINGES", "FAIR_USE", "DISMISS"]));
  });

  it("every reason string is non-empty for the resolved ruling", () => {
    LEVELS.forEach((lvl, i) => {
      const active = activeDuring(i);
      for (const c of [...lvl.synopses, lvl.boss]) {
        const ruling = resolveRuling(c, active);
        expect(explainRuling(c, ruling, active, PRECEDENT_BY_ID).length, c.id).toBeGreaterThan(0);
      }
    });
  });
});
