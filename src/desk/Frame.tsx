/**
 * The container seam (DESIGN.md §10, §11).
 *
 * "Art is containers & backgrounds only — no sprites." Every visual is a static
 * frame with an *empty middle* that the DOM fills with dynamic text/data. This
 * component is the single place that maps an ART_MANIFEST key onto a rendered
 * container, so the whole game inherits the constraint for free.
 *
 * Today each frame is styled with pure CSS (see `desk.css`). When an artist drops
 * a 9-slice PNG into `public/art/<key>.png`, the matching `.frame--<key>` rule can
 * switch to `border-image` with zero component changes — the seam is already here.
 */

import type { PropsWithChildren } from "react";

/** Keys from docs/ART_MANIFEST.md. Kept in sync so a typo can't invent a frame. */
export type ArtKey =
  // backgrounds
  | "desk-bg"
  | "title-bg"
  | "epilogue-bg"
  // containers / frames
  | "folder-closed"
  | "dossier-open"
  | "document-sheet"
  | "exhibit-frame"
  | "certificate"
  | "rulebook-cover"
  | "rulebook-spread"
  | "casebook-cover"
  | "casebook-page"
  | "stamp-base"
  | "slip-opinion"
  | "note-slip"
  | "bribe-envelope"
  // optional (pure CSS today)
  | "hud-plate"
  | "evidence-card"
  | "id-photo-frame";

type FrameProps = PropsWithChildren<{
  art: ArtKey;
  className?: string;
  as?: "div" | "section" | "aside" | "article";
  /** Accessible label for landmark frames. */
  label?: string;
}>;

export function Frame({ art, className, as = "div", label, children }: FrameProps) {
  const Tag = as;
  return (
    <Tag
      className={`frame frame--${art}${className ? ` ${className}` : ""}`}
      data-art-key={art}
      aria-label={label}
    >
      {children}
    </Tag>
  );
}
