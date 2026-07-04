/**
 * The in-frame result strip (handoff §3, §5). Replaces the old modal flash: during
 * `phase==='result'` it slides up inside the stage, over the case, without covering
 * the HUD or the stamps. Upheld / reversed, the one-line reason, and the strike note
 * — which now reads the post-increment count ("Strike 1 of 3 — 2 left"), because the
 * strike is booked on the stamp, not on Proceed (README P1).
 */

import type { Regime, Ruling } from "../engine/types";
import type { Verdict } from "../engine/evaluate";
import { regimeOf } from "../engine/regimes";

export function ResultStrip({
  result,
  regime,
  strikes,
  strikeLimit,
  nextLabel,
  onProceed,
}: {
  result: Verdict & { stamp: Ruling };
  /** The regime of the case just decided — labels the stamps in its vocabulary. */
  regime?: Regime;
  strikes: number;
  strikeLimit: number;
  nextLabel: string;
  onProceed: () => void;
}) {
  const face = (r: Ruling) => regimeOf(regime).stamps[r].label;
  const correct = result.outcome === "correct";
  const left = strikeLimit - strikes;
  const strikeNote = strikes >= strikeLimit
    ? `  (Strike ${strikeLimit} of ${strikeLimit} — the docket collapses.)`
    : `  (Strike ${strikes} of ${strikeLimit} — ${left} left.)`;

  return (
    <div className={`result is-open ${correct ? "correct" : "wrong"}`} role="status">
      <div className="result__bar">
        <span className="result__ic" aria-hidden>{correct ? "✓" : "✕"}</span>
        <div className="result__tx">
          <div className="result__v">
            {correct
              ? `Upheld — you stamped ${face(result.stamp)}.`
              : `Reversed on appeal — the correct stamp was ${face(result.correctRuling)}.`}
          </div>
          <div className="result__r">
            {result.reason}
            {!correct && strikeNote}
          </div>
        </div>
        <button className="result__next" type="button" onClick={onProceed} autoFocus>
          {nextLabel}
        </button>
      </div>
    </div>
  );
}
