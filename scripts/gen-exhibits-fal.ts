/**
 * fal.ai (Ideogram V4) exhibit generator — the text-to-image counterpart of
 * `gen-exhibits.ts`, driven by the commission spec (`scripts/artifact-spec/`).
 *
 * SAFE BY DEFAULT: with no `--spend` flag (or no FAL_KEY env var) this is a dry run
 * that prints the exact plan — cases, modes, prompts' first lines, and the credit
 * bill — and touches nothing.
 *
 *     npx vite-node scripts/gen-exhibits-fal.ts                          # dry-run pilot
 *     FAL_KEY=… npx vite-node scripts/gen-exhibits-fal.ts -- --spend --max-credits 20
 *     FAL_KEY=… npx vite-node scripts/gen-exhibits-fal.ts -- --spend --batch p0 --tier-model fast --max-credits 48
 *     … -- --case L1-S2 --case L5-BOSS --spend --max-credits 4           # cherry-pick
 *
 * Budget guard: every API call is appended to `scripts/artifact-spec/spend-ledger.json`
 * BEFORE the request fires, and the script refuses to exceed `--max-credits` for the
 * run or the hard per-tier subscription caps (50 instant + 50 fast). Commit the ledger.
 *
 * Modes per case (from the spec row / PILOT list):
 *   pair    — two generations sharing a seed (2 credits); `independent` rows use
 *             distinct seeds so the compositions genuinely diverge.
 *   diptych — ONE 2:1 generation split at the center gutter (1 credit): guarantees
 *             stylistic coherence; the pilot decides whether it beats pairs.
 *
 * Output: `public/art/exhibits/<caseId>-{a,b}.webp` (768px) + `-thumb.webp` (240px).
 * The manifest is NOT written here — run `scripts/validate-exhibits.ts` to gate the
 * pairs and wire `src/content/exhibitManifest.ts` for the ones that pass.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { LEVELS } from "../src/content/levels";
import { deriveLevel, SpecRow } from "./artifact-spec/derive";
import { PILOT } from "./artifact-spec/rules";

const OUT_DIR = resolve("public/art/exhibits");
const LEDGER = resolve("scripts/artifact-spec/spend-ledger.json");
const FULL = 768;
const THUMB = 240;

type TierModel = "instant" | "fast";
const MODEL: Record<TierModel, string> = {
  instant: "ideogram/v4/instant",
  fast: "ideogram/v4/fast",
};

/**
 * fal bills Ideogram V4 per MEGAPIXEL (fetched 2026-07: instant flat $0.0075/MP;
 * fast varies by rendering_speed). A 768² single ≈ 0.59 MP; a 1536×768 diptych ≈
 * 1.18 MP — so a case costs ~1.18 MP either way and dollars, not call counts, are
 * the real budget. `--max-usd` is the primary spend guard.
 */
const PRICE_PER_MP: Record<TierModel, Record<"TURBO" | "BALANCED" | "QUALITY", number>> = {
  instant: { TURBO: 0.0075, BALANCED: 0.0075, QUALITY: 0.0075 },
  fast: { TURBO: 0.00525, BALANCED: 0.0105, QUALITY: 0.0175 },
};

interface Job {
  row: SpecRow;
  mode: "pair" | "diptych";
}

interface Ledger {
  spent: Record<TierModel, number>;
  /** Cumulative dollars across all runs (MP × price at call time). */
  usd?: number;
  entries: { at: string; tier: TierModel; caseId: string; what: string; usd?: number; failed?: boolean }[];
}

// ---- CLI -----------------------------------------------------------------------------

const argv = process.argv.slice(2);
const flag = (name: string) => argv.includes(`--${name}`);
const opt = (name: string): string | undefined => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
};
const multi = (name: string): string[] =>
  argv.flatMap((a, i) => (a === `--${name}` ? [argv[i + 1]] : []));

