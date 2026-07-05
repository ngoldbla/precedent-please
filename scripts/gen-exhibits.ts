/**
 * Baked exhibit-art pipeline (critique.md B1, Tier 1/2). Build-time only.
 *
 * Run with vite-node so `import.meta.glob` (the master registry) resolves:
 *
 *     IMAGE_API_KEY=… npx vite-node scripts/gen-exhibits.ts
 *
 * For every drill/boss case it generates **Exhibit A** from the case's plot, then
 * derives **Exhibit B as a *controlled edit* of A** (img2img) whose strength comes
 * from `exhibitRelation` — so the on-screen comparison stays diagnostic (verbatim ≈
 * copy · palette-edit ≈ transformative · recomposed ≈ independent), never two
 * unrelated pictures. Output lands in `public/art/exhibits/` and the generated
 * `src/content/exhibitManifest.ts` maps `case.id → { a, b }`.
 *
 * Determinism note: the *app* never calls this. It ships frozen, committed assets,
 * so daily-docket seeds stay shareable. A case with no asset simply renders the
 * procedural floor (`src/desk/exhibitArt.ts`) — this pipeline is purely additive.
 *
 * Bosses/hero cases: author `works.original.art` / `works.accused.art` by hand (or
 * curate the generated output) and they are left untouched here (Tier 2).
 *
 * The image backend is intentionally pluggable — provider choice is left to the
 * operator. Implement `ImageBackend` against your API and wire it in `makeBackend`.
 */

import { writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { LEVELS } from "../src/content/levels";
import type { Case, Exhibit } from "../src/engine/types";
import { exhibitRelation } from "../src/desk/exhibitArt";

const OUT_DIR = resolve("public/art/exhibits");
const MANIFEST = resolve("src/content/exhibitManifest.ts");
const FULL = 768;
const THUMB = 240;

// ---- image backend (implement against your provider) -----------------------------

interface ImageBackend {
  /** Text-to-image for Exhibit A. Returns encoded bytes (webp preferred). */
  generate(prompt: string, size: number): Promise<Uint8Array>;
  /** img2img for Exhibit B: edit `base` toward `prompt`, `strength` in [0,1]. */
  edit(base: Uint8Array, prompt: string, strength: number, size: number): Promise<Uint8Array>;
}

function makeBackend(): ImageBackend {
  const key = process.env.IMAGE_API_KEY;
  if (!key) {
    // Dry run: describe the plan, touch nothing. Safe to run for inspection.
    const stub = async (): Promise<Uint8Array> => {
      throw new Error("IMAGE_API_KEY not set — dry run only (no images written).");
    };
    return { generate: stub, edit: stub };
  }
  throw new Error(
    "Wire makeBackend() to your image provider (generate + img2img edit) before running with a key.",
  );
}

// ---- prompt + strength derivation ------------------------------------------------

/** A plain, litigation-neutral prompt for one work from the case plot. */
function promptFor(c: Case, ex: Exhibit): string {
  const medium: Record<Exhibit["kind"], string> = {
    album: "album cover artwork",
    code: "screenshot of source code on a screen",
    book: "printed book page",
    photo: "photograph",
    sculpture: "product / object design",
    film: "film still",
    logo: "logo / graphic mark",
    form: "printed form document",
  };
  return [
    `Flat, evidence-exhibit style ${medium[ex.kind]}.`,
    ex.title && `Titled "${ex.title}".`,
    ex.caption,
    c.summary,
    "Neutral studio lighting, plain background, no text overlays.",
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * img2img strength for deriving B from A. Copy → gentle edit (stays verbatim);
 * transformative → recolour/restyle; independent → recompose. Mirrors the procedural
 * grammar so baked and procedural cases read the same.
 */
function editStrength(c: Case): number {
  const { structuralShare, reworkMagnitude } = exhibitRelation(c);
  const s = 0.15 + 0.45 * reworkMagnitude + 0.55 * (1 - structuralShare);
  return Math.max(0.12, Math.min(0.9, s));
}

// ---- driver ----------------------------------------------------------------------

function allCases(): Case[] {
  // LEVELS already appends MASTER_LEVELS (see src/content/levels.ts), so iterate it
  // alone; dedupe by id defensively so a case is never generated twice.
  const seen = new Set<string>();
  return LEVELS.flatMap((l) => [...l.synopses, l.boss]).filter((c) => {
    if (seen.has(c.id)) return false;
    seen.add(c.id);
    return true;
  });
}

/** Skip cases whose exhibits are already hand-authored (Tier 2 bespoke). */
function isAuthored(c: Case): boolean {
  return Boolean(c.works.original.art || c.works.accused.art);
}

async function run() {
  const backend = makeBackend();
  const dry = !process.env.IMAGE_API_KEY;
  await mkdir(OUT_DIR, { recursive: true });

  const manifest: Record<string, { a: string; b: string }> = {};
  const cases = allCases().filter((c) => !isAuthored(c));
  console.log(`${dry ? "[dry run] " : ""}${cases.length} cases to generate.`);

  for (const c of cases) {
    const strength = editStrength(c);
    if (dry) {
      console.log(`  ${c.id.padEnd(10)} edit-strength ${strength.toFixed(2)}  (${c.works.original.kind})`);
      continue;
    }
    const aFull = await backend.generate(promptFor(c, c.works.original), FULL);
    const bFull = await backend.edit(aFull, promptFor(c, c.works.accused), strength, FULL);
    const aThumb = await backend.generate(promptFor(c, c.works.original), THUMB);
    const bThumb = await backend.edit(aThumb, promptFor(c, c.works.accused), strength, THUMB);
    await writeFile(resolve(OUT_DIR, `${c.id}-a.webp`), aFull);
    await writeFile(resolve(OUT_DIR, `${c.id}-b.webp`), bFull);
    await writeFile(resolve(OUT_DIR, `${c.id}-a-thumb.webp`), aThumb);
    await writeFile(resolve(OUT_DIR, `${c.id}-b-thumb.webp`), bThumb);
    manifest[c.id] = { a: `${c.id}-a`, b: `${c.id}-b` };
    console.log(`  ✓ ${c.id}`);
  }

  if (!dry) {
    const body =
      `/** GENERATED by scripts/gen-exhibits.ts — do not edit by hand. */\n\n` +
      `export interface ExhibitArtEntry { a: string; b: string; }\n\n` +
      `export const EXHIBIT_ART: Record<string, ExhibitArtEntry> = ${JSON.stringify(manifest, null, 2)};\n`;
    await writeFile(MANIFEST, body);
    console.log(`Wrote ${Object.keys(manifest).length} manifest entries → ${MANIFEST}`);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
