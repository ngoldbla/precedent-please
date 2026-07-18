/**
 * The playability gate for baked exhibit art.
 *
 * For every case with generated images in `public/art/exhibits/`, verifies that the
 * A/B pair actually delivers the visual relationship its spec row promises — copy
 * pairs must read near-identical, reworked pairs must share structure but not surface,
 * independent pairs must NOT match — then (re)writes `src/content/exhibitManifest.ts`
 * with exactly the pairs that pass. A pair that fails its gate keeps falling back to
 * the procedural floor, so a bad generation can never mislead a player.
 *
 *     npx vite-node scripts/validate-exhibits.ts                  # report + manifest
 *     npx vite-node scripts/validate-exhibits.ts -- --accept-manual   # also wire gate=manual pairs
 *     … -- --accept L13-BOSS --accept L2-S1    # wire specific human-approved pairs,
 *                                              # overriding their metric verdict
 *
 * Exit code 1 if any AUTO gate fails (CI-friendly). `manual`-gate pairs (cross-medium,
 * fragment, patent-schematic) never fail automatically — they print their metrics and
 * are wired only with `--accept-manual` after human review (see docs/EXHIBIT_COMMISSION.md
 * for the human checklist: no baked UI text, no verdict symbolism, thumb legibility).
 *
 * Metrics (all on sharp raw pixels, no native deps beyond sharp):
 *   dHash     — 64-bit gradient hash on 9×8 luma; Hamming distance 0..64.
 *   hueDist   — total-variation distance between 24-bin, saturation-weighted hue
 *               histograms, 0..1 (the "new skin" channel).
 *   structSim — Pearson correlation of 32×32 luma, clamped to 0..1 (the "same
 *               silhouette" channel).
 * Thresholds live in scripts/artifact-spec/rules.ts (CLASS_GATES) — calibrate there.
 */

import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { LEVELS } from "../src/content/levels";
import { deriveLevel, SpecRow } from "./artifact-spec/derive";
import { CLASS_GATES } from "./artifact-spec/rules";

const ART_DIR = resolve("public/art/exhibits");
const MANIFEST = resolve("src/content/exhibitManifest.ts");
const ACCEPT_MANUAL = process.argv.includes("--accept-manual");
/** Case ids a human has approved by eye — wired regardless of their metric verdict. */
const ACCEPTED = new Set(process.argv.flatMap((a, i) => (a === "--accept" ? [process.argv[i + 1]] : [])));

// ---- metrics ---------------------------------------------------------------------------

async function luma(file: string, w: number, h: number): Promise<Float64Array> {
  const sharp = (await import("sharp")).default;
  const raw = await sharp(file).resize(w, h, { fit: "fill" }).grayscale().raw().toBuffer();
  return Float64Array.from(raw);
}

async function dHash(file: string): Promise<bigint> {
  const px = await luma(file, 9, 8);
  let bits = 0n;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      bits = (bits << 1n) | (px[y * 9 + x] < px[y * 9 + x + 1] ? 1n : 0n);
    }
  }
  return bits;
}

function hamming(a: bigint, b: bigint): number {
  let x = a ^ b;
  let n = 0;
  while (x) {
    n += Number(x & 1n);
    x >>= 1n;
  }
  return n;
}

async function hueHist(file: string): Promise<Float64Array> {
  const sharp = (await import("sharp")).default;
  const raw = await sharp(file).resize(64, 64, { fit: "fill" }).removeAlpha().raw().toBuffer();
  const bins = new Float64Array(24);
  let total = 0;
  for (let i = 0; i < raw.length; i += 3) {
    const r = raw[i] / 255, g = raw[i + 1] / 255, b = raw[i + 2] / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    if (d < 1e-6) continue; // gray carries no hue
    let hue =
      max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    const weight = d * max; // saturation × value: vivid pixels dominate
    bins[Math.min(23, Math.floor((hue / 6) * 24))] += weight;
    total += weight;
  }
  if (total > 0) for (let i = 0; i < 24; i++) bins[i] /= total;
  return bins;
}

function tvDistance(a: Float64Array, b: Float64Array): number {
  let d = 0;
  for (let i = 0; i < a.length; i++) d += Math.abs(a[i] - b[i]);
  return d / 2;
}

async function structSim(fileA: string, fileB: string): Promise<number> {
  const [a, b] = await Promise.all([luma(fileA, 32, 32), luma(fileB, 32, 32)]);
  const mean = (v: Float64Array) => v.reduce((s, x) => s + x, 0) / v.length;
  const ma = mean(a), mb = mean(b);
  let cov = 0, va = 0, vb = 0;
  for (let i = 0; i < a.length; i++) {
    cov += (a[i] - ma) * (b[i] - mb);
    va += (a[i] - ma) ** 2;
    vb += (b[i] - mb) ** 2;
  }
  const denom = Math.sqrt(va * vb);
  return denom < 1e-9 ? 0 : Math.max(0, cov / denom);
}

