/**
 * Procedural exhibit art — the "something to look at" floor (critique.md B1).
 *
 * Every case renders a real Exhibit A / Exhibit B pair whose *visual relationship*
 * is diagnostic, driven entirely from data the case already carries:
 *
 *   - **structuralShare** — how much the accused keeps the original's composition.
 *     Low when the accused was independently created (`accusedPredatesOriginal`);
 *     high otherwise → a shared silhouette reads as "the same underlying work".
 *   - **reworkMagnitude** — how much the accused alters the surface (palette/texture).
 *     Low (verbatim copy) when a lot / the heart / a market substitute was taken;
 *     high (reworked) when the use is transformative.
 *
 * Three legible states fall out: **shared structure + shared surface = copy**,
 * **shared structure + diverged surface = reworked**, **diverged structure =
 * independent**. Parody and satire produce the *same* picture (shared structure,
 * diverged surface) — the art shows similarity, never legality, so the Rulebook and
 * the narrowing precedent still decide (DESIGN.md §4/§5.2). The image is fixed; only
 * the law moves.
 *
 * Deterministic: seeded from `case.id` via FNV-1a → mulberry32 (no `Math.random` /
 * `Date`), the same stance as the docket's `seededShuffle`, so daily seeds stay
 * shareable. The rendering lives in `ExhibitScene.tsx`; this module is pure data.
 */

import type { Case, Exhibit } from "../engine/types";
import { EXHIBIT_ART } from "../content/exhibitManifest";
import { MOTIF } from "./motif";

export type Role = "original" | "accused";

/** The diagnostic A→B relationship, both in [0,1]. */
export interface Relation {
  /** 1 = accused keeps the original's silhouette; 0 = an unrelated composition. */
  structuralShare: number;
  /** 0 = verbatim surface; 1 = fully recoloured / re-textured. */
  reworkMagnitude: number;
}

// ---- seeded PRNG (mirrors useCampaign.ts, kept local so art has no state dep) ----

