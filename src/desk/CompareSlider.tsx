/**
 * Before/after compare slider (critique.md B1). Overlays the two exhibits of a case
 * in one 4:3 frame and lets the player drag a vertical divider to reveal Work (A) on
 * the left against Accused (B) on the right — direct registration beats two panels the
 * eye has to jump between.
 *
 * The divider is a `clip-path` on a full-size top layer, never a width/overflow change:
 * both layers stay the full frame, so `object-fit: cover` (baked webp) and
 * `preserveAspectRatio="…slice"` (procedural SVG) never recompute their crop and nothing
 * shifts as you drag. Works for any mix of `<img>` and `<svg>` sides.
 */

import { useRef, useState } from "react";
import type { Case } from "../engine/types";
import { Exhibit } from "./Exhibit";

/** Divider percentage (0–100) for a pointer at `clientX`, given the track's box. */
export function pctFromClientX(clientX: number, left: number, width: number): number {
  if (width <= 0) return 0;
  const pct = ((clientX - left) / width) * 100;
  return Math.max(0, Math.min(100, pct));
}

/** New divider position for a keyboard nudge, or `null` for keys we don't handle. */
export function nudge(pos: number, key: string): number | null {
  switch (key) {
    case "ArrowLeft":
    case "ArrowDown":
      return Math.max(0, pos - 1);
    case "ArrowRight":
    case "ArrowUp":
      return Math.min(100, pos + 1);
    case "Home":
      return 0;
    case "End":
      return 100;
    default:
      return null;
  }
}

export function CompareSlider({ c }: { c: Case }) {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const work = c.works.original;
  const acc = c.works.accused;

  const setFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos(pctFromClientX(clientX, rect.left, rect.width));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    frameRef.current?.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    setFromClientX(e.clientX);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (frameRef.current?.hasPointerCapture(e.pointerId)) {
      frameRef.current.releasePointerCapture(e.pointerId);
    }
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const next = nudge(pos, e.key);
    if (next === null) return;
    e.preventDefault();
    setPos(next);
  };

  return (
    <div className="excompare">
      <div
        className="exslider"
        ref={frameRef}
        style={{ "--pos": `${pos}%` } as React.CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="exslider__layer">
          <Exhibit c={c} role="accused" size="full" />
        </div>
        <div className="exslider__layer exslider__layer--top">
          <Exhibit c={c} role="original" size="full" />
        </div>

        <span className="exslider__lbl role work">Work</span>
        <span className="exslider__lbl exslider__lbl--b role acc">Accused</span>

        {work.year !== undefined && <span className="exdate exdate--a">dated {work.year}</span>}
        {acc.year !== undefined && <span className="exdate">dated {acc.year}</span>}

        <div className="exslider__bar" aria-hidden>
          <button
            type="button"
            className="exslider__grip"
            role="slider"
            aria-label="Reveal Work versus Accused"
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            onKeyDown={onKeyDown}
          >
            <span aria-hidden>⟷</span>
          </button>
        </div>
      </div>

      <div className="excompare__meta">
        <div className="excol">
          <div className="ttl">{work.title}</div>
          <div className="cap">{work.caption}</div>
        </div>
        <div className="excol">
          <div className="ttl">{acc.title}</div>
          <div className="cap">{acc.caption}</div>
        </div>
      </div>
    </div>
  );
}
