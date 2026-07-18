/**
 * Pure derivation: `Case` → `SpecRow` — one commission-brief-plus-QA row per case.
 *
 * All judgment lives in `rules.ts`; this module only classifies each case and fills
 * templates. The relation math is delegated to the game's own `exhibitRelation`
 * (src/desk/exhibitArt.ts) so the CSV can never disagree with what the engine
 * considers diagnostic.
 */

import type { Case, Level } from "../../src/engine/types";
import { exhibitRelation } from "../../src/desk/exhibitArt";
import {
  ARCHETYPES,
  Archetype,
  BOSS_BESPOKE,
  SUBJECT_OVERRIDE,
  CLASS_GATES,
  COMPOSITIONS,
  DOCTRINE_OVERLAY,
  GATE_BY_ARCHETYPE,
  MANUAL_GATE_TEXT,
  MEDIUM,
  NEGATIVE_CONSTRAINTS,
  P1_SYNOPSES_PER_MASTER,
  PALETTES,
  RelationClass,
  STYLE_BLOCK,
  Tier,
} from "./rules";

// ---- deterministic PRNG (mirrors exhibitArt.ts, which keeps its copy private) -------

function hashStr(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rnd: () => number, pool: T[], n: number): T[] {
  const src = [...pool];
  const out: T[] = [];
  for (let i = 0; i < n && src.length; i++) out.push(src.splice(Math.floor(rnd() * src.length), 1)[0]);
  return out;
}

// ---- classification ------------------------------------------------------------------

export type ClueSource = "threshold-predicate" | "doctrine-overlay" | "decisive-factors" | "factors" | "chips";

/** Which DISMISS gate fires, if any (excluding independent creation, handled first). */
export function thresholdGate(c: Case): string | null {
  if (c.registration && !c.registration.valid) return "forged/invalid registration certificate — the clue is in the certificate drawer";
  if (c.wrongBodyOfLaw) return "wrong body of law — the grievance belongs to another division";
  if (c.inPublicDomain) return "expired term / public domain — the clue is in the dates";
  if (!c.ownershipValid) return "broken chain of title — the claimant does not own the right";
  if (!c.copyrightable) return "unprotectable subject matter (idea / method / blank form / raw data)";
  return null;
}

export interface Classification {
  archetype: Archetype;
  clueSource: ClueSource;
  /** Non-null for neutral-threshold cases: which off-canvas gate decides. */
  gate: string | null;
}

export function classify(c: Case): Classification {
  // 1. Independent creation: the contrast IS the clue.
  if (c.accusedPredatesOriginal) {
    return { archetype: "independent-creation", clueSource: "threshold-predicate", gate: null };
  }
  // 2. On-doctrine cases take their doctrine's overlay (even when, as in the
  //    work-for-hire pool, the doctrine resolves through an ownership predicate —
  //    the overlay knows how that level's art must behave).
  const overlay = c.controllingPrecedentId ? DOCTRINE_OVERLAY[c.controllingPrecedentId] : undefined;
  if (overlay) {
    return { archetype: overlay.archetype, clueSource: "doctrine-overlay", gate: thresholdGate(c) };
  }
  // 3. Remaining threshold distractors: the art must stay silent.
  const gate = thresholdGate(c);
  if (gate) return { archetype: "neutral-threshold", clueSource: "threshold-predicate", gate };
  // 4. Cross-IP merits without a mapped doctrine: regime default.
  const regime = c.regime ?? "copyright";
  if (regime === "trademark") return { archetype: "brand-confusion", clueSource: "chips", gate: null };
  if (regime === "trade-secret") return { archetype: "secret-exfiltration", clueSource: "chips", gate: null };
  if (regime === "patent") return { archetype: "abstract-patent", clueSource: "chips", gate: null };
  if (regime === "cfaa") return { archetype: "access-screens", clueSource: "chips", gate: null };
  // 5. Copyright merits fallback, from the four factors.
  const f = c.factors;
  const src: ClueSource = c.decisiveFactorKeys?.length ? "decisive-factors" : "factors";
  if (f?.purpose.transformative) return { archetype: "transformative-rework", clueSource: src, gate: null };
  if (f && ((f.amount.substantial && f.amount.heart) || f.market.substitutes)) {
    return { archetype: "verbatim-copy", clueSource: src, gate: null };
  }
  return { archetype: "generic-partial", clueSource: src, gate: null };
}

