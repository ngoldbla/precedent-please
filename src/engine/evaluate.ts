/**
 * The deterministic grader (DESIGN.md §9).
 *
 *   evaluate(playerStamp, case, unlockedPrecedentIds) -> Verdict
 *
 * Pure functions only. Given the same inputs they always return the same output,
 * which is what makes the Daily Docket seed-shareable with no server (DESIGN.md §8).
 */

import type { Case, Ruling } from "./types";

export type Verdict = {
  outcome: "correct" | "reversed";
  /** The stamp that was actually correct under the current rulebook. */
  correctRuling: Ruling;
  /** Plain-language reason, shown on a reversal so every mistake teaches (DESIGN.md §3). */
  reason: string;
};

/**
 * The correct stamp for a case *given the currently-unlocked rulebook*.
 *
 * A case flips to `flip.ruling` once `flip.precedentId` has been handed down;
 * until then `baselineRuling` controls. This is the "same facts, different
 * answer" mechanic — the same case reads INFRINGES before a precedent and
 * FAIR USE after (DESIGN.md §4, §5.2).
 */
export function resolveRuling(c: Case, unlockedPrecedentIds: readonly string[]): Ruling {
  if (c.flip && unlockedPrecedentIds.includes(c.flip.precedentId)) {
    return c.flip.ruling;
  }
  return c.baselineRuling;
}

/**
 * Why a given ruling is correct, in plain language — derived purely from the
 * on-desk facts so it never appeals to outside legal knowledge (DESIGN.md §3).
 */
export function explainRuling(c: Case, ruling: Ruling): string {
  // Threshold ("DISMISS discrepancy") checks first — these end the case before
  // the four factors ever matter (DESIGN.md §2 table).
  if (ruling === "DISMISS") {
    if (!c.copyrightable) return "Not copyrightable — this is an idea, method, or blank form, not protected expression.";
    if (c.inPublicDomain) return "The copyright term has expired. This work is in the public domain — free to use.";
    if (!c.ownershipValid) return "Broken chain of title — the plaintiff does not actually own this right.";
    if (c.accusedPredatesOriginal) return "The accused work predates the 'original.' No copying is possible — independent creation.";
    if (c.wrongBodyOfLaw) return "Wrong body of law — this is a trademark/patent complaint, not copyright.";
    if (c.registration && !c.registration.valid) return "The registration certificate is forged or invalid on its face.";
    return "No valid copyright claim controls.";
  }

  if (ruling === "FAIR_USE") {
    if (c.factors.purpose.transformative) {
      return "The use is transformative — it changes the meaning of the original — and a fair-use defense controls.";
    }
    return "A fair-use defense controls on these facts.";
  }

  // INFRINGES
  if (c.factors.amount.heart && c.factors.nature.unpublished) {
    return "Copied the heart of an unpublished work — no defense holds. INFRINGES.";
  }
  return "Protected expression was copied and no defense holds. INFRINGES.";
}

/**
 * Grade a stamp. For authored cases, compares the player's stamp to the ruling
 * the current rulebook dictates. AI-era `isOpen` cases are graded elsewhere,
 * against the player's own revealed preferences (DESIGN.md §6) — this function
 * refuses them so an open case can never be silently mis-graded.
 */
export function evaluate(
  playerStamp: Ruling,
  c: Case,
  unlockedPrecedentIds: readonly string[],
): Verdict {
  if (c.isOpen) {
    throw new Error(
      `Case ${c.id} is an open AI-era case; grade it with the consistency scorer, not evaluate().`,
    );
  }

  const correctRuling = resolveRuling(c, unlockedPrecedentIds);
  const outcome = playerStamp === correctRuling ? "correct" : "reversed";
  return { outcome, correctRuling, reason: explainRuling(c, correctRuling) };
}
