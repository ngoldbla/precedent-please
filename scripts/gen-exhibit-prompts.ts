/**
 * Exhibit diffusion-prompt sheet generator (companion to `gen-exhibits.ts`).
 *
 * Emits a CSV of Krea-2-optimized text-to-image prompts for **Exhibit A** (the
 * original work) and **Exhibit B** (the accused work) of EVERY case in the campaign
 * — drill synopses and bosses alike. Run with vite-node so the master registry's
 * `import.meta.glob` resolves:
 *
 *     npx vite-node scripts/gen-exhibit-prompts.ts
 *
 * Design contract (three hard requirements, enforced for every row):
 *
 *   1. **Krea 2 optimized.** Concise subject-first phrasing, a compact style stack,
 *      and a paired `negative_prompt` column (Krea 2 honors a negative field). No
 *      prompt-weight `(syntax:1.3)` noise — Krea reads natural language best.
 *
 *   2. **Unified with the site brand kit (IBM Carbon) and expressive.** Every prompt
 *      carries the same Carbon style spine — flat vector, geometric, grid-aligned,
 *      hard 0px square corners, generous negative space, the Carbon categorical
 *      palette (hexes pulled straight from `exhibitArt.ts`), studio-even light — plus
 *      an "expressive / bold color-blocking" push so the exhibits read as art, not
 *      wireframes. Matches the desk's Carbon restyle (`src/styles/desk.css`).
 *
 *   3. **No words or letters anywhere.** Each text-bearing medium (code, book, form,
 *      logo, film) is re-expressed as a TEXTLESS visual metaphor, work titles are
 *      never injected, and both an inline clause and the negative prompt forbid text,
 *      letters, numbers, glyphs, and signage. This mirrors the app's own contract:
 *      the DOM composites all real text ON TOP of a text-free image (ART_MANIFEST.md).
 *
 * Exhibit B is authored as a *controlled edit* of A (verbatim copy · transformative
 * rework · independent composition), classified from the SAME `exhibitRelation()` the
 * procedural floor uses — so the on-screen A↔B comparison stays diagnostic (shows
 * similarity, never legality) whether rendered procedurally or from these prompts.
 *
 * WORKFLOW CONTRACT (img2img — the B prompt references "Exhibit A" by design):
 *   Exhibit A:  text-to-image(prompt_A, seed)
 *   Exhibit B:  img2img(init=Exhibit A, prompt_B, strength=edit_strength, seed)
 * A's rendered image is fed back in as B's init image, so B's "duplicate of Exhibit A"
 * clause resolves against real pixels and `edit_strength` is the denoise strength. The
 * `seed` column is shared across a case's A and B rows so the pair stays locked; run B
 * as standalone text-to-image and the A-reference is a dangling one (use img2img). This
 * is exactly the pipeline in `scripts/gen-exhibits.ts` (generate A, then edit → B).
 *
 * Pure/reporting: reads authored data, writes one CSV. Never calls an image API.
 */

import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { LEVELS } from "../src/content/levels";
import type { Case, Exhibit } from "../src/engine/types";
import { exhibitRelation } from "../src/desk/exhibitArt";

const OUT = resolve("docs/exhibit-prompts.csv");

// ---------------------------------------------------------------------------
// Brand spine — IBM Carbon, lifted from the codebase so the sheet can never
// drift from the site. Palette = exhibitArt.ts PALETTE; ground = desk.css tokens.
// ---------------------------------------------------------------------------

/** Carbon categorical palette (verbatim from src/desk/exhibitArt.ts). */
const CARBON =
  "IBM Carbon palette of ultramarine blue, royal purple, cyan, deep teal, " +
  "magenta, coral red, and emerald green";

/** The shared Carbon style stack every prompt ends with — brand-unified + expressive. */
const CARBON_STYLE =
  "flat vector illustration in the IBM Carbon design language, geometric minimalism, " +
  "strict grid alignment, precise straight edges, hard square 0px corners, " +
  "generous negative space on a clean light grey studio ground, " +
  `expressive bold color blocking drawn from an ${CARBON}, ` +
  "high contrast, confident editorial-infographic composition, evidence-exhibit framing, " +
  "centered, flat even studio lighting, crisp and clean, no gradients, no drop shadows";

/** Inline no-text clause — belt to the negative prompt's braces. */
const NO_TEXT =
  "completely free of any text, letters, words, numbers, captions, labels, signage, " +
  "typography, glyphs, or writing of any kind";

/** Negative prompt — Krea 2 honors this field; text-suppression is the priority. */
const NEGATIVE =
  "text, letters, words, numbers, digits, typography, captions, labels, titles, " +
  "signage, watermark, signature, writing, glyphs, alphabet, characters, subtitles, " +
  "rounded corners, bevel, 3d, glossy, skeuomorphism, gradient, drop shadow, clutter, " +
  "noise, grain, blur, lowres, jpeg artifacts, extra limbs, deformed";

// ---------------------------------------------------------------------------
// Medium → TEXTLESS Carbon subject. No work titles, ever (they'd invite letters).
// ---------------------------------------------------------------------------