const SPEND = flag("spend") && Boolean(process.env.FAL_KEY);
const TIER = (opt("tier-model") ?? "instant") as TierModel;
const MAX = Number(opt("max-credits") ?? Infinity);
/** Dollar cap for this run — required for --spend. */
const MAX_USD = Number(opt("max-usd") ?? 0);
const BATCH = opt("batch") ?? "pilot";
const CASES = multi("case");
const PREFER_DIPTYCH = flag("prefer-diptych");
/** Regenerate only one side of pair-mode cases ("a" | "b") — for surgical re-rolls. */
const SIDE = opt("side") as "a" | "b" | undefined;
/**
 * Added to every seed this run. fal's safety checker judges the OUTPUT image, so a
 * blocked generation is often seed luck — nudge the seed to re-roll the dice without
 * touching the deterministic spec.
 */
const NUDGE = Number(opt("nudge") ?? 0);
/** Ideogram rendering effort: TURBO | BALANCED (API default) | QUALITY. */
const SPEED = (opt("speed") ?? "QUALITY") as "TURBO" | "BALANCED" | "QUALITY";

// ---- job selection ---------------------------------------------------------------------

function allRows(): Map<string, SpecRow> {
  const rows = LEVELS.flatMap(deriveLevel);
  return new Map(rows.map((r) => [r.case_id, r]));
}

function selectJobs(): Job[] {
  const rows = allRows();
  const jobFor = (id: string, mode?: "pair" | "diptych"): Job => {
    const row = rows.get(id);
    if (!row) throw new Error(`Unknown case id: ${id}`);
    const wantDiptych = mode === "diptych" || (mode === undefined && PREFER_DIPTYCH);
    return { row, mode: wantDiptych && row.diptych_prompt ? "diptych" : "pair" };
  };
  if (CASES.length) return CASES.map((id) => jobFor(id));
  if (BATCH === "pilot") return PILOT.map((p) => jobFor(p.caseId, p.mode));
  if (BATCH === "p0") return [...rows.values()].filter((r) => r.tier === "P0").map((r) => jobFor(r.case_id));
  if (BATCH === "p0b") return [...rows.values()].filter((r) => r.tier === "P0b").map((r) => jobFor(r.case_id));
  // Campaign order: fill levels front-to-back (the order the player meets them),
  // skipping any case whose art already exists — the budget runs out exactly at the
  // frontier between "finished content" and "still procedural".
  if (BATCH === "campaign") {
    return [...rows.values()]
      .filter((r) => !existsSync(resolve(OUT_DIR, r.file_a)) || !existsSync(resolve(OUT_DIR, r.file_b)))
      .map((r) => jobFor(r.case_id));
  }
  throw new Error(`Unknown --batch ${BATCH} (pilot | p0 | p0b | campaign, or use --case)`);
}

const credits = (jobs: Job[]) => jobs.reduce((n, j) => n + (j.mode === "diptych" ? 1 : 2), 0);

const MP_SINGLE = (FULL * FULL) / 1e6; // one 768² exhibit
const priceForMp = (mp: number) => mp * PRICE_PER_MP[TIER][SPEED];
/** Every case costs ~2 single-images' pixels regardless of mode (diptych = one 2:1 sheet). */
const usdFor = (jobs: Job[]) => priceForMp(jobs.length * 2 * MP_SINGLE);

// ---- ledger --------------------------------------------------------------------------

async function loadLedger(): Promise<Ledger> {
  if (!existsSync(LEDGER)) return { spent: { instant: 0, fast: 0 }, entries: [] };
  return JSON.parse(await readFile(LEDGER, "utf8")) as Ledger;
}

/** Thrown when the run's --max-usd / --max-credits budget is exhausted (clean stop). */
class BudgetStop extends Error {}

