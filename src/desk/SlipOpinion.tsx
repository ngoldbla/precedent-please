/**
 * The SLIP OPINION morning bulletin (DESIGN.md §4). A new precedent is handed
 * down and added to the Rulebook — and it may re-grade what "correct" means,
 * so cases like yesterday's can resolve differently today.
 */

import type { Terminology } from "../engine/factors";
import { Frame } from "./Frame";
import { PRECEDENT_BY_ID } from "../content/precedents";

export function SlipOpinion({
  precedentIds,
  term,
  onAck,
}: {
  precedentIds: string[];
  term: Terminology;
  onAck: () => void;
}) {
  return (
    <div className="overlay">
      <Frame art="slip-opinion" className="slip" as="section" label="Slip opinion">
        <div className="slip__stamp">SLIP OPINION</div>
        <p className="slip__lede">The following precedent is handed down and added to your Rulebook, effective immediately.</p>
        {precedentIds.map((id) => {
          const p = PRECEDENT_BY_ID[id];
          if (!p) return null;
          return (
            <article key={id} className="slip__rule">
              <h3 className="slip__ruletitle">{p.title}</h3>
              <p className="slip__ruletext">{term === "authentic" ? p.authenticText : p.plainText}</p>
              {p.realQuote && <blockquote className="slip__quote">{p.realQuote}</blockquote>}
              {Boolean(p.narrows?.length || p.overrules?.length) && (
                <p className="slip__effect">
                  {p.overrules?.length ? "Overrules prior law. " : ""}
                  {p.narrows?.length ? "Narrows an earlier rule. " : ""}
                  Some cases now resolve differently.
                </p>
              )}
            </article>
          );
        })}
        <button type="button" className="btn btn--primary" onClick={onAck}>
          File it &amp; take the next case
        </button>
      </Frame>
    </div>
  );
}
