/**
 * The compact drill feedback (DESIGN.md §3). Shown after each *synopsis* ruling:
 * upheld or reversed, plus the one-line reason so every mistake teaches. It
 * deliberately does NOT reveal the real case — that payoff is reserved for the
 * boss (see CanonizeCard), keeping the drill snappy.
 */

import type { Ruling } from "../engine/types";
import type { Verdict } from "../engine/evaluate";

const PRETTY: Record<Ruling, string> = { INFRINGES: "INFRINGES", FAIR_USE: "FAIR USE", DISMISS: "DISMISS" };

export function ResultFlash({
  result,
  strikes,
  strikeLimit,
  onProceed,
}: {
  result: Verdict & { stamp: Ruling };
  strikes: number;
  strikeLimit: number;
  onProceed: () => void;
}) {
  const correct = result.outcome === "correct";
  return (
    <div className="overlay overlay--flash">
      <section className={`flash flash--${result.outcome}`} aria-label="Ruling result">
        <div className={`flash__verdict flash__verdict--${result.outcome}`}>
          {correct ? "UPHELD" : "REVERSED ON APPEAL"}
        </div>
        <p className="flash__line">
          You stamped <strong>{PRETTY[result.stamp]}</strong>.{" "}
          {correct ? "It holds." : <>The correct stamp was <strong>{PRETTY[result.correctRuling]}</strong>.</>}
        </p>
        <p className="flash__reason">{result.reason}</p>
        {!correct && (
          <p className="flash__strikes">
            Strike {strikes} of {strikeLimit} — {strikeLimit - strikes} left before the docket collapses.
          </p>
        )}
        <button type="button" className="btn btn--primary" onClick={onProceed} autoFocus>
          Next
        </button>
      </section>
    </div>
  );
}
