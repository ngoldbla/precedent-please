/**
 * The four fair-use factors as plain-language chips (DESIGN.md §3).
 * The player reasons about the chips directly; the game maps them to doctrine.
 * The casual ↔ authentic toggle swaps the labels without touching the data.
 */

import type { Factors } from "../engine/types";
import { chipsFor, chipLabel, type Terminology } from "../engine/factors";

export function FactorChips({ factors, term }: { factors: Factors; term: Terminology }) {
  const chips = chipsFor(factors);
  return (
    <ul className="chips" aria-label="Fair-use factors">
      {chips.map((chip) => {
        const yes = chip.value;
        // A chip reads "good for the defendant" when its YES/NO pushes toward fair use.
        const favorsFairUse =
          (chip.valence === "helps-fair-use" && yes) || (chip.valence === "hurts-fair-use" && !yes);
        return (
          <li
            key={chip.key}
            className={`chip chip--${yes ? "yes" : "no"} chip--${favorsFairUse ? "fair" : "against"}`}
          >
            <span className="chip__label">{chipLabel(chip, term)}</span>
            <span className="chip__val">{yes ? "YES" : "NO"}</span>
          </li>
        );
      })}
    </ul>
  );
}