async function formatOk(file: string, minSize: number): Promise<string | null> {
  const buf = await readFile(file);
  if (buf.subarray(0, 4).toString("ascii") !== "RIFF" || buf.subarray(8, 12).toString("ascii") !== "WEBP") {
    return "not a WebP file";
  }
  const sharp = (await import("sharp")).default;
  const meta = await sharp(file).metadata();
  if ((meta.width ?? 0) < minSize) return `width ${meta.width} < ${minSize}`;
  return null;
}

// ---- gate ------------------------------------------------------------------------------

interface Verdict {
  row: SpecRow;
  status: "pass" | "fail" | "manual" | "missing-thumb" | "bad-format";
  detail: string;
}

async function judge(row: SpecRow): Promise<Verdict | null> {
  const fa = resolve(ART_DIR, row.file_a);
  const fb = resolve(ART_DIR, row.file_b);
  if (!existsSync(fa) || !existsSync(fb)) return null; // not generated yet — floor renders
  for (const [f, label] of [[fa, "A"], [fb, "B"]] as const) {
    const err = await formatOk(f, 720);
    if (err) return { row, status: "bad-format", detail: `exhibit ${label}: ${err}` };
    const thumb = f.replace(/\.webp$/, "-thumb.webp");
    if (!existsSync(thumb)) return { row, status: "missing-thumb", detail: `exhibit ${label}: no thumb` };
  }

  const [ha, hb] = await Promise.all([dHash(fa), dHash(fb)]);
  const dh = hamming(ha, hb);
  const hue = tvDistance(await hueHist(fa), await hueHist(fb));
  const ss = await structSim(fa, fb);
  const metrics = `dHash=${dh} hue=${hue.toFixed(2)} struct=${ss.toFixed(2)}`;

  if (row.gate_class === "manual") {
    return { row, status: "manual", detail: `${metrics} — human review required (${row.archetype})` };
  }
  const g = CLASS_GATES[row.gate_class];
  const fails: string[] = [];
  if (g.dHashMax !== undefined && dh > g.dHashMax) fails.push(`dHash ${dh} > ${g.dHashMax}`);
  if (g.dHashMin !== undefined && dh < g.dHashMin) fails.push(`dHash ${dh} < ${g.dHashMin}`);
  if (g.hueMax !== undefined && hue > g.hueMax) fails.push(`hue ${hue.toFixed(2)} > ${g.hueMax}`);
  if (g.hueMin !== undefined && hue < g.hueMin) fails.push(`hue ${hue.toFixed(2)} < ${g.hueMin}`);
  if (g.structMin !== undefined && ss < g.structMin) fails.push(`struct ${ss.toFixed(2)} < ${g.structMin}`);
  if (g.structMax !== undefined && ss > g.structMax) fails.push(`struct ${ss.toFixed(2)} > ${g.structMax}`);
  return fails.length
    ? { row, status: "fail", detail: `${metrics} — ${fails.join("; ")}` }
    : { row, status: "pass", detail: metrics };
}

// ---- driver ----------------------------------------------------------------------------

async function run() {
  const rows = LEVELS.flatMap(deriveLevel);
  const verdicts = (await Promise.all(rows.map(judge))).filter((v): v is Verdict => v !== null);

  if (!verdicts.length) {
    console.log("No generated exhibits found in public/art/exhibits — nothing to validate.");
    return;
  }

  const wired: Record<string, { a: string; b: string }> = {};
  let failed = 0;
  for (const v of verdicts) {
    const accepted = ACCEPTED.has(v.row.case_id);
    const mark = v.status === "pass" ? "✓" : v.status === "manual" ? "◔" : "✗";
    console.log(
      `${mark} ${v.row.case_id.padEnd(10)} [${v.row.gate_class.padEnd(11)}] ${v.status.padEnd(9)} ${v.detail}${accepted ? "  ← human-accepted" : ""}`,
    );
    if (v.status === "pass" || accepted || (v.status === "manual" && ACCEPT_MANUAL)) {
      wired[v.row.case_id] = { a: `${v.row.case_id}-a`, b: `${v.row.case_id}-b` };
    } else if (v.status === "fail" || v.status === "bad-format" || v.status === "missing-thumb") {
      failed++;
    }
  }

  const body =
    `/** GENERATED by scripts/validate-exhibits.ts — do not edit by hand. */\n\n` +
    `export interface ExhibitArtEntry {\n  /** asset key for Exhibit A (the original work). */\n  a: string;\n` +
    `  /** asset key for Exhibit B (the accused work). */\n  b: string;\n}\n\n` +
    `export const EXHIBIT_ART: Record<string, ExhibitArtEntry> = ${JSON.stringify(wired, null, 2)};\n`;
  await writeFile(MANIFEST, body);

  const manual = verdicts.filter((v) => v.status === "manual").length;
  console.log(
    `\n${verdicts.length} pairs checked: ${Object.keys(wired).length} wired into the manifest, ` +
      `${failed} failed, ${manual} awaiting human review${manual && !ACCEPT_MANUAL ? " (re-run with --accept-manual to wire them)" : ""}.`,
  );
  if (failed) process.exit(1);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
