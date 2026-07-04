/**
 * The HUD — a slim Carbon status bar pinned above the stage (handoff §4). Division /
 * Case / Strikes / Pay, the casual↔authentic register switch, and a `?` that opens
 * the Rulebook. A thin five-segment division rail sits under the row, chaptering the
 * 31-docket arc into the five bodies of law so progress reads as "chapter N of 5,"
 * not a lone "docket 12 of 31." On mobile (≤672px, via CSS) the labels, the Division
 * stat, and the register switch collapse away so the row stays one line.
 */

import type { Terminology } from "../engine/factors";
import type { DivisionStatus } from "../state/useCampaign";

export interface DivisionHud {
  name: string;
  index: number;
  count: number;
  docketInDivision: number;
  divisionSize: number;
  rail: { name: string; status: DivisionStatus }[];
}

export function Hud({
  division,
  caseLabel,
  strikes,
  strikeLimit,
  pay,
  term,
  onTerm,
  onHelp,
}: {
  division: DivisionHud;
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
            <div className="n">{division.name}</div>
            <div className="l">
              Docket {division.docketInDivision} of {division.divisionSize}
            </div>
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

      <div
        className="hud__rail"
        role="img"
        aria-label={`${division.name} Division — ${division.index + 1} of ${division.count}`}
      >
        {division.rail.map((seg) => (
          <span key={seg.name} className={`railseg is-${seg.status}`} title={`${seg.name} Division`}>
            {seg.status === "current" && (
              <span
                className="railseg__fill"
                style={{ width: `${(division.docketInDivision / division.divisionSize) * 100}%` }}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