const SUBJECT: Record<Exhibit["kind"], string> = {
  album:
    "a square album-cover artwork built from bold overlapping concentric circles and " +
    "geometric shapes as flat color fields, purely abstract",
  code:
    "an abstract code-editor panel on a deep charcoal screen: neat rows of short " +
    "horizontal indented color bars standing in for syntax-highlighted lines, every " +
    "glyph removed so nothing is legible",
  book:
    "an open printed page reduced to pure horizontal rule-lines and empty margin " +
    "blocks arranged in columns, all lettering stripped away",
  photo:
    "a stylized portrait reduced to clean geometric planes and flat color blocking, " +
    "faceless and abstract, a single figure filling the frame",
  sculpture:
    "a minimal three-dimensional object, a clean matte studio product form of stacked " +
    "geometric volumes on a plain plinth",
  film:
    "a widescreen cinematic still, a flat-color letterboxed scene with faceless " +
    "silhouettes staged in depth",
  logo:
    "a single bold abstract geometric emblem, one crisp mark of pure interlocking " +
    "shapes centered on an empty field",
  form:
    "a blank administrative document reduced to a grid of empty rectangular input " +
    "fields, rule-lines, and a vacant seal circle, no writing",
};

/** A short human label for the medium column (diagnostic only). */
const MEDIUM_LABEL: Record<Exhibit["kind"], string> = {
  album: "album cover",
  code: "source-code screen",
  book: "printed page",
  photo: "portrait",
  sculpture: "object / product",
  film: "film still",
  logo: "logo / mark",
  form: "form document",
};

// ---------------------------------------------------------------------------
// Prompt builders.
// ---------------------------------------------------------------------------

/** Exhibit A — a self-contained Krea-2 prompt for the original work. */
function promptA(ex: Exhibit): string {
  return `${SUBJECT[ex.kind]}, ${NO_TEXT}, ${CARBON_STYLE}.`;
}

type RelationClass = "verbatim-copy" | "transformative-rework" | "independent" | "partial-edit";

/** Classify the A→B relationship from the same signal the procedural floor uses. */
function classify(c: Case): RelationClass {
  const { structuralShare, reworkMagnitude } = exhibitRelation(c);
  if (structuralShare < 0.3) return "independent";
  if (reworkMagnitude <= 0.2) return "verbatim-copy";
  if (reworkMagnitude >= 0.7) return "transformative-rework";
  return "partial-edit";
}

/** How B reads relative to A, in words the model can act on. */
const RELATION_PHRASE: Record<RelationClass, string> = {
  "verbatim-copy":
    "a near-verbatim duplicate of Exhibit A: the identical composition, silhouette, " +
    "and palette, only trivially altered",
  "transformative-rework":
    "the same underlying composition and silhouette as Exhibit A but boldly reworked " +
    "— recolored into a contrasting Carbon palette and re-textured with a new surface " +
    "treatment (hatching, halftone, or posterization)",
  "partial-edit":
    "the same composition as Exhibit A with a partially shifted Carbon palette and a " +
    "moderately altered surface texture",
  independent:
    "an independently arranged composition only loosely resembling Exhibit A: a " +
    "different geometric layout in the same medium and Carbon style",
};

/**
 * img2img edit strength for deriving B from A — identical formula to gen-exhibits.ts
 * so the two pipelines agree on how far B drifts from A.
 */
function editStrength(c: Case): number {
  const { structuralShare, reworkMagnitude } = exhibitRelation(c);
  const s = 0.15 + 0.45 * reworkMagnitude + 0.55 * (1 - structuralShare);
  return Math.max(0.12, Math.min(0.9, s));
}

/** Exhibit B — self-contained (works as text-to-image) AND carries the A-relation. */
function promptB(c: Case): string {
  const ex = c.works.accused;
  const rel = classify(c);
  return (
    `${SUBJECT[ex.kind]}, rendered as ${RELATION_PHRASE[rel]}, ${NO_TEXT}, ${CARBON_STYLE}.`
  );
}

// ---------------------------------------------------------------------------
// CSV assembly.
// ---------------------------------------------------------------------------

/** RFC-4180 field quoting. */
function q(v: string | number): string {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/**
 * FNV-1a over the case id → a stable 32-bit seed, shared by the case's A and B rows so
 * the img2img pair stays locked. Same hash the procedural floor seeds from
 * (`exhibitArt.ts` `hashStr`), kept local so the sheet has no runtime state dep.
 */
function seedFor(id: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function allCases(): Case[] {
  const seen = new Set<string>();
  return LEVELS.flatMap((l) => [...l.synopses, l.boss]).filter((c) => {
    if (seen.has(c.id)) return false;
    seen.add(c.id);
    return true;
  });
}

const HEADER = [
  "case_id",
  "caption",
  "era",
  "exhibit",
  "role",
  "medium",
  "relation_to_A",
  "seed",
  "edit_strength",
  "prompt",
  "negative_prompt",
];

async function run() {
  const rows: string[] = [HEADER.map(q).join(",")];
  const cases = allCases();

  for (const c of cases) {
    const rel = classify(c);
    const strength = editStrength(c);
    const seed = seedFor(c.id); // shared across A and B so the img2img pair stays locked

    // Exhibit A (original).
    rows.push(
      [
        c.id,
        c.caption,
        c.era,
        "A",
        "original",
        MEDIUM_LABEL[c.works.original.kind],
        "—",
        seed,
        "—",
        promptA(c.works.original),
        NEGATIVE,
      ].map(q).join(","),
    );

    // Exhibit B (accused — a controlled img2img edit of A, same seed).
    rows.push(
      [
        c.id,
        c.caption,
        c.era,
        "B",
        "accused",
        MEDIUM_LABEL[c.works.accused.kind],
        rel,
        seed,
        strength.toFixed(2),
        promptB(c),
        NEGATIVE,
      ].map(q).join(","),
    );
  }

  await writeFile(OUT, rows.join("\n") + "\n", "utf8");
  console.log(`Wrote ${cases.length} cases (${cases.length * 2} prompts) → ${OUT}`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
