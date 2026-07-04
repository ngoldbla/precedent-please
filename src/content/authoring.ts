/**
 * Shared authoring kit for master modules (docs/CASE_FACTORY.md §5, docs/CASE_TEMPLATE.md).
 *
 * A "master" is one chronological level = one doctrine = one boss, plus a pool of
 * fictional drills. Each master lives in its own self-contained file under
 * `src/content/masters/*.master.ts` and `default`-exports a {@link MasterModule};
 * the glob registry (`masters/registry.ts`) collects them, sorts by `chronoIndex`,
 * and appends them to `PRECEDENTS` / `LEVELS`. Because every master is one file with
 * no shared edits, masters are authored and merged independently.
 *
 * These presets are the same ones `levels.ts` uses for the six built-in levels, so
 * generated pools render identically to the hand-authored campaign.
 */

import type { Case, Factors, Level, Precedent, Registration, Ruling } from "../engine/types";

/** Clean threshold predicates — a real merits fight, no DISMISS gate. Spread onto a Case. */
export const clean = {
  copyrightable: true,
  inPublicDomain: false,
  ownershipValid: true,
  accusedPredatesOriginal: false,
  wrongBodyOfLaw: false,
} as const;

/** A registration certificate exhibit. Pass `valid = false` for a forged-seal DISMISS. */
export const reg = (
  registrant: string,
  number: string,
  year: number,
  valid = true,
): Registration => ({ registrant, number, year, valid });

/**
 * Factor-chip presets (the four fair-use factors as plain booleans). Reuse the
 * closest preset and override what differs, e.g. `{ ...F.parody, purpose: { ... } }`.
 */
export const F = {
  /** Straightforward infringement: commercial, non-transformative, takes it all, substitutes. */
  infringing: {
    purpose: { commercial: true, transformative: false },
    nature: { creative: true, unpublished: false },
    amount: { substantial: true, heart: true },
    market: { substitutes: true },
  },
  /** Raw facts / thin compilation: not creative, no transformation, market substitute. */
  facts: {
    purpose: { commercial: true, transformative: false },
    nature: { creative: false, unpublished: false },
    amount: { substantial: true, heart: false },
    market: { substitutes: true },
  },
  /** Private, non-commercial time-shift: no commercial purpose, no market harm. */
  timeShift: {
    purpose: { commercial: false, transformative: false },
    nature: { creative: true, unpublished: false },
    amount: { substantial: true, heart: false },
    market: { substitutes: false },
  },
  /** Scooping the heart of an unpublished work. */
  heartUnpublished: {
    purpose: { commercial: true, transformative: false },
    nature: { creative: true, unpublished: true },
    amount: { substantial: false, heart: true },
    market: { substitutes: true },
  },
  /** A minor, transformative quote from an already-published work. */
  publishedSnippet: {
    purpose: { commercial: true, transformative: true },
    nature: { creative: true, unpublished: false },
    amount: { substantial: false, heart: false },
    market: { substitutes: false },
  },
  /** A parody that comments on the original: commercial but transformative, no substitution. */
  parody: {
    purpose: { commercial: true, transformative: true },
    nature: { creative: true, unpublished: false },
    amount: { substantial: true, heart: true },
    market: { substitutes: false },
  },
  /** A genuinely transformative use with a distinct purpose and no market substitution. */
  transformative: {
    purpose: { commercial: true, transformative: true },
    nature: { creative: true, unpublished: false },
    amount: { substantial: true, heart: false },
    market: { substitutes: false },
  },
} as const satisfies Record<string, Factors>;

/**
 * One master: a chronological level, its Rulebook page (the boss precedent), and a
 * pool of drills carried on `level.synopses`. `chronoIndex` orders masters relative
 * to one another; the registry sorts by it and appends them after the six built-ins.
 */
export interface MasterModule {
  /** Sort key for chronological placement among masters (append order after the six built-ins). */
  chronoIndex: number;
  /** The Rulebook page this level canonizes (its working rule → permanent law). */
  precedent: Precedent;
  /** The level: `workingPrecedentId`/`canonizes` = `precedent.id`, a boss, and the drill pool. */
  level: Level;
}

/** Re-exported for master authors so a module needs only one import. */
export type { Case, Level, Precedent, Ruling, Factors, Registration };