/** Bucket the engine's continuous relation into the four metric-gate classes. */
export function relationClass(structuralShare: number, reworkMagnitude: number): RelationClass {
  if (structuralShare < 0.5) return "independent";
  if (reworkMagnitude >= 0.6) return "reworked";
  if (reworkMagnitude <= 0.25) return "copy";
  return "partial";
}

/**
 * Doctrine pools mix surface treatments (L11 holds verbatim forks AND transformative
 * forks under one overlay), so a surface archetype must follow the case's own factors:
 * the engine's relation class wins whenever the two disagree about the surface.
 */
export function reconcile(archetype: Archetype, cls: RelationClass): Archetype {
  if (archetype === "verbatim-copy" && cls === "reworked") return "transformative-rework";
  if (archetype === "transformative-rework" && (cls === "copy" || cls === "partial")) return "verbatim-copy";
  return archetype;
}

// ---- the row -------------------------------------------------------------------------

export interface SpecRow {
  case_id: string;
  level_id: string;
  level_title: string;
  regime: string;
  era: string;
  tier: Tier;
  is_boss: boolean;
  caption: string;
  intended_ruling: string;
  baseline_ruling: string;
  decisive_clue_source: ClueSource;
  archetype: Archetype;
  relation_class: RelationClass;
  gate_class: RelationClass | "manual";
  structural_share: number;
  rework_magnitude: number;
  seed_policy: "shared" | "distinct";
  seed_a: number;
  seed_b: number;
  kind_a: string;
  title_a: string;
  caption_a: string;
  year_a: number | "";
  kind_b: string;
  title_b: string;
  caption_b: string;
  year_b: number | "";
  kind_mismatch: boolean;
  similarity_spec: string;
  difference_spec: string;
  clue_sentence: string;
  validation_check: string;
  prompt_a: string;
  prompt_b: string;
  diptych_prompt: string;
  negative_constraints: string;
  file_a: string;
  file_b: string;
}

/** The stamp this case grades to once the level's working rule is active. */
export function activeRuling(c: Case): string {
  return c.intendedRuling ?? (c.flips?.length ? c.flips[c.flips.length - 1].ruling : c.baselineRuling);
}

function anchorClause(seedKey: string, composition?: string): { text: string; composition: string } {
  const rnd = mulberry32(hashStr(seedKey));
  const [p1, p2, p3] = pick(rnd, PALETTES, 3);
  const comp = composition ?? COMPOSITIONS[Math.floor(rnd() * COMPOSITIONS.length)];
  return {
    text: `Art-direction anchor: dominant palette of ${p1} and ${p2} with ${p3} accents; composition: ${comp}.`,
    composition: comp,
  };
}

/**
 * Pilot lessons, both directions: kinds that forbid baked text still need the title as
 * a SUBJECT hint, or thin captions leave the generator improvising abstract filler —
 * but boss exhibits carry the REAL landmark work's title (e.g. "String of Puppies",
 * "Blurred Lines"), which violates the fictional-names rule and trips provider content
 * filters (fal blocked L6-BOSS on exactly this). So bespoke bosses never inject the
 * data title; they may opt into a fictional wordmark via BOSS_BESPOKE.titleA/titleB.
 */
function titleClause(title: string | undefined, kind: Case["works"]["original"]["kind"]): string {
  if (!title) return "";
  if (MEDIUM[kind].diegeticText) {
    return `The artifact prominently bears the fictional title "${title}" rendered as part of its design.`;
  }
  return `The work's subject and mood evoke its fictional title "${title}" — do not render the title as text.`;
}

