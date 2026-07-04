/**
 * The desk — the whole game (DESIGN.md §2, §10). One case file rendered into the
 * dossier-open backing panel: caption, the two exhibits in their mats, the
 * document-sheet "Work" text, the registration certificate, the evidence chips,
 * and the claim (which may mis-cite a precedent). The Rulebook and StampBar sit
 * alongside. Everything dynamic is DOM composited into static containers.
 */

import type { Case } from "../engine/types";
import type { Terminology } from "../engine/factors";
import { Frame } from "./Frame";
import { ExhibitFrame } from "./ExhibitFrame";
import { FactorChips } from "./FactorChips";
import { Certificate } from "./Certificate";
import { PRECEDENT_BY_ID } from "../content/precedents";

export function Desk({ c, term }: { c: Case; term: Terminology }) {
  const cited = c.claim.citedPrecedentId ? PRECEDENT_BY_ID[c.claim.citedPrecedentId] : undefined;
  return (
    <Frame
      art="dossier-open"
      className={`dossier${c.isBoss ? " dossier--boss" : ""}`}
      as="section"
      label={`Case file: ${c.caption}`}
    >
      {c.isBoss && <div className="dossier__bossbanner">LANDMARK CASE · THE HIGH BENCH</div>}
      <header className="dossier__head">
        <span className="dossier__no">{c.isBoss ? "BOSS" : c.id}</span>
        <h1 className="dossier__caption">{c.caption}</h1>
        <span className="dossier__year">filed {c.year}</span>
      </header>

      <Frame art="document-sheet" className="summary" label="Summary of the dispute">
        <p>{c.summary}</p>
      </Frame>

      <div className="exhibits">
        <ExhibitFrame role="Work" exhibit={c.works.original} />
        <span className="exhibits__v" aria-hidden>
          v.
        </span>
        <ExhibitFrame role="Accused" exhibit={c.works.accused} />
      </div>

      <div className="dossier__grid">
        <section className="evidence">
          <h2 className="dossier__h2">Evidence — the four factors</h2>
          <FactorChips factors={c.factors} term={term} />
        </section>

        {c.registration && (
          <div className="dossier__cert">
            <Certificate reg={c.registration} />
          </div>
        )}
      </div>

      <Frame art="document-sheet" className="claim" label="The claim">
        <h2 className="dossier__h2">The claim</h2>
        <p>{c.claim.text}</p>
        {cited && (
          <p className="claim__cite">
            Cites: <strong>{cited.title}</strong>
            <span className="claim__citehint"> — check the Rulebook: does it actually control here?</span>
          </p>
        )}
      </Frame>
    </Frame>
  );
}
