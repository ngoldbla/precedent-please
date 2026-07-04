import { describe, it, expect } from "vitest";
import { evaluate, resolveRuling, explainRuling, controllingPrecedentId } from "./evaluate";
import type { Case, Regime, Ruling } from "./types";
import { REGIMES, regimeOf, GATE_ORDER } from "./regimes";
import { LEVELS, CASE_BY_ID, CASES } from "../content/levels";
import { BASELINE_PRECEDENT_IDS, PRECEDENT_BY_ID, PRECEDENTS } from "../content/precedents";
import { rulebookView } from "../desk/RulebookDrawer";
import { deskEvidence } from "../desk/evidence";

/** The regime a case/level/precedent is decided under (default copyright). */
const regimeIdOf = (x: { regime?: Regime }): Regime => x.regime ?? "copyright";

/** The permanent rulebook the player holds *entering* level index `i`. */
function permanentBefore(i: number): string[] {
  return [...BASELINE_PRECEDENT_IDS, ...LEVELS.slice(0, i).map((l) => l.canonizes)];
}
/** The active rulebook *during* level index `i` (permanent + that level's working rule). */
function activeDuring(i: number): string[] {
  return [...permanentBefore(i), LEVELS[i].workingPrecedentId];
}

/**
 * The intended correct stamp for the six built-in levels, under each level's active
 * rulebook. Master-pool cases instead carry their own `intendedRuling` (the
 * machine-checked answer key, docs/CASE_FACTORY.md §5); `intendedFor` prefers that.
 */
const ANSWER_KEY: Record<string, Ruling> = {
  "L1-S1": "DISMISS", "L1-S2": "INFRINGES", "L1-S3": "DISMISS", "L1-BOSS": "DISMISS",
  "L2-S1": "DISMISS", "L2-S2": "INFRINGES", "L2-S3": "DISMISS", "L2-BOSS": "DISMISS",
  "L3-S1": "FAIR_USE", "L3-S2": "INFRINGES", "L3-S3": "DISMISS", "L3-BOSS": "FAIR_USE",
  "L4-S1": "INFRINGES", "L4-S2": "FAIR_USE", "L4-S3": "INFRINGES", "L4-BOSS": "INFRINGES",
  "L5-S1": "FAIR_USE", "L5-S2": "INFRINGES", "L5-S3": "FAIR_USE", "L5-BOSS": "FAIR_USE",
  "L6-S1": "INFRINGES", "L6-S2": "FAIR_USE", "L6-S3": "INFRINGES", "L6-BOSS": "INFRINGES",
};

/** The intended stamp for a case: its own `intendedRuling`, else the built-in key. */
function intendedFor(c: Case): Ruling | undefined {
  return c.intendedRuling ?? ANSWER_KEY[c.id];
}

/** The number of built-in levels; levels at or after this index are generated masters. */
const BUILTIN_LEVEL_COUNT = 6;
/** Floor for a master pool (docs/CASE_FACTORY.md §7 target is ~50). */
const MASTER_POOL_FLOOR = 40;

/** The valid factor-chip keys a `decisiveFactorKeys` entry may reference. */
const CHIP_KEYS = new Set([
  "purpose.commercial", "purpose.transformative",
  "nature.creative", "nature.unpublished",
  "amount.substantial", "amount.heart",
  "market.substitutes",
]);

/** Whether any threshold ("DISMISS discrepancy") predicate is tripped on a case. */
function hasThresholdGate(c: Case): boolean {
  return (
    !c.copyrightable ||
    c.inPublicDomain ||
    !c.ownershipValid ||
    c.accusedPredatesOriginal ||
    c.wrongBodyOfLaw ||
    (c.registration !== undefined && !c.registration.valid)
  );
}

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
        const want = intendedFor(c);
        expect(want, `no intended ruling for ${c.id}`).toBeDefined();
        // The skeleton (baselineRuling + flips) must actually grade to the intent.
        expect(resolveRuling(c, active), `${c.id} resolves to its intended ruling`).toBe(want);
        expect(evaluate(want!, c, active, PRECEDENT_BY_ID).outcome, `${c.id} should be upheld`).toBe("correct");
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

  it("a tripped threshold gate always resolves to DISMISS (predicates beat the factors)", () => {
    LEVELS.forEach((lvl, i) => {
      const active = activeDuring(i);
      for (const c of [...lvl.synopses, lvl.boss]) {
        if (hasThresholdGate(c)) {
          expect(resolveRuling(c, active), `${c.id} trips a DISMISS gate but resolves otherwise`).toBe("DISMISS");
        }
      }
    });
  });

  it("every decisiveFactorKeys entry names a real factor chip (copyright factors or regime factorChips)", () => {
    for (const c of CASES) {
      // Cross-IP cases author chips directly; copyright cases derive them from `factors`.
      const validKeys = c.factorChips ? new Set(c.factorChips.map((chip) => chip.key)) : CHIP_KEYS;
      for (const k of c.decisiveFactorKeys ?? []) {
        expect(validKeys.has(k), `${c.id} decisive key ${k}`).toBe(true);
      }
    }
  });

  // ---- Generated master pools (docs/CASE_FACTORY.md §5–§7) ----
  const masterLevels = LEVELS.slice(BUILTIN_LEVEL_COUNT);

  it("every generated master-pool case carries an intendedRuling answer key", () => {
    for (const lvl of masterLevels) {
      for (const c of [...lvl.synopses, lvl.boss]) {
        expect(c.intendedRuling, `${c.id} (master pool) must declare intendedRuling`).toBeDefined();
      }
    }
  });

  it("every master pool is a substantial draw pool", () => {
    for (const lvl of masterLevels) {
      expect(lvl.synopses.length, `${lvl.id} pool size`).toBeGreaterThanOrEqual(MASTER_POOL_FLOOR);
    }
  });

  it("every master level canonizes a master precedent placed after the six built-ins", () => {
    for (const lvl of masterLevels) {
      const p = PRECEDENT_BY_ID[lvl.canonizes];
      expect(p, `${lvl.id} precedent exists`).toBeDefined();
      expect(p.baseline, `${lvl.id} canonizes a non-baseline rule`).toBe(false);
    }
  });
});

