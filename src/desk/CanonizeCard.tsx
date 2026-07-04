/**
 * Canonization + the real-case reveal (DESIGN.md §4, §5.4, §5.5). Beating the boss
 * makes the working rule PERMANENT law — its real case name and quote are stamped
 * on for the first time — and then the Obra-Dinn-style reveal of what really
 * happened. If the new precedent narrows an earlier one, that is called out.
 */

import type { Level, Ruling } from "../engine/types";
import type { Verdict } from "../engine/evaluate";
import { Frame } from "./Frame";
import { PRECEDENT_BY_ID } from "../content/precedents";

const PRETTY: Record<Ruling, string> = { INFRINGES: "INFRINGES", FAIR_USE: "FAIR USE", DISMISS: "DISMISS" };

export function CanonizeCard({
  level,
  result,
  isLast,
  onProceed,
}: {
  level: Level;
  result: Verdict & { stamp: Ruling };
  isLast: boolean;
  onProceed: () => void;
}) {
  const p = PRECEDENT_BY_ID[level.canonizes];
  const narrowed = (p.narrows ?? []).map((id) => PRECEDENT_BY_ID[id]?.title).filter(Boolean);
  const boss = level.boss;

  return (
    <div className="overlay">
      <Frame art="epilogue-bg" className="epilogue epilogue--correct" as="section" label="Precedent canonized">
        <div className="epilogue__verdict epilogue__verdict--correct">PRECEDENT SET</div>

        <p className="epilogue__line">
          You stamped <strong>{PRETTY[result.stamp]}</strong> — and it holds. The working rule is now
          permanent law.
        </p>

        <div className="canon">
          <span className="canon__was">{p.title}</span>
          <span className="canon__arrow">is now</span>
          <strong className="canon__real">{p.realCase}</strong>
        </div>
        {p.realQuote && <blockquote className="slip__quote">{p.realQuote}</blockquote>}
        {narrowed.length > 0 && (
          <p className="canon__narrows">
            This narrows earlier law: <strong>{narrowed.join(", ")}</strong>. Some cases will resolve
            differently from here on.
          </p>
        )}

        {boss.epilogue && (
          <div className="epilogue__reveal">
            <span className="epilogue__revealtag">What really happened</span>
            <h3 className="epilogue__realcase">{boss.epilogue.realCase}</h3>
            <p className="epilogue__realtext">{boss.epilogue.text}</p>
          </div>
        )}

        <button type="button" className="btn btn--primary" onClick={onProceed}>
          {isLast ? "Close the docket" : "Next docket"}
        </button>
      </Frame>
    </div>
  );
}
