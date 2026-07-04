/**
 * The HUD — a slim Carbon status bar pinned above the stage (handoff §4). Docket /
 * Case / Strikes / Pay, the casual↔authentic register switch, and a `?` that opens
 * the Rulebook. On mobile (≤672px, via CSS) the labels, the Docket stat, and the
 * register switch collapse away so it stays one line.
 */

import type { Terminology } from "../engine/factors";

export function Hud({
  docket,
  totalLevels,
  caseLabel,
  strikes,
  strikeLimit,
  pay,
  term,
  onTerm,
  onHelp,
}: {
  docket: number;
  totalLevels: number;
  caseLabel: string;
  strikes: number;
  strikeLimit: number;
  pay: number;
  term: Terminology;
  onTerm: (t: Terminology) => void;
  onHelp: () => void;
}) {
  return (
    <div className="hud">
      <div className="hud__row">
        <div className="hud__id">
          Precedent, Please
          <small>Examiner #4471</small>
        </div>
        <div className="hud__stats">
          <div className="stat" data-mob-hide>
            <div className="n">{docket} / {totalLevels}</div>
            <div className="l">Docket</div>
          </div>
          <div className="stat">
            <div className="n">{caseLabel}</div>
            <div className="l">Case</div>
          </div>
          <div className="stat">
            <div className={`n${strikes > 0 ? " bad" : ""}`}>{strikes} / {strikeLimit}</div>
            <div className="l">Strikes</div>
          </div>
          <div className="stat">
            <div className={`n${pay < 0 ? " bad" : ""}`}>${pay}</div>
            <div className="l">Pay</div>
          </div>
        </div>
        <div className="hud__sp" />
        <div className="seg" role="group" aria-label="Terminology">
          <button type="button" aria-pressed={term === "casual"} onClick={() => onTerm("casual")}>
            Casual
          </button>
          <button type="button" aria-pressed={term === "authentic"} onClick={() => onTerm("authentic")}>
            Authentic
          </button>
        </div>
        <button className="iconbtn" type="button" title="Open the Rulebook" aria-label="Open the Rulebook" onClick={onHelp}>
          ?
        </button>
      </div>
    </div>
  );
}