describe("regime framework — cross-IP is self-consistent (docs/CASE_FACTORY.md §3a)", () => {
  /** Every regime actually used by a case or level in the shipped campaign. */
  const usedRegimes = new Set<Regime>([
    ...CASES.map(regimeIdOf),
    ...LEVELS.map(regimeIdOf),
  ]);

  it("every regime in use has a complete registry entry (3 slots, 6 gates)", () => {
    for (const regime of usedRegimes) {
      const spec = REGIMES[regime];
      expect(spec, `regime ${regime} has a registry entry`).toBeDefined();
      for (const slot of ["INFRINGES", "FAIR_USE", "DISMISS"] as Ruling[]) {
        expect(spec.stamps[slot]?.label, `${regime} slot ${slot} label`).toBeTruthy();
        expect(spec.stamps[slot]?.hint, `${regime} slot ${slot} hint`).toBeTruthy();
      }
      for (const gate of GATE_ORDER) {
        expect(spec.gateRuleId[gate], `${regime} gate ${gate} ruleId`).toBeTruthy();
        expect(spec.thresholds[gate]?.reason, `${regime} gate ${gate} reason`).toBeTruthy();
        expect(spec.thresholds[gate]?.casual, `${regime} gate ${gate} casual chip`).toBeTruthy();
        expect(spec.thresholds[gate]?.authentic, `${regime} gate ${gate} authentic chip`).toBeTruthy();
      }
    }
  });

  it("every regime's primary / gate / unlock rule resolves to a same-regime precedent", () => {
    for (const regime of usedRegimes) {
      const spec = REGIMES[regime];
      const ids = [spec.primaryRuleId, ...GATE_ORDER.map((g) => spec.gateRuleId[g])];
      if (spec.defenseUnlockedBy) ids.push(spec.defenseUnlockedBy);
      for (const id of ids) {
        const p = PRECEDENT_BY_ID[id];
        expect(p, `${regime} references precedent ${id}`).toBeDefined();
        expect(regimeIdOf(p), `${regime} rule ${id} is same-regime`).toBe(regime);
      }
    }
  });

  it("regime isolation — a case only flips/cites/controls precedents of its own regime", () => {
    // This is the guardrail that makes shipping every regime's grammar permanent safe:
    // a copyright case can never flip on a patent rule, so extra active ids are inert.
    for (const c of CASES) {
      const regime = regimeIdOf(c);
      const refs = [
        ...(c.flips ?? []).map((f) => f.precedentId),
        c.controllingPrecedentId,
        c.claim.citedPrecedentId,
      ].filter((id): id is string => !!id);
      for (const id of refs) {
        const p = PRECEDENT_BY_ID[id];
        expect(p, `${c.id} references ${id}`).toBeDefined();
        expect(regimeIdOf(p), `${c.id} (regime ${regime}) references off-regime rule ${id}`).toBe(regime);
      }
    }
  });

  it("case / level / canonized-precedent regimes agree within a level", () => {
    for (const lvl of LEVELS) {
      const regime = regimeIdOf(lvl);
      for (const c of [...lvl.synopses, lvl.boss]) {
        expect(regimeIdOf(c), `${c.id} regime matches ${lvl.id}`).toBe(regime);
      }
      expect(regimeIdOf(PRECEDENT_BY_ID[lvl.canonizes]), `${lvl.id} canonizes a same-regime rule`).toBe(regime);
    }
  });

  it("the Rulebook shows only the active regime's pages", () => {
    // With every page encountered + permanent, a level's view is still scoped to its regime.
    const allIds = PRECEDENTS.map((p) => p.id);
    for (const lvl of LEVELS) {
      const regime = regimeIdOf(lvl);
      const view = rulebookView(allIds, allIds, lvl.workingPrecedentId, lvl.regime);
      expect(view.total, `${lvl.id} rulebook total = its regime's page count`).toBe(
        PRECEDENTS.filter((p) => regimeIdOf(p) === regime).length,
      );
      for (const r of view.rules) {
        expect(regimeIdOf(r), `${lvl.id} rulebook page ${r.id} is same-regime`).toBe(regime);
      }
    }
  });

  it("a tripped gate resolves to DISMISS in every regime (predicates beat the merits)", () => {
    LEVELS.forEach((lvl, i) => {
      const active = activeDuring(i);
      for (const c of [...lvl.synopses, lvl.boss]) {
        if (hasThresholdGate(c)) {
          expect(resolveRuling(c, active), `${c.id} trips a gate but resolves otherwise`).toBe("DISMISS");
        }
      }
    });
  });

  it("the defense-slot lock only applies where a regime declares one", () => {
    for (const regime of usedRegimes) {
      const spec = regimeOf(regime);
      // Copyright locks the defense slot until Sony; the cross-IP regimes leave it open.
      if (regime === "copyright") expect(spec.defenseUnlockedBy).toBeTruthy();
      else expect(spec.defenseUnlockedBy, `${regime} leaves the defense slot open`).toBeUndefined();
    }
  });
});

