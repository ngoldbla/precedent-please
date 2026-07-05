import { describe, it, expect } from "vitest";
import type { Case } from "../engine/types";
import { exhibitRelation, composition } from "./exhibitArt";
import { clean, F } from "../content/authoring";

function mk(id: string, over: Partial<Case>): Case {
  return {
    id,
    caption: id,
    era: "2010s",
    year: 2020,
    summary: "",
    works: {
      original: { title: "Work", kind: "logo", caption: "" },
      accused: { title: "Accused", kind: "logo", caption: "" },
    },
    ...clean,
    baselineRuling: "INFRINGES",
    claim: { text: "" },
    ...over,
  } as Case;
}

/** How far the accused drifts from the work, as fractions — the diagnostic read. */
function drift(c: Case) {
  const a = composition(c, "original");
  const b = composition(c, "accused");
  let struct = 0;
  let surface = 0;
  for (let i = 0; i < a.marks.length; i++) {
    if (a.marks[i].on !== b.marks[i].on) struct++;
    else if (a.marks[i].color !== b.marks[i].color || a.marks[i].texture !== b.marks[i].texture) surface++;
  }
  return { struct: struct / a.marks.length, surface: surface / a.marks.length };
}

const mark = (key: string, valence: "favors-defense" | "favors-liability") =>
  ({ key, casual: key, authentic: key, valence, value: true });

describe("exhibit diagnostic grammar", () => {
  const copy = mk("COPY", { factors: F.infringing });
  const transformative = mk("XFORM", {
    factors: { ...F.infringing, purpose: { commercial: true, transformative: true } },
  });
  const independent = mk("INDEP", { factors: F.infringing, accusedPredatesOriginal: true });

  it("verbatim copy → near-identical (low structural + low surface drift)", () => {
    const r = exhibitRelation(copy);
    expect(r.structuralShare).toBeGreaterThan(0.8);
    expect(r.reworkMagnitude).toBeLessThan(0.2);
    const d = drift(copy);
    expect(d.struct).toBeLessThan(0.2);
    expect(d.surface).toBeLessThan(0.3);
  });

  it("transformative → same silhouette, heavy surface rework", () => {
    expect(exhibitRelation(transformative).reworkMagnitude).toBeGreaterThan(0.7);
    const d = drift(transformative);
    expect(d.struct).toBeLessThan(0.2); // structure preserved
    expect(d.surface).toBeGreaterThan(0.4); // surface clearly moved
  });

  it("independent creation → different silhouette", () => {
    expect(exhibitRelation(independent).structuralShare).toBeLessThan(0.3);
    expect(drift(independent).struct).toBeGreaterThan(0.5);
  });

  it("is deterministic (same id → identical composition)", () => {
    expect(composition(copy, "accused")).toEqual(composition(mk("COPY", { factors: F.infringing }), "accused"));
  });

  it("cross-IP valence drives rework without copyright factors", () => {
    const defensive = mk("XIP-D", {
      factors: undefined,
      factorChips: [mark("a", "favors-defense"), mark("b", "favors-defense"), mark("c", "favors-defense")],
    });
    const liable = mk("XIP-L", {
      factors: undefined,
      factorChips: [mark("a", "favors-liability"), mark("b", "favors-liability"), mark("c", "favors-liability")],
    });
    expect(exhibitRelation(defensive).reworkMagnitude).toBeGreaterThan(exhibitRelation(liable).reworkMagnitude);
  });
});