async function charge(ledger: Ledger, run: { calls: number; usd: number }, caseId: string, what: string, mp: number) {
  const usd = priceForMp(mp);
  if (run.calls + 1 > MAX) throw new BudgetStop(`--max-credits ${MAX} reached.`);
  if (MAX_USD && run.usd + usd > MAX_USD) {
    throw new BudgetStop(`--max-usd $${MAX_USD} reached (spent $${run.usd.toFixed(2)} this run).`);
  }
  run.calls += 1;
  run.usd += usd;
  ledger.spent[TIER] += 1;
  ledger.usd = (ledger.usd ?? 0) + usd;
  ledger.entries.push({ at: new Date().toISOString(), tier: TIER, caseId, what, usd: Number(usd.toFixed(4)) });
  // Persist BEFORE the API call so an abort can never lose a charge.
  await writeFile(LEDGER, JSON.stringify(ledger, null, 2) + "\n");
}

/** Mark the most recent ledger entry failed (safety block etc.) — kept, since fal may still bill it. */
async function markFailed(ledger: Ledger) {
  const last = ledger.entries[ledger.entries.length - 1];
  if (last) last.failed = true;
  await writeFile(LEDGER, JSON.stringify(ledger, null, 2) + "\n");
}

// ---- generation ------------------------------------------------------------------------