describe("regime presentation — the vocabulary actually reaches the desk", () => {
  /** Find the level index of a level by id (for `activeDuring`). */
  const indexOf = (id: string) => LEVELS.findIndex((l) => l.id === id);

  // One boss per cross-IP regime + the distinctive face its DISMISS slot should show.
  const cases: { level: string; regime: Regime; liable: string; defense: string; dismiss: string }[] = [
    { level: "L22", regime: "trademark", liable: "Confusing", defense: "Nominative", dismiss: "No mark" },
    { level: "L23", regime: "patent", liable: "Infringes", defense: "Non-infringing", dismiss: "Invalid" },
    { level: "L24", regime: "trade-secret", liable: "Misappropriated", defense: "Fair means", dismiss: "Not secret" },
    { level: "L25", regime: "cfaa", liable: "Unauthorized", defense: "Authorized", dismiss: "No violation" },
  ];

  it("each cross-IP boss shows its regime's stamp faces, not copyright's", () => {
    for (const c of cases) {
      const boss = LEVELS[indexOf(c.level)].boss;
      const spec = regimeOf(boss.regime);
      expect(spec.stamps.INFRINGES.label, `${c.level} liable face`).toBe(c.liable);
      expect(spec.stamps.FAIR_USE.label, `${c.level} defense face`).toBe(c.defense);
      expect(spec.stamps.DISMISS.label, `${c.level} dismiss face`).toBe(c.dismiss);
    }
  });

  it("a merits cross-IP case surfaces its regime's evidence chips (not copyright factors)", () => {
    for (const c of cases) {
      const boss = LEVELS[indexOf(c.level)].boss;
      const ev = deskEvidence(boss, "casual");
      // Every rendered chip key belongs to the case's authored factorChips (regime vocabulary).
      const authored = new Set((boss.factorChips ?? []).map((chip) => chip.key));
      expect(ev.chips.length, `${c.level} renders chips`).toBeGreaterThan(0);
      for (const chip of ev.chips) {
        expect(authored.has(chip.key), `${c.level} chip ${chip.key} is a regime chip`).toBe(true);
      }
    }
  });

  it("a cross-IP threshold case surfaces its regime's threshold chip + reason", () => {
    // The first synopsis that trips a gate in each cross-IP pool reads in regime language.
    for (const c of cases) {
      const lvl = LEVELS[indexOf(c.level)];
      const gated = lvl.synopses.find((s) => hasThresholdGate(s));
      expect(gated, `${c.level} has a threshold distractor`).toBeDefined();
      const ev = deskEvidence(gated!, "authentic");
      expect(ev.chips[0]?.label, `${c.level} threshold chip renders`).toBeTruthy();
      // The reversal reason is drawn from the regime's threshold phrasings.
      const reason = explainRuling(gated!, "DISMISS", activeDuring(indexOf(c.level)), PRECEDENT_BY_ID);
      expect(reason.length, `${c.level} threshold reason`).toBeGreaterThan(0);
    }
  });

  it("each cross-IP boss grades correctly under its level's active rulebook", () => {
    for (const c of cases) {
      const i = indexOf(c.level);
      const boss = LEVELS[i].boss;
      const v = evaluate(boss.intendedRuling!, boss, activeDuring(i), PRECEDENT_BY_ID);
      expect(v.outcome, `${c.level} boss upheld on intended stamp`).toBe("correct");
    }
  });
});
