/**
 * The gallery mat holding one exhibit ("The Work" or the "Accused Work").
 * The frame is a container; the contents are DOM — a title, a tag, and a CSS
 * motif standing in for case-specific art we never draw (DESIGN.md §11).
 */

import type { Exhibit } from "../engine/types";
import { Frame } from "./Frame";

const MOTIF: Record<Exhibit["kind"], string> = {
  album: "◉",
  code: "</>",
  book: "▤",
  photo: "▦",
  sculpture: "◈",
  film: "▷",
  logo: "❖",
  form: "▥",
};

export function ExhibitFrame({ role, exhibit }: { role: "Work" | "Accused"; exhibit: Exhibit }) {
  return (
    <figure className="exhibit">
      <Frame art="exhibit-frame" className="exhibit__mat" label={`${role}: ${exhibit.title}`}>
        <div className={`exhibit__motif exhibit__motif--${exhibit.kind}`} aria-hidden>
          {MOTIF[exhibit.kind]}
        </div>
      </Frame>
      <figcaption className="exhibit__cap">
        <span className={`exhibit__role exhibit__role--${role.toLowerCase()}`}>{role}</span>
        <strong className="exhibit__title">{exhibit.title}</strong>
        <span className="exhibit__desc">{exhibit.caption}</span>
        {exhibit.year !== undefined && <span className="exhibit__year">dated {exhibit.year}</span>}
      </figcaption>
    </figure>
  );
}
