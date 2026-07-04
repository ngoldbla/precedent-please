/**
 * Master registry (docs/CASE_FACTORY.md §5, Stage 5).
 *
 * Collects every `*.master.ts` module in this directory via `import.meta.glob` and
 * exposes their precedents and levels, sorted by `chronoIndex`. This is the seam that
 * keeps masters independent: an author adds one `NN-slug.master.ts` file that
 * `default`-exports a {@link MasterModule}, and it is picked up here with **no edit to
 * any shared file** — so masters can be generated in parallel and merged in any order.
 */

import type { MasterModule, Precedent } from "../authoring";

// Eager glob so the arrays are ready at module-eval time (same as a static import list),
// but without an explicit, merge-conflicting barrel. Empty until master files land.
//
// NOTE for master authors: reference existing rules (baseline grammar, the six built-in
// bosses) by their string `id` only — never value-import `precedents.ts`/`levels.ts`,
// which import THIS module and would form an init cycle (you'd read `undefined`).
const modules = import.meta.glob<{ default: MasterModule }>("./*.master.ts", {
  eager: true,
});

/** Every registered master, in chronological (append) order. */
export const MASTER_MODULES: MasterModule[] = Object.entries(modules)
  // A matched `*.master.ts` with no valid default export is an authoring mistake, not
  // an empty pool — fail loudly so a dropped master can never silently shrink the arc.
  .map(([path, mod]) => {
    const m = mod.default;
    if (!m || typeof m.chronoIndex !== "number" || !m.precedent || !m.level) {
      throw new Error(`Master module ${path} must \`export default\` a MasterModule { chronoIndex, precedent, level }.`);
    }
    return m;
  })
  .sort((a, b) => a.chronoIndex - b.chronoIndex);

/** The Rulebook pages the masters add (their canonized working rules), in chronological order. */
export const MASTER_PRECEDENTS = MASTER_MODULES.map((m) => m.precedent);

/**
 * The baseline grammar pages cross-IP masters ship (docs/CASE_FACTORY.md §3a): each
 * non-copyright regime's always-in-play anchor + threshold-gate pages. Deduped by id so a
 * regime's grammar counts once even if several masters of that regime declare it.
 */
export const MASTER_BASELINE_PRECEDENTS = (() => {
  const seen = new Set<string>();
  const out: Precedent[] = [];
  for (const m of MASTER_MODULES) {
    for (const p of m.baselinePrecedents ?? []) {
      if (seen.has(p.id)) continue;
      seen.add(p.id);
      out.push(p);
    }
  }
  return out;
})();

/** The levels the masters add, in chronological order (appended after the six built-ins). */
export const MASTER_LEVELS = MASTER_MODULES.map((m) => m.level);
