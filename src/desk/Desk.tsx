/**
 * The desk — the whole decision on one Carbon panel that never scrolls (handoff §4,
 * DESIGN.md §2). Caption, summary, exhibit thumbnails (which open the Exhibit
 * drawer), the deciding chips, and the claim + check-the-cite pinned to the bottom.
 * Reference material (registration, enlarged exhibits) lives in drawers, opened from
 * here but rendered by the App shell.
 */

import type { Case } from "../engine/types";
import type { Terminology } from "../engine/factors";
import { deskEvidence } from "./evidence";
import { MOTIF } from "./motif";
import { PRECEDENT_BY_ID } from "../content/precedents";

export function Desk({
  c,
  term,
  onOpenExhibit,
  onOpenReg,
  onCheckCite,
}: {
  c: Case;
  term: Terminology;
  onOpenExhibit: () => void;
  onOpenReg: () => void;
  onCheckCite: () => void;
}) {
  const ev = deskEvidence(c, term);
  const cited = c.claim.citedPrecedentId ? PRECEDENT_BY_ID[c.claim.citedPrecedentId] : undefined;
  // Deciding (and any unauthored) chips read as full rows; the merely-muted factors
  // collapse into a compact context strip so the case still fits one locked screen.
  const rows = ev.chips.filter((chip) => !chip.muted);
  const muted = ev.chips.filter((chip) => chip.muted);

  return (
    <div className="case">
      {c.isBoss && <div className="bossbanner">LANDMARK CASE · THE HIGH BENCH</div>}

      <div className="casehead">
        <span className={`no${c.isBoss ? " boss" : ""}`}>{c.isBoss ? "BOSS" : c.id}</span>
        <span className="cap">{c.caption}</span>
        <span className="yr">filed {c.year}</span>
      </div>

      <p className="summary">{c.summary}</p>

      <div className="exhibits">
        <button className="exh" type="button" onClick={onOpenExhibit}>
          <span className="role work">Work</span>
          <div className="ttl">{c.works.original.title}</div>
          <div className="thumb" aria-hidden>{MOTIF[c.works.original.kind]}</div>
        </button>
        <span className="exhv" aria-hidden>v.</span>
        <button className="exh" type="button" onClick={onOpenExhibit}>
          <span className="role acc">Accused</span>
          <div className="ttl">{c.works.accused.title}</div>
          <div className="thumb" aria-hidden>{MOTIF[c.works.accused.kind]}</div>
        </button>
      </div>

      <div className="evidence">
        <div className="evhead">
          <span className="t">Evidence — what decides it</span>
          <span className="ct">{ev.count} in play</span>
        </div>
        <ul className="chips">
          {rows.map((chip) => (
            <li key={chip.key} className={`chip${chip.deciding ? " key" : ""}`}>
              <span className="lab">{chip.label}</span>
              {chip.deciding && <span className="decide">decides this</span>}
              <span className={`v ${chip.yes ? "yes" : "no"}`}>{chip.yes ? "YES" : "NO"}</span>
            </li>
          ))}
        </ul>
        {muted.length > 0 && (
          <div className="minichips" aria-label="Other factors — not decisive here">
            {muted.map((chip) => (
              <span key={chip.key} className="minichip">
                <span className="ml">{chip.label}</span>
                <span className={`mv ${chip.yes ? "yes" : "no"}`}>{chip.yes ? "YES" : "NO"}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="claim">
        <div className="t">The claim</div>
        <p>{c.claim.text}</p>
        {cited && (
          <div className="cite">
            Cites <b>{cited.title}</b>
            <button className="cite-btn" type="button" onClick={onCheckCite}>
              Check it against the Rulebook ▸
            </button>
          </div>
        )}
      </div>

      <div className="casetools">
        {c.registration && (
          <button className="tool" type="button" onClick={onOpenReg}>
            Registration <span className="chev">▸</span>
          </button>
        )}
        <button className="tool" type="button" onClick={onOpenExhibit}>
          Compare exhibits <span className="chev">▸</span>
        </button>
      </div>
    </div>
  );
}
