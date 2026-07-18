/**
 * Content-integrity tests for the exhibit-commission derivation: every case must
 * classify cleanly and its row must corroborate — never contradict — the evidence
 * that decides it (the CSV's whole reason to exist).
 */

import { describe, expect, it } from "vitest";
import { LEVELS } from "../../src/content/levels";
import { PILOT, BOSS_BESPOKE } from "./rules";
import { deriveLevel, deriveRow, SpecRow } from "./derive";

const rows: SpecRow[] = LEVELS.flatMap(deriveLevel);
const byId = new Map(rows.map((r) => [r.case_id, r]));

describe("derivation coverage", () => {
  it("derives exactly one row per case, all ids unique", () => {
    const total = LEVELS.reduce((n, l) => n + l.synopses.length + 1, 0);
    expect(rows.length).toBe(total);
    expect(new Set(rows.map((r) => r.case_id)).size).toBe(total);
  });

  it("every row has non-empty prompts, specs, clue, and validation", () => {
    for (const r of rows) {
      for (const key of ["prompt_a", "prompt_b", "similarity_spec", "difference_spec", "clue_sentence", "validation_check"] as const) {
        expect(r[key], `${r.case_id}.${key}`).toBeTruthy();
      }
    }
  });

  it("every boss has a bespoke description and lands in P0/P0b", () => {
    for (const l of LEVELS) {
      expect(BOSS_BESPOKE[l.boss.id], `missing bespoke for ${l.boss.id}`).toBeDefined();
      const r = byId.get(l.boss.id)!;
      expect(["P0", "P0b"]).toContain(r.tier);
    }
  });

  it("every pilot case id exists", () => {
    for (const p of PILOT) expect(byId.has(p.caseId), p.caseId).toBe(true);
  });
});

describe("playability invariants (art corroborates the evidence)", () => {
  it("independent-creation cases diverge; everything else shares structure", () => {
    for (const r of rows) {
      if (r.archetype === "independent-creation") {
        expect(r.relation_class, r.case_id).toBe("independent");
        expect(r.seed_policy, r.case_id).toBe("distinct");
      } else {
        expect(r.relation_class, r.case_id).not.toBe("independent");
        expect(r.seed_policy, r.case_id).toBe("shared");
      }
    }
  });

  it("neutral-threshold rows name the off-canvas clue and demand silent art", () => {
    for (const r of rows.filter((r) => r.archetype === "neutral-threshold")) {
      expect(r.clue_sentence, r.case_id).toMatch(/Off-canvas clue/);
      expect(r.intended_ruling, r.case_id).toBe("DISMISS");
    }
  });

  it("surface archetypes agree with the engine's relation class (reconciled)", () => {
    for (const r of rows) {
      if (r.relation_class === "independent") continue;
      if (r.archetype === "transformative-rework") expect(r.relation_class, r.case_id).toBe("reworked");
      if (r.archetype === "verbatim-copy") expect(["copy", "partial"], r.case_id).toContain(r.relation_class);
    }
  });

  it("the metric gate never demands similarity the prompts don't ask for", () => {
    for (const r of rows) {
      if (r.kind_mismatch) expect(r.gate_class, r.case_id).toBe("manual");
      if (r.archetype === "fragment-taken" || r.archetype === "abstract-patent") {
        expect(r.gate_class, r.case_id).toBe("manual");
      }
      if (r.archetype === "independent-creation" && !r.kind_mismatch) {
        expect(r.gate_class, r.case_id).toBe("independent");
      }
    }
  });

  it("diptych prompts only exist for same-kind, non-independent pairs", () => {
    for (const r of rows) {
      if (r.diptych_prompt) {
        expect(r.kind_mismatch, r.case_id).toBe(false);
        expect(r.relation_class, r.case_id).not.toBe("independent");
      }
    }
  });

  it("kind-mismatch rows route to manual verification", () => {
    for (const r of rows.filter((r) => r.kind_mismatch)) {
      expect(r.validation_check, r.case_id).toMatch(/KIND-MISMATCH/);
    }
  });

  it("rows are deterministic", () => {
    const l = LEVELS[0];
    const again = deriveRow(l.synopses[0], l, 0);
    expect(again).toEqual(rows[0]);
  });
});
