/**
 * Exhibits — compare, in a modal drawer (handoff §4). The Work vs the Accused work
 * enlarged side by side (stacked on mobile), each keeping its `kind` motif — a
 * lightbox, not a scroll.
 */

import type { Case } from "../engine/types";
import { MOTIF } from "./motif";

export function ExhibitDrawer({
  open,
  onClose,
  works,
}: {
  open: boolean;
  onClose: () => void;
  works?: Case["works"];
}) {
  return (
    <aside className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open} aria-label="Exhibits — compare">
      <div className="drawer__hd">
        <div className="mob-handle" aria-hidden />
        <h4>Exhibits — compare</h4>
        <button className="drawer__x" type="button" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <div className="drawer__bd">
        {works && (
          <div className="exview">
            <div className="col">
              <span className="role work">Work</span>
              <div className="big" aria-hidden>{MOTIF[works.original.kind]}</div>
              <div className="ttl">{works.original.title}</div>
              <div className="cap">{works.original.caption}</div>
              {works.original.year !== undefined && <div className="yr">dated {works.original.year}</div>}
            </div>
            <div className="col">
              <span className="role acc">Accused</span>
              <div className="big" aria-hidden>{MOTIF[works.accused.kind]}</div>
              <div className="ttl">{works.accused.title}</div>
              <div className="cap">{works.accused.caption}</div>
              {works.accused.year !== undefined && <div className="yr">dated {works.accused.year}</div>}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
