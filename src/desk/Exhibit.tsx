/**
 * One exhibit image — the three-tier stack (critique.md B1): a baked asset if one has
 * been generated (`bakedArt`), else the procedural `ExhibitScene` floor. Used at two
 * sizes: `thumb` on the desk and `full` in the compare view.
 */

import type { Case } from "../engine/types";
import { bakedArt, type Role } from "./exhibitArt";
import { ExhibitScene } from "./ExhibitScene";

export function Exhibit({
  c,
  role,
  size,
}: {
  c: Case;
  role: Role;
  size: "thumb" | "full";
}) {
  const cls = `exart exart--${size}`;
  const baked = bakedArt(c, role);
  if (baked) {
    return <img className={cls} src={size === "thumb" ? baked.thumb : baked.full} alt="" aria-hidden />;
  }
  return <ExhibitScene c={c} role={role} className={cls} />;
}
