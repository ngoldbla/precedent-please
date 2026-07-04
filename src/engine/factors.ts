/**
 * Factor-chip vocabulary (DESIGN.md §3).
 *
 * The four fair-use factors are authored as plain booleans on each case. This
 * module is the *only* place that turns those booleans into on-screen chips, so
 * the same case data renders in either register:
 *
 *   - casual   → "Made money from it?"        (default; no prior knowledge needed)
 *   - authentic → "Commercial purpose §107(1)" (settings toggle; the classroom mode)
 */

import type { Factors } from "./types";

export type Terminology = "casual" | "authentic";

/** How a chip's boolean reads out loud, so YES/NO always means the intuitive thing. */
export type ChipValence = "helps-fair-use" | "hurts-fair-use";

export interface ChipSpec {
  /** Dotted path into `Factors`, e.g. "purpose.commercial". */
  key: string;
  casual: string;
  authentic: string;
  /** Whether a YES answer pushes toward fair use or away from it. */
  valence: ChipValence;
  value: boolean;
}

/**
 * The seven chips, in the order they read on the desk: the four factors, with
 * factors 1–3 split into their two sub-questions.
 */
export function chipsFor(f: Factors): ChipSpec[] {
  return [
    {
      key: "purpose.commercial",
      casual: "Made money from it?",
      authentic: "Commercial purpose (§107·1)",
      valence: "hurts-fair-use",
      value: f.purpose.commercial,
    },
    {
      key: "purpose.transformative",
      casual: "Changed its meaning?",
      authentic: "Transformative use (§107·1)",
      valence: "helps-fair-use",
      value: f.purpose.transformative,
    },
    {
      key: "nature.creative",
      casual: "Original was creative?",
      authentic: "Creative nature (§107·2)",
      valence: "hurts-fair-use",
      value: f.nature.creative,
    },
    {
      key: "nature.unpublished",
      casual: "Original still unpublished?",
      authentic: "Unpublished status (§107·2)",
      valence: "hurts-fair-use",
      value: f.nature.unpublished,
    },
    {
      key: "amount.substantial",
      casual: "Copied a lot?",
      authentic: "Amount & substantiality (§107·3)",
      valence: "hurts-fair-use",
      value: f.amount.substantial,
    },
    {
      key: "amount.heart",
      casual: "Copied the heart?",
      authentic: "The 'heart' of the work (§107·3)",
      valence: "hurts-fair-use",
      value: f.amount.heart,
    },
    {
      key: "market.substitutes",
      casual: "Replaces the original on the market?",
      authentic: "Market harm / substitution (§107·4)",
      valence: "hurts-fair-use",
      value: f.market.substitutes,
    },
  ];
}

/** The label for a chip in the currently-selected register. */
export function chipLabel(chip: ChipSpec, term: Terminology): string {
  return term === "authentic" ? chip.authentic : chip.casual;
}