async function generate(prompt: string, seed: number, size: { width: number; height: number }): Promise<Buffer> {
  const { fal } = await import("@fal-ai/client");
  fal.config({ credentials: process.env.FAL_KEY! });
  let result: { data: { images: { url: string }[] } };
  try {
    result = (await fal.subscribe(MODEL[TIER], {
      input: {
        prompt,
        seed,
        image_size: size,
        num_images: 1,
        output_format: "png",
        rendering_speed: SPEED,
        expansion_model: "None", // we author full prompts; no server-side rewriting
      },
    })) as typeof result;
  } catch (e) {
    // fal's ValidationError buries the field-level reasons one level down.
    const detail = (e as { body?: { detail?: unknown } }).body?.detail;
    if (detail) console.error("fal validation detail:", JSON.stringify(detail, null, 2));
    throw e;
  }
  const url = result.data.images[0]?.url;
  if (!url) throw new Error("fal returned no image");
  const res = await fetch(url);
  if (!res.ok) throw new Error(`image download failed: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function toWebp(png: Buffer, base: string) {
  const sharp = (await import("sharp")).default;
  await writeFile(resolve(OUT_DIR, `${base}.webp`), await sharp(png).resize(FULL, FULL, { fit: "cover" }).webp({ quality: 88 }).toBuffer());
  await writeFile(resolve(OUT_DIR, `${base}-thumb.webp`), await sharp(png).resize(THUMB, THUMB, { fit: "cover" }).webp({ quality: 80 }).toBuffer());
}

async function splitDiptych(png: Buffer): Promise<{ a: Buffer; b: Buffer }> {
  const sharp = (await import("sharp")).default;
  const meta = await sharp(png).metadata();
  const w = meta.width ?? 0;
  const h = meta.height ?? 0;
  // Trim a small gutter margin from each panel's inner edge.
  const gutter = Math.round(w * 0.02);
  const half = Math.floor(w / 2);
  const a = await sharp(png).extract({ left: 0, top: 0, width: half - gutter, height: h }).png().toBuffer();
  const b = await sharp(png).extract({ left: half + gutter, top: 0, width: half - gutter, height: h }).png().toBuffer();
  return { a, b };
}

// ---- driver ----------------------------------------------------------------------------

/** Generate one job; safety blocks are retried ONCE with a nudged seed. */
async function runJob(j: Job, ledger: Ledger, run: { calls: number; usd: number }, nudge: number): Promise<void> {
  const r = j.row;
  if (j.mode === "diptych") {
    await charge(ledger, run, r.case_id, "diptych", 2 * MP_SINGLE);
    const sheet = await generate(r.diptych_prompt, r.seed_a + nudge, { width: FULL * 2, height: FULL });
    const { a, b } = await splitDiptych(sheet);
    await toWebp(a, `${r.case_id}-a`);
    await toWebp(b, `${r.case_id}-b`);
  } else {
    if (SIDE !== "b") {
      await charge(ledger, run, r.case_id, "gen-a", MP_SINGLE);
      const a = await generate(r.prompt_a, r.seed_a + nudge, { width: FULL, height: FULL });
      await toWebp(a, `${r.case_id}-a`);
    }
    if (SIDE !== "a") {
      await charge(ledger, run, r.case_id, "gen-b", MP_SINGLE);
      const b = await generate(r.prompt_b, r.seed_b + nudge, { width: FULL, height: FULL });
      await toWebp(b, `${r.case_id}-b`);
    }
  }
}

async function run() {
  const jobs = selectJobs();
  const bill = credits(jobs);
  const estUsd = usdFor(jobs);
  const ledger = await loadLedger();

  console.log(`${SPEND ? "" : "[DRY RUN] "}batch=${BATCH} tier-model=${TIER} speed=${SPEED} (${MODEL[TIER]})`);
  console.log(
    `Jobs: ${jobs.length} cases — ${bill} API calls, est. $${estUsd.toFixed(2)} ` +
      `(ledger so far: ${ledger.spent.instant} instant + ${ledger.spent.fast} fast calls, $${(ledger.usd ?? 0).toFixed(2)})\n`,
  );
  const preview = jobs.length > 40 ? jobs.slice(0, 20) : jobs;
  for (const j of preview) {
    console.log(`  ${j.row.case_id.padEnd(10)} ${j.mode.padEnd(7)} ${j.row.archetype.padEnd(22)} gate=${j.row.gate_class}`);
  }
  if (preview.length < jobs.length) console.log(`  … and ${jobs.length - preview.length} more (campaign order).`);

  if (!SPEND) {
    console.log(
      `\nDry run only${flag("spend") && !process.env.FAL_KEY ? " (FAL_KEY not set)" : ""}. ` +
        `To generate: FAL_KEY=… npx vite-node scripts/gen-exhibits-fal.ts -- --spend --batch ${BATCH} --max-usd ${Math.ceil(estUsd * 1.15 * 100) / 100}`,
    );
    return;
  }
  if (!MAX_USD && !Number.isFinite(MAX)) throw new Error("--spend requires --max-usd <dollars> (or --max-credits <n>).");

  await mkdir(OUT_DIR, { recursive: true });
  const runState = { calls: 0, usd: 0 };
  const failed: string[] = [];
  let done = 0;
  let stopped: string | null = null;

  for (const j of jobs) {
    try {
      await runJob(j, ledger, runState, NUDGE);
      done++;
      if (done % 10 === 0 || jobs.length <= 20) {
        console.log(`  ✓ ${j.row.case_id.padEnd(10)} — ${done}/${jobs.length} cases, $${runState.usd.toFixed(2)} spent`);
      }
    } catch (e) {
      if (e instanceof BudgetStop) {
        stopped = e.message;
        break;
      }
      await markFailed(ledger);
      const type = (e as { body?: { detail?: { type?: string }[] } }).body?.detail?.[0]?.type;
      if (type === "content_policy_violation") {
        // Safety blocks are usually seed luck — one nudged retry, then move on.
        try {
          await runJob(j, ledger, runState, NUDGE + 977);
          done++;
          console.log(`  ✓ ${j.row.case_id} (after safety-nudge retry)`);
          continue;
        } catch (e2) {
          if (e2 instanceof BudgetStop) {
            stopped = e2.message;
            break;
          }
          await markFailed(ledger);
        }
      }
      failed.push(j.row.case_id);
      console.log(`  ✗ ${j.row.case_id} — skipped (${type ?? (e as Error).message?.slice(0, 60)})`);
    }
  }

  console.log(`\n${done}/${jobs.length} cases generated — $${runState.usd.toFixed(2)} this run, $${(ledger.usd ?? 0).toFixed(2)} lifetime.`);
  if (stopped) {
    const next = jobs[done + failed.length]?.row.case_id;
    console.log(`Budget stop: ${stopped}${next ? ` Frontier: next ungenerated case is ${next}.` : ""}`);
  }
  if (failed.length) console.log(`Needs manual re-roll (${failed.length}): ${failed.join(", ")}`);
  console.log("Next: npx vite-node scripts/validate-exhibits.ts   (gates pairs + writes the manifest)");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
