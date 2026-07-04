/**
 * A CSS/text motif standing in for case-specific exhibit art we never draw
 * (DESIGN.md §11). Shared by the desk thumbnails and the Exhibit drawer.
 */
import type { Exhibit } from "../engine/types";

export const MOTIF: Record<Exhibit["kind"], string> = {
  album: "◉",
  code: "</>",
  book: "▤",
  photo: "▦",
  sculpture: "◈",
  film: "▷",
  logo: "❖",
  form: "▥",
};
