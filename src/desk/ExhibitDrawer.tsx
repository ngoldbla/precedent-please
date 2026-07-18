/**
 * Exhibits — compare, full-screen (critique.md B1). Work vs Accused, either overlaid in
 * a drag-to-reveal `CompareSlider` (the default — direct registration of the two works)
 * or side by side (stacked on mobile), each rendered by `Exhibit` (baked art or the
 * procedural floor) with its title/caption/date tag. A header toggle switches views. A
 * lightbox for *looking*, not a scroll — the visual relationship is the thing to scrutinize.
 */

import { useState } from "react";
import type { Case } from "../engine/types";
import { CompareSlider } from "./CompareSlider";
import { Exhibit } from "./Exhibit";
import type { Role } from "./exhibitArt";

function Panel({ c, role, label }: { c: Case; role: Role; label: string }) {
  const w = c.works[role];
  return (
    <div className="excol">
      <span className={`role ${role === "original" ? "work" : "acc"}`}>{label}</span>
      <div className="exframe">
        <Exhibit c={c} role={role} size="full" />
        {w.year !== undefined && <span className="exdate">dated {w.year}</span>}
      </div>
      <div className="ttl">{w.title}</div>
      <div className="cap">{w.caption}</div>
    </div>
  );
}

export function ExhibitDrawer({
  open,
  onClose,
  c,
}: {
  open: boolean;
  onClose: () => void;
  c?: Case | null;
}) {
  const [mode, setMode] = useState<"slider" | "split">("slider");
  return (
    <aside className={`lightbox${open ? " is-open" : ""}`} aria-hidden={!open} aria-label="Exhibits — compare">
      <div className="lightbox__hd">
        <div className="mob-handle" aria-hidden />
        <h4>Exhibits — compare</h4>
        <div className="exmode" role="group" aria-label="Compare view">
          <button
            type="button"
            className="exmode__btn"
            aria-pressed={mode === "slider"}
            onClick={() => setMode("slider")}
          >
            Slider
          </button>
          <button
            type="button"
            className="exmode__btn"
            aria-pressed={mode === "split"}
            onClick={() => setMode("split")}
          >
            Side by side
          </button>
        </div>
        <button className="lightbox__x" type="button" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <div className="lightbox__bd">
        {c &&
          (mode === "slider" ? (
            <CompareSlider c={c} />
          ) : (
            <div className="exview">
              <Panel c={c} role="original" label="Work" />
              <span className="exview__v" aria-hidden>v.</span>
              <Panel c={c} role="accused" label="Accused" />
            </div>
          ))}
      </div>
    </aside>
  );
}
