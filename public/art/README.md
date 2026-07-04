# `public/art/` — drop art here

This is the final home for the container/background PNGs described in
[`docs/ART_MANIFEST.md`](../../docs/ART_MANIFEST.md). It is intentionally empty:
the prototype renders every frame in pure CSS today, so the game is fully playable
with **zero art assets**.

## How the seam works

Every frame in the UI is a `<Frame art="<key>">` (`src/desk/Frame.tsx`) that emits
`class="frame frame--<key>"`. The CSS in `src/styles/desk.css` currently draws each
`.frame--<key>` with gradients/borders. To swap in real art:

1. Export the frame as a 9-slice-friendly PNG named exactly `<key>.png`
   (e.g. `dossier-open.png`), per the manifest.
2. Drop it in this folder. Vite serves it at `/art/<key>.png`.
3. In `desk.css`, replace that rule's `background`/`border` with, e.g.:

   ```css
   .frame--dossier-open {
     border-image: url("/art/dossier-open.png") 24 fill stretch;
     border-width: 24px;
   }
   ```

No component or logic changes are required — the art keys are the contract.

## Keys the prototype uses today

`title-bg` · `desk-bg` · `dossier-open` · `document-sheet` · `exhibit-frame` ·
`certificate` · `rulebook-spread` · `slip-opinion` · `epilogue-bg` · `hud-plate`

`title-bg` is wired on the cold-open splash (`src/desk/Welcome.tsx`, class
`frame--title-bg`). It renders a vignette-over-charcoal today; drop `title-bg.png`
here and add one `background-image` line to `.frame--title-bg` in `desk.css` to swap
it in. The vignette doubles as a legibility scrim, so the wordmark stays readable.

The remaining manifest keys (`folder-closed`, `casebook-*`, `stamp-base`,
`note-slip`, `bribe-envelope`, …) land as later build-order streams (DESIGN.md §12)
come online.