function subjectClause(c: Case, role: "original" | "accused", archetype: Archetype, bespoke?: string): string {
  // A bespoke boss description replaces the medium fragment — including its inline
  // no-text rule, which Ideogram only respects up front (pilot: L6-BOSS got captioned
  // twice). Re-attach it for non-diegetic kinds.
  if (bespoke) {
    const kind = c.works[role].kind;
    return MEDIUM[kind].diegeticText
      ? bespoke
      : `${bespoke} Absolutely no text, lettering, or captions anywhere in the image.`;
  }
  const ex = c.works[role];
  // Pilot lesson: a facts-copied "code" exhibit must read as the DATA on screen, not
  // as a code editor, or the copied-information clue disappears.
  const frag =
    archetype === "facts-copied" && ex.kind === "code"
      ? "a computer monitor photographed straight-on, showing a dense data-table interface (rows of listings, no code)"
      : MEDIUM[ex.kind].frag;
  return `${frag}, depicting: ${ex.caption}.`;
}

/**
 * The controlled-difference clause appended to Exhibit B's prompt. For cross-medium
 * pairs the clause restates A's actual subject — B's generation cannot see A, so
 * "mirror the counterpart" is meaningless without it (pilot: L22-S1's dog toy came out
 * unrelated to the bottle it was supposed to ape).
 */
function deltaClause(arch: Archetype, mismatch: boolean, kindB: Case["works"]["accused"]["kind"], subjectA: string): string {
  if (arch === "independent-creation") return ARCHETYPES["independent-creation"].deltaB;
  if (mismatch) {
    return (
      `This exhibit re-renders, in its own medium, the exact subject of this original work: ${subjectA} ` +
      `Keep the original's arrangement, silhouette, and proportions unmistakably recognizable in the new medium.`
    );
  }
  return ARCHETYPES[arch].deltaB;
}

const joinPrompt = (...parts: (string | undefined | "")[]) => parts.filter(Boolean).join(" ");

