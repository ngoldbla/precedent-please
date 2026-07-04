/**
 * The open Rulebook (DESIGN.md §3, §4). Shows the rules currently in force — the
 * only knowledge the player needs. Baseline rules first, then precedents handed
 * down so far, newest flagged. Casual ↔ authentic swaps the register.
 */

import type { Terminology } from "../engine/factors";
import { Frame } from "./Frame";
import { PRECEDENTS } from "../content/precedents";

export function Rulebook({
  unlocked,
  term,
  highlightIds = [],
}: {
  unlocked: string[];
  term: Terminology;
  /** Rule ids to spotlight (e.g. just handed down). */
  highlightIds?: string[];
}) {
  const inForce = PRECEDENTS.filter((p) => unlocked.includes(p.id));
  return (
    <Frame art="rulebook-spread" className="rulebook" as="aside" label="Rulebook">
      <h2 className="rulebook__title">Rulebook</h2>
      <ol className="rulebook__list">
        {inForce.map((p) => (
          <li
            key={p.id}
            className={`rule${p.baseline ? " rule--baseline" : " rule--precedent"}${
              highlightIds.includes(p.id) ? " rule--new" : ""
            }`}
          >
            <div className="rule__head">
              <span className="rule__name">{p.title}</span>
              {!p.baseline && <span className="rule__badge">precedent</span>}
              {highlightIds.includes(p.id) && <span className="rule__badge rule__badge--new">new</span>}
            </div>
            <p className="rule__text">{term === "authentic" ? p.authenticText : p.plainText}</p>
            {term === "authentic" && p.realCase && <cite className="rule__cite">{p.realCase}</cite>}
          </li>
        ))}
      </ol>
    </Frame>
  );
}