/** FNV-1a over a string → 32-bit seed. */
function hashStr(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32 — tiny deterministic PRNG (seed in, uniform [0,1) out). */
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

/**
 * Derive the A→B relationship from whatever the case authored — copyright `factors`,
 * cross-IP `factorChips` (by valence balance), or bare threshold predicates. Regime
 * agnostic on purpose: every division gets the same diagnostic grammar.
 */
export function exhibitRelation(c: Case): Relation {
  // Independent creation (the accused predates the "original") = an unrelated work.
  const structuralShare = c.accusedPredatesOriginal ? 0.15 : 0.9;

  let reworkMagnitude = 0.35; // neutral default for pure-threshold cases
  if (c.factors) {
    const f = c.factors;
    if (f.purpose.transformative) reworkMagnitude = 0.85;
    else if ((f.amount.substantial && f.amount.heart) || f.market.substitutes) reworkMagnitude = 0.1;
    else reworkMagnitude = 0.4;
  } else if (c.factorChips && c.factorChips.length) {
    // Lean on the decisive chips when authored, else weigh them all.
    const keys = c.decisiveFactorKeys;
    const chips = keys?.length ? c.factorChips.filter((ch) => keys.includes(ch.key)) : c.factorChips;
    const pool = chips.length ? chips : c.factorChips;
    const defense = pool.filter((ch) => ch.valence === "favors-defense").length;
    // More defense (reinterpreted / authorized / independent) → more reworked surface.
    reworkMagnitude = 0.1 + 0.8 * (defense / pool.length);
  }
  return { structuralShare, reworkMagnitude };
}

// ---- composition model (rendered by ExhibitScene) --------------------------------

/** Which of the two visual grammars a `kind` renders in. */
export type Layout = "canvas" | "lines";

const LAYOUT: Record<Exhibit["kind"], Layout> = {
  code: "lines",
  book: "lines",
  form: "lines",
  album: "canvas",
  photo: "canvas",
  sculpture: "canvas",
  film: "canvas",
  logo: "canvas",
};

/** A curated, muted-but-distinct palette (IBM Carbon categorical family). */
const PALETTE = [
  "#0f62fe", "#6929c4", "#1192e8", "#005d5d",
  "#9f1853", "#fa4d56", "#198038", "#b28600",
  "#8a3800", "#a56eff", "#012749", "#009d9a",
];

/** One filled cell / bar. `texture` is the grayscale-safe rework channel. */
export interface Mark {
  on: boolean;
  color: string;
  texture: 0 | 1 | 2; // 0 solid · 1 hatch · 2 dots
  /** lines layout: fractional indent + length; ignored by canvas. */
  indent: number;
  len: number;
}

export interface Composition {
  layout: Layout;
  glyph: string;
  /** grid dimension for canvas (n×n); row count for lines. */
  n: number;
  marks: Mark[];
  /** dark "screen" background for code, else paper. */
  dark: boolean;
  accent: string;
}

function pickPalette(rnd: () => number, count: number): string[] {
  const pool = [...PALETTE];
  const out: string[] = [];
  for (let i = 0; i < count && pool.length; i++) {
    out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  }
  return out;
}

/** Build the *original* composition for a work `kind`, seeded from the case. */
function buildOriginal(seed: number, kind: Exhibit["kind"]): Composition {
  const rnd = mulberry32(seed);
  const layout = LAYOUT[kind];
  const dark = kind === "code";
  const palette = pickPalette(rnd, 3);
  const accent = palette[0];
  const n = layout === "canvas" ? 5 : 7;
  const marks: Mark[] = [];
  const count = layout === "canvas" ? n * n : n;
  for (let i = 0; i < count; i++) {
    const on = layout === "canvas" ? rnd() < 0.55 : true;
    marks.push({
      on,
      color: palette[Math.floor(rnd() * palette.length)],
      texture: 0,
      indent: layout === "lines" ? Math.floor(rnd() * 3) / 6 : 0, // 0, 1/6, 2/6
      len: layout === "lines" ? 0.4 + rnd() * 0.55 : 0,
    });
  }
  return { layout, glyph: MOTIF[kind], n, marks, dark, accent };
}

/**
 * Derive the *accused* from the original: toggle a `(1-structuralShare)` share of the
 * composition (silhouette drift), then recolour / re-texture a `reworkMagnitude` share
 * (surface drift). Both channels are deterministic off the accused seed.
 */
function deriveAccused(orig: Composition, seed: number, rel: Relation): Composition {
  const rnd = mulberry32(seed);
  const rework = pickPalette(rnd, 3);
  const count = orig.marks.length;
  const divergeStructure = Math.round((1 - rel.structuralShare) * count);
  // Fisher-Yates so "which cells diverge" is deterministic across JS engines.
  const order = orig.marks.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const flipped = new Set(order.slice(0, divergeStructure));

  const marks: Mark[] = orig.marks.map((m, i) => {
    let { on, color, texture, indent, len } = m;
    if (flipped.has(i)) {
      // Structural divergence: a genuinely different cell/bar.
      on = orig.layout === "canvas" ? !on : on;
      color = rework[Math.floor(rnd() * rework.length)];
      texture = (Math.floor(rnd() * 3) as 0 | 1 | 2);
      indent = orig.layout === "lines" ? Math.floor(rnd() * 3) / 6 : indent;
      len = orig.layout === "lines" ? 0.4 + rnd() * 0.55 : len;
    } else if (rnd() < rel.reworkMagnitude) {
      // Surface rework: same shape, new skin (colour + texture both move).
      color = rework[Math.floor(rnd() * rework.length)];
      texture = (((texture + 1 + Math.floor(rnd() * 2)) % 3) as 0 | 1 | 2);
    }
    return { on, color, texture, indent, len };
  });
  return { ...orig, marks, accent: rework[0] };
}

/** The composition for one side of a case, ready to render. */
export function composition(c: Case, role: Role): Composition {
  const kind = c.works[role].kind;
  const orig = buildOriginal(hashStr(`${c.id}:orig`), kind);
  if (role === "original") return orig;
  return deriveAccused(orig, hashStr(`${c.id}:acc`), exhibitRelation(c));
}

// ---- three-tier resolution (baked → procedural) ----------------------------------

export interface BakedArt {
  full: string;
  thumb: string;
}

/**
 * Resolve baked art for one side of a case, if any has been generated (Tier 1/2).
 * An explicit `exhibit.art` key wins; else the generated manifest; else `null` and
 * the caller renders the procedural floor.
 */
export function bakedArt(c: Case, role: Role): BakedArt | null {
  const key = c.works[role].art ?? EXHIBIT_ART[c.id]?.[role === "original" ? "a" : "b"];
  if (!key) return null;
  const base = `art/exhibits/${key}`;
  return { full: `${base}.webp`, thumb: `${base}-thumb.webp` };
}
