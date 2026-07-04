/**
 * The deterministic grader (DESIGN.md §9).
 *
 *   evaluate(playerStamp, case, activePrecedentIds, precedents?) -> Verdict
 *
 * Pure functions only. Given the same inputs they always return the same output,
 * which is what makes the Daily Docket seed-shareable with no server (DESIGN.md §8).
 *
 * "Active" precedents = the permanent (canonized) rulebook + the current level's
 * working rule. Grading never appeals to outside legal knowledge — only these.
 */

import type { Case, Precedent, Ruling } from "./types";

export type Verdict = {
  outcome: "correct" | "reversed";
  /** The stamp that was actually correct under the active rulebook. */
  correctRuling: Ruling;
  /** Plain-language reason, shown on a reversal so every mistake teaches (DESIGN.md §3). */
  reason: string;
};

/**
 * The correct stamp for a case *given the currently-active rulebook*.
 *
 * Starts from `baselineRuling` (the answer under the permanent rulebook alone) and
 * applies each flip whose precedent is active, in order — so the **last** active
 * flip wins. That models both the simple "same facts flip" and a later precedent
 * **narrowing** an earlier one (DESIGN.md §4, §5.2).
 */
export function resolveRuling(c: Case, activePrecedentIds: readonly string[]): Ruling {
  let ruling = c.baselineRuling;
  for (const flip of c.flips ?? []) {
    if (activePrecedentIds.includes(flip.precedentId)) ruling = flip.ruling;
  }
  return ruling;
}

/**
 * Which threshold ("DISMISS discrepancy") predicate, if any, decides this case.
 * These are the always-in-force grammar rules (public domain, forged seal, …) and
 * take priority over the four factors (DESIGN.md §2 table).
 */
function thresholdReason(c: Case): string | null {
  if (!c.copyrightable) return "Not copyrightable — this is an idea, method, or blank form, not protected expression.";
  if (c.inPublicDomain) return "The copyright term has expired. This work is in the public domain — free to use.";
  if (!c.ownershipValid) return "Broken chain of title — the plaintiff does not actually own this right.";
  if (c.accusedPredatesOriginal) return "The accused work predates the 'original.' No copying is possible — independent creation.";
  if (c.wrongBodyOfLaw) return "Wrong body of law — this is a trademark/patent complaint, not copyright.";
  if (c.registration && !c.registration.valid) return "The registration certificate is forged or invalid on its face.";
  return null;
}

/** Trim a Rulebook page's plain statement down to a one-line holding for the reason. */
function holdingOf(p: Precedent): string {
  const firstSentence = p.plainText.split(/(?<=[.!?])\s/)[0];
  return `${p.title}: ${firstSentence}`;
}

/**
 * Why a given ruling is correct, in plain language — derived purely from the
 * on-desk facts and the active Rulebook, never from outside legal knowledge (§3).
 *
 * When the ruling comes from the merits (a working rule / precedent, not a
 * threshold gate) and a `precedents` lookup is supplied, the reason is sourced
 * from the controlling precedent's own holding — so the feedback names the rule
 * the player should have applied.
 */
export function explainRuling(
  c: Case,
  ruling: Ruling,
  activePrecedentIds: readonly string[] = [],
  precedents?: Record<string, Precedent>,
): string {
  if (ruling === "DISMISS") {
    const gate = thresholdReason(c);
    if (gate) return gate;
  }

  // Merits ruling: prefer the controlling precedent's holding.
  const controlling = controllingPrecedentId(c, activePrecedentIds);
  const p = controlling && precedents ? precedents[controlling] : undefined;
  if (p) return holdingOf(p);

  // Fallbacks derived from the factors, if no precedent lookup was provided.
  if (ruling === "FAIR_USE") {
    if (c.factors.purpose.transformative) {
      return "The use is transformative — it changes the meaning of the original — and a fair-use defense controls.";
    }
    return "A fair-use defense controls on these facts.";
  }
  if (ruling === "INFRINGES") {
    if (c.factors.amount.heart && c.factors.nature.unpublished) {
      return "Copied the heart of an unpublished work — no defense holds. INFRINGES.";
    }
    return "Protected expression was copied and no defense holds. INFRINGES.";
  }
  return "No valid copyright claim controls.";
}

/**
 * The precedent id that decides a case under the active rulebook: the last active
 * flip's precedent (the one that moved the ruling), else the authored controller.
 */
export function controllingPrecedentId(
  c: Case,
  activePrecedentIds: readonly string[],
): string | undefined {
  for (let i = (c.flips?.length ?? 0) - 1; i >= 0; i--) {
    const flip = c.flips![i];
    if (activePrecedentIds.includes(flip.precedentId)) return flip.precedentId;
  }
  return c.controllingPrecedentId;
}

/**
 * Grade a stamp. For authored cases, compares the player's stamp to the ruling
 * the active rulebook dictates. AI-era `isOpen` cases are graded elsewhere,
 * against the player's own revealed preferences (DESIGN.md §6) — this function
 * refuses them so an open case can never be silently mis-graded.
 */
export function evaluate(
  playerStamp: Ruling,
  c: Case,
  activePrecedentIds: readonly string[],
  precedents?: Record<string, Precedent>,
): Verdict {
  if (c.isOpen) {
    throw new Error(
      `Case ${c.id} is an open AI-era case; grade it with the consistency scorer, not evaluate().`,
    );
  }

  const correctRuling = resolveRuling(c, activePrecedentIds);
  const outcome = playerStamp === correctRuling ? "correct" : "reversed";
  return {
    outcome,
    correctRuling,
    reason: explainRuling(c, correctRuling, activePrecedentIds, precedents),
  };
}
