/**
 * Level briefing (DESIGN.md §4, §8) — restyled as a Carbon bottom-sheet over the
 * stage. The docket opens and the working rule is assigned; its real case name stays
 * hidden until canonization. Copy and logic are unchanged from the original card.
 */

import type { Terminology } from "../engine/factors";
import type { Level } from "../engine/types";
import { PRECEDENT_BY_ID } from "../content/precedents";

export function BriefingCard({
  level,
  levelNo,
  totalLevels,
  rotationDepartment,
  term,
  onProceed,
}: {
  level: Level;
  levelNo: number;
  totalLevels: number;
  /** When set, this docket opens a new IP division — announce the transfer. */
  rotationDepartment?: string | null;
  term: Terminology;
  onProceed: () => void;
}) {
  const rule = PRECEDENT_BY_ID[level.workingPrecedentId];
  return (
    <section className="sheetcard sheetcard--accent" aria-label="Docket briefing">
      <span className="sheetcard__tag">DOCKET {levelNo} / {totalLevels}</span>
      {rotationDepartment && (
        <p className="sheetcard__rotation">
          You are transferred to the <strong>{rotationDepartment}</strong>. New stamps, a new rulebook —
          the same bench.
        </p>
      )}
      <h3>{level.title}</h3>
      <p>
        A working rule is in effect for today&apos;s docket. Master it across the cases on your desk —
        then the Bureau will send up the landmark case that settles it.
      </p>
      <div className="sheetcard__rule">
        <h4>{rule.title}</h4>
        <p className="ruletext">{term === "authentic" ? rule.authenticText : rule.plainText}</p>
      </div>
      <div className="sheetcard__actions">
        <button type="button" className="btn btn--primary" onClick={onProceed} autoFocus>
          Open the docket
        </button>
      </div>
    </section>
  );
}
