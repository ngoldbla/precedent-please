/**
 * Canonization + the real-case reveal (DESIGN.md §4, §5.4, §5.5) — a Carbon
 * bottom-sheet. Beating the boss makes the working rule PERMANENT law (its real case
 * name + quote stamped on for the first time), keeps the "narrows earlier law" call-
 * out, and delivers the Obra-Dinn-style "what really happened" reveal — the payoff.
 */

import type { Level, Ruling } from "../engine/types";
import type { Verdict } from "../engine/evaluate";
import { PRECEDENT_BY_ID } from "../content/precedents";

const PRETTY: Record<Ruling, string> = { INFRINGES: "Infringes", FAIR_USE: "Fair use", DISMISS: "Dismiss" };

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
    <section className="sheetcard sheetcard--accent" aria-label="Precedent canonized">
      <span className="sheetcard__tag">PRECEDENT SET</span>
      <p className="ruletext">
        You stamped <strong>{PRETTY[result.stamp]}</strong> — and it holds. The working rule is now
        permanent law.
      </p>

      <div className="canon">
        <span className="canon__was">{p.title}</span>
        <span className="canon__arrow">is now</span>
        <strong className="canon__real">{p.realCase}</strong>
      </div>
      {p.realQuote && <blockquote>{p.realQuote}</blockquote>}
      {narrowed.length > 0 && (
        <p className="canon__narrows">
          This narrows earlier law: <strong>{narrowed.join(", ")}</strong>. Some cases will resolve
          differently from here on.
        </p>
      )}

      {boss.epilogue && (
        <div className="reveal">
          <span className="reveal__tag">What really happened</span>
          <h4>{boss.epilogue.realCase}</h4>
          <p>{boss.epilogue.text}</p>
        </div>
      )}

      <div className="sheetcard__actions">
        <button type="button" className="btn btn--primary" onClick={onProceed} autoFocus>
          {isLast ? "Close the docket" : "Next docket"}
        </button>
      </div>
    </section>
  );
}