export function deriveRow(c: Case, level: Level, synopsisIndex: number): SpecRow {
  const rel = exhibitRelation(c);
  const cls = relationClass(rel.structuralShare, rel.reworkMagnitude);
  const classification = classify(c);
  const { clueSource, gate } = classification;
  const archetype = reconcile(classification.archetype, cls);
  const spec = ARCHETYPES[archetype];
  const overlay = c.controllingPrecedentId ? DOCTRINE_OVERLAY[c.controllingPrecedentId] : undefined;
  const bespoke = SUBJECT_OVERRIDE[c.id] ?? BOSS_BESPOKE[c.id];
  const a = c.works.original;
  const b = c.works.accused;
  const mismatch = a.kind !== b.kind;
  // Cross-medium pairs can't be gated by pixel metrics — humans verify those.
  const gateClass = mismatch ? "manual" : GATE_BY_ARCHETYPE[archetype];

  // Seeds: a shared seed holds the pair's structure together (the t2i stand-in for
  // img2img); independent pairs deliberately split.
  const seedPolicy = archetype === "independent-creation" ? "distinct" : "shared";
  const seedA = hashStr(`${c.id}:a`);
  const seedB = seedPolicy === "shared" ? seedA : hashStr(`${c.id}:b`);

  // Anchors: B keeps A's composition and palette by default; a rework keeps the
  // composition but takes a fresh palette (same silhouette, new skin — mirroring
  // deriveAccused in exhibitArt.ts); an independent work shares NOTHING — the pilot
  // proved that reusing A's anchor makes "independent" pairs converge (L8-S44).
  const anchorA = anchorClause(`${c.id}:anchor`);
  const anchorB =
    archetype === "independent-creation"
      ? anchorClause(`${c.id}:indep`)
      : archetype === "transformative-rework"
        ? anchorClause(`${c.id}:rework`, anchorA.composition)
        : anchorA;

  // Pilot lesson: Ideogram has no negative-prompt input, so the standing constraints
  // must travel inside the prompt itself or they never reach the model.
  const constraints = `Constraints: ${NEGATIVE_CONSTRAINTS}`;
  const promptA = joinPrompt(
    subjectClause(c, "original", archetype, bespoke?.a),
    titleClause(bespoke ? bespoke.titleA : a.title, a.kind),
    overlay?.a,
    anchorA.text,
    STYLE_BLOCK,
    constraints,
  );
  const promptB = joinPrompt(
    subjectClause(c, "accused", archetype, bespoke?.b),
    titleClause(bespoke ? bespoke.titleB : b.title, b.kind),
    overlay?.b,
    deltaClause(archetype, mismatch, b.kind, subjectClause(c, "original", archetype, bespoke?.a)),
    anchorB.text,
    STYLE_BLOCK,
    constraints,
  );

  // Diptych: one 2:1 sheet split at the gutter. Only coherent when both panels share
  // a medium and are supposed to relate; independent pairs need genuinely unrelated
  // generations.
  const diptychEligible = !mismatch && archetype !== "independent-creation";
  const diptychPrompt = diptychEligible
    ? joinPrompt(
        `A single flat evidence sheet: two side-by-side panels of equal size separated by a thin plain gutter, no labels or captions — each panel is ${MEDIUM[a.kind].frag}.`,
        `LEFT panel — ${subjectClause(c, "original", archetype, bespoke?.a)}`,
        titleClause(bespoke ? bespoke.titleA : a.title, a.kind),
        overlay?.a,
        `RIGHT panel — ${subjectClause(c, "accused", archetype, bespoke?.b)}`,
        titleClause(bespoke ? bespoke.titleB : b.title, b.kind),
        overlay?.b,
        deltaClause(archetype, mismatch, b.kind, subjectClause(c, "original", archetype, bespoke?.a)).replace(/^This exhibit/, "The right panel").replace(/the counterpart('s)?/g, "the left panel$1"),
        archetype === "transformative-rework"
          ? `The two panels must NOT match in surface: left panel uses the anchor palette; right panel is aggressively re-skinned in a clashing palette (${anchorB.text.replace("Art-direction anchor: ", "").replace(/; composition:.*$/, "")}), its register loud, crude, and unmistakably different in tone.`
          : "",
        anchorA.text,
        STYLE_BLOCK,
        constraints,
      )
    : "";

  const clue = joinPrompt(
    spec.clue,
    overlay?.clue,
    gate && archetype !== "neutral-threshold" ? `NOTE: a threshold gate also fires here (${gate}).` : "",
    archetype === "neutral-threshold" && gate ? `Off-canvas clue: ${gate}.` : "",
  );

  const validation = joinPrompt(
    gateClass === "manual" ? MANUAL_GATE_TEXT : CLASS_GATES[gateClass].text,
    `HUMAN: ${spec.check}`,
    mismatch ? "KIND-MISMATCH: metrics are advisory only — manually confirm the subject carries across media." : "",
  );

  const tier: Tier = /^L[1-6]-/.test(c.id) ? "P0" : c.isBoss ? "P0b" : synopsisIndex < P1_SYNOPSES_PER_MASTER ? "P1" : "P2";

  return {
    case_id: c.id,
    level_id: level.id,
    level_title: level.title,
    regime: c.regime ?? level.regime ?? "copyright",
    era: c.era,
    tier,
    is_boss: Boolean(c.isBoss),
    caption: c.caption,
    intended_ruling: activeRuling(c),
    baseline_ruling: c.baselineRuling,
    decisive_clue_source: clueSource,
    archetype,
    relation_class: cls,
    gate_class: gateClass,
    structural_share: rel.structuralShare,
    rework_magnitude: rel.reworkMagnitude,
    seed_policy: seedPolicy,
    seed_a: seedA,
    seed_b: seedB,
    kind_a: a.kind,
    title_a: a.title,
    caption_a: a.caption,
    year_a: a.year ?? "",
    kind_b: b.kind,
    title_b: b.title,
    caption_b: b.caption,
    year_b: b.year ?? "",
    kind_mismatch: mismatch,
    similarity_spec: joinPrompt(spec.similar, overlay?.a ? `Doctrine: A shows — ${overlay.a}` : ""),
    difference_spec: joinPrompt(spec.differ, overlay?.b ? `Doctrine: B shows — ${overlay.b}` : ""),
    clue_sentence: clue,
    validation_check: validation,
    prompt_a: promptA,
    prompt_b: promptB,
    diptych_prompt: diptychPrompt,
    negative_constraints: NEGATIVE_CONSTRAINTS,
    file_a: `${c.id}-a.webp`,
    file_b: `${c.id}-b.webp`,
  };
}

/** Every case of a level, in synopses-then-boss order, as rows. */
export function deriveLevel(level: Level): SpecRow[] {
  return [...level.synopses.map((s, i) => deriveRow(s, level, i)), deriveRow(level.boss, level, -1)];
}
