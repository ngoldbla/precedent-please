/**
 * What the desk shows as "the evidence that decides it" (README P1 · deciding chips
 * only; DESIGN.md §3). The prototype hand-authored one deciding chip per case; this
 * derives the same from the authored `Case` data so nothing has to be kept in sync.
 *
 * Three shapes, in priority order:
 *   1. A THRESHOLD case (forged seal, wrong venue, public domain, …) → a single
 *      deciding chip naming the predicate that fires; the seven factor chips are
 *      irrelevant and hidden.
 *   2. A DOCTRINE case whose ruling turns on the idea/expression or facts line
 *      (Baker, Feist) → a single conceptual deciding chip; again no factor chips.
 *   3. A MERITS case (the fair-use factors decide it) → the factor chips, with the
 *      authored `decisiveFactorKeys` marked "decides this" and the rest muted.
 */

import type { Case } from "../engine/types";
import { chipsFor, chipLabel, type Terminology } from "../engine/factors";
import { trippedGate } from "../engine/evaluate";
import { regimeOf } from "../engine/regimes";

/** A row in the desk's evidence list. `yes` drives the red(YES)/green(NO) outline. */
export interface DeskChip {
  key: string;
  label: string;
  yes: boolean;
  /** The controlling chip — gets a blue rule + "decides this". */
  deciding: boolean;
  /** A non-deciding factor on an authored merits case — rendered dimmed. */
  muted: boolean;
}

export interface DeskEvidence {
  chips: DeskChip[];
  /** How many chips are "in play" (shown), for the evidence header count. */
  count: number;
}

type Bilingual = { casual: string; authentic: string };

/**
 * The threshold predicate that decides a DISMISS case, phrased as a yes/no chip in the
 * case's regime vocabulary. Uses the same `trippedGate` the grader uses, so the chip
 * and the reversal reason always name the same gate.
 */
function thresholdChip(c: Case): Bilingual | null {
  const gate = trippedGate(c);
  if (!gate) return null;
  const { casual, authentic } = regimeOf(c.regime).thresholds[gate];
  return { casual, authentic };
}

/** A doctrine that decides a case but isn't one of the seven §107 factors. */
const DOCTRINE_CHIP: Record<string, Bilingual> = {
  "baker-selden": { casual: "A method or blank form, not real expression?", authentic: "Idea / method, not expression (§102b)" },
  "feist-rural": { casual: "Just raw facts, with no creative spark?", authentic: "Uncreative facts / compilation (Feist)" },
};

export function deskEvidence(c: Case, term: Terminology): DeskEvidence {
  const pick = (b: Bilingual) => (term === "authentic" ? b.authentic : b.casual);

  // 1 — threshold predicate: one deciding chip, factors hidden.
  const gate = thresholdChip(c);
  if (gate) {
    return { chips: [{ key: "threshold", label: pick(gate), yes: true, deciding: true, muted: false }], count: 1 };
  }

  // 2 — an idea/expression or facts doctrine: one conceptual deciding chip.
  const doctrine = c.controllingPrecedentId ? DOCTRINE_CHIP[c.controllingPrecedentId] : undefined;
  if (doctrine) {
    return { chips: [{ key: "doctrine", label: pick(doctrine), yes: true, deciding: true, muted: false }], count: 1 };
  }

  // 3 — a merits case: the factor chips, emphasising the ones that decide it. Copyright
  // cases derive them from `factors`; a cross-IP regime authors `factorChips` directly.
  const decisive = c.decisiveFactorKeys;
  const specChips = c.factorChips ?? (c.factors ? chipsFor(c.factors) : []);
  const chips: DeskChip[] = specChips.map((chip) => {
    const deciding = !!decisive?.includes(chip.key);
    return {
      key: chip.key,
      label: chipLabel(chip, term),
      yes: chip.value,
      deciding,
      muted: !!decisive && !deciding,
    };
  });
  // "In play" = the deciding chips when authored, else all of them.
  const count = decisive?.length ?? chips.length;
  return { chips, count };
}
