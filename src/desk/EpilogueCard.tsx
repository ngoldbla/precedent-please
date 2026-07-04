/**
 * The Obra-Dinn-style reveal after a ruling (DESIGN.md §5.4). Shows whether the
 * stamp held or was reversed on appeal, *why* (so every mistake teaches), and
 * then the real case it mirrored and its cultural fallout — the dessert, not the exam.
 */

import type { Case, Ruling } from "../engine/types";
import type { Verdict } from "../engine/evaluate";
import { Frame } from "./Frame";

const PRETTY: Record<Ruling, string> = { INFRINGES: "INFRINGES", FAIR_USE: "FAIR USE", DISMISS: "DISMISS" };

export function EpilogueCard({
  c,
  result,
  isLast,
  onNext,
}: {
  c: Case;
  result: Verdict & { stamp: Ruling };
  isLast: boolean;
  onNext: () => void;
}) {
  const correct = result.outcome === "correct";
  return (
    <div className="overlay">
      <Frame art="epilogue-bg" className={`epilogue epilogue--${result.outcome}`} as="section" label="Ruling reveal">
        <div className={`epilogue__verdict epilogue__verdict--${result.outcome}`}>
          {correct ? "RULING UPHELD" : "REVERSED ON APPEAL"}
        </div>

        <p className="epilogue__line">
          You stamped <strong>{PRETTY[result.stamp]}</strong>.{" "}
          {correct ? (
            "It holds."
          ) : (
            <>
              The controlling stamp was <strong>{PRETTY[result.correctRuling]}</strong>.
            </>
          )}
        </p>

        <p className="epilogue__reason">{result.reason}</p>

        <div className="epilogue__reveal">
          <span className="epilogue__revealtag">What really happened</span>
          <h3 className="epilogue__realcase">{c.epilogue.realCase}</h3>
          <p className="epilogue__realtext">{c.epilogue.text}</p>
        </div>

        <button type="button" className="btn btn--primary" onClick={onNext}>
          {isLast ? "Close the docket" : "Next case"}
        </button>
      </Frame>
    </div>
  );
}
