/**
 * Level briefing (DESIGN.md §4, §8). The docket opens and the working rule for
 * this level is assigned — provisional doctrine the player will drill and then
 * decide at the boss. Its real case name stays hidden until canonization.
 */

import type { Terminology } from "../engine/factors";
import type { Level } from "../engine/types";
import { Frame } from "./Frame";
import { PRECEDENT_BY_ID } from "../content/precedents";

export function BriefingCard({
  level,
  levelNo,
  totalLevels,
  term,
  onProceed,
}: {
  level: Level;
  levelNo: number;
  totalLevels: number;
  term: Terminology;
  onProceed: () => void;
}) {
  const rule = PRECEDENT_BY_ID[level.workingPrecedentId];
  return (
    <div className="overlay">
      <Frame art="slip-opinion" className="slip" as="section" label="Docket briefing">
        <div className="slip__stamp">DOCKET {levelNo} / {totalLevels}</div>
        <p className="slip__lede">
          A working rule is in effect for today&apos;s docket. Master it across the cases on your
          desk — then the Bureau will send up the landmark case that settles it.
        </p>
        <article className="slip__rule">
          <h3 className="slip__ruletitle">{rule.title}</h3>
          <p className="slip__ruletext">{term === "authentic" ? rule.authenticText : rule.plainText}</p>
        </article>
        <button type="button" className="btn btn--primary" onClick={onProceed}>
          Open the docket
        </button>
      </Frame>
    </div>
  );
}
