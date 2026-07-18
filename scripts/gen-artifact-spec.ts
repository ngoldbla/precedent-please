/**
 * Exhibit-commission spec generator. Emits `docs/exhibit-commission.csv` — one row per
 * case (every drill and boss in the campaign): the paste-able generation brief for
 * Exhibit A and Exhibit B, plus the QA sheet (similarity/difference specs, the
 * playability clue, and the validation gate) that keeps every level playable.
 *
 * Run with vite-node so the master glob registry resolves (same as gen-exhibits.ts):
 *
 *     npx vite-node scripts/gen-artifact-spec.ts
 *
 * Deterministic — regenerate after any content change; CI can diff for drift.
 */

import { writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { LEVELS } from "../src/content/levels";
import { deriveLevel, SpecRow } from "./artifact-spec/derive";

const OUT = resolve("docs/exhibit-commission.csv");

const COLUMNS: (keyof SpecRow)[] = [
  "case_id", "level_id", "level_title", "regime", "era", "tier", "is_boss", "caption",
  "intended_ruling", "baseline_ruling", "decisive_clue_source",
  "archetype", "relation_class", "gate_class", "structural_share", "rework_magnitude",
  "seed_policy", "seed_a", "seed_b",
  "kind_a", "title_a", "caption_a", "year_a",
  "kind_b", "title_b", "caption_b", "year_b", "kind_mismatch",
  "similarity_spec", "difference_spec", "clue_sentence", "validation_check",
  "prompt_a", "prompt_b", "diptych_prompt", "negative_constraints",
  "file_a", "file_b",
];

/** RFC-4180: quote any field containing a comma, quote, or newline; double inner quotes. */
function csvField(v: unknown): string {
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function run() {
  const rows: SpecRow[] = LEVELS.flatMap(deriveLevel);

  // Defensive dedupe by case id (mirrors gen-exhibits.ts).
  const seen = new Set<string>();
  const unique = rows.filter((r) => (seen.has(r.case_id) ? false : (seen.add(r.case_id), true)));

  const body = [
    COLUMNS.join(","),
    ...unique.map((r) => COLUMNS.map((col) => csvField(r[col])).join(",")),
  ].join("\n");

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, body + "\n");

  // Summary: the commission's shape at a glance.
  const count = <K extends keyof SpecRow>(key: K) => {
    const m = new Map<string, number>();
    for (const r of unique) m.set(String(r[key]), (m.get(String(r[key])) ?? 0) + 1);
    return [...m.entries()].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k}=${v}`).join(" ");
  };
  console.log(`Wrote ${unique.length} rows → ${OUT}`);
  console.log(`  tiers:      ${count("tier")}`);
  console.log(`  archetypes: ${count("archetype")}`);
  console.log(`  relation:   ${count("relation_class")}`);
  console.log(`  clue src:   ${count("decisive_clue_source")}`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
