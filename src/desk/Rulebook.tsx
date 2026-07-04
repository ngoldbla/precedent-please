/**
 * The open Rulebook (DESIGN.md §3, §4). Kept deliberately simple: the permanent
 * precedents canonized so far, plus **this level's working rule** highlighted on
 * top — the small set the player actually reasons about. The working rule shows no
 * real case name until its boss is beaten and it is canonized.
 */

import type { Terminology } from "../engine/factors";
import { Frame } from "./Frame";
import { PRECEDENTS, PRECEDENT_BY_ID } from "../content/precedents";

export function Rulebook({
  permanent,
  workingId,
  term,
}: {
  /** Canonized precedent ids in force forever. */
  permanent: string[];
  /** The provisional working rule for the current level (omit once canonized). */
  workingId?: string;
  term: Terminology;
}) {
  const working = workingId && !permanent.includes(workingId) ? PRECEDENT_BY_ID[workingId] : undefined;
  const canon = PRECEDENTS.filter((p) => permanent.includes(p.id));

  return (
    <Frame art="rulebook-spread" className="rulebook" as="aside" label="Rulebook">
      <h2 className="rulebook__title">Rulebook</h2>

      {working && (
        <div className="rulebook__section rulebook__section--working">
          <h3 className="rulebook__label">This docket&apos;s working rule</h3>
          <div className="rule rule--working rule--new">
            <div className="rule__head">
              <span className="rule__name">{working.title}</span>
              <span className="rule__badge rule__badge--new">provisional</span>
            </div>
            <p className="rule__text">{term === "authentic" ? working.authenticText : working.plainText}</p>
          </div>
        </div>
      )}

      <div className="rulebook__section">
        <h3 className="rulebook__label">Permanent law</h3>
        <ol className="rulebook__list">
          {canon.map((p) => (
            <li key={p.id} className={`rule${p.baseline ? " rule--baseline" : " rule--precedent"}`}>
              <div className="rule__head">
                <span className="rule__name">{p.title}</span>
                {!p.baseline && <span className="rule__badge">precedent</span>}
              </div>
              <p className="rule__text">{term === "authentic" ? p.authenticText : p.plainText}</p>
              {term === "authentic" && p.realCase && <cite className="rule__cite">{p.realCase}</cite>}
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}
