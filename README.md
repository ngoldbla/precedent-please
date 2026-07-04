# Precedent, Please

*A Papers, Please–style copyright-examiner sim. Fully deterministic, no API key, ever.*

Disputes land on your desk; you stamp **INFRINGES / FAIR USE / DISMISS** by checking
the facts against a Rulebook that *grows* as real precedents (Feist, Campbell,
Warhol…) get handed down. See [`DESIGN.md`](./DESIGN.md) for the full design.

This repo is the **prototype scaffold** on the locked stack (DESIGN.md §10) — the
desk view, the deterministic rules engine, and the first-era content. It is the
foundation, not a throwaway.

## Run it

```bash
npm install
npm run dev        # play the desk at the printed localhost URL
npm test           # Vitest — engine + content-integrity coverage
npm run build      # static site into ./dist (no server, no API key)
```

## What's here

| Path | What |
|---|---|
| [`src/engine/`](./src/engine) | The schema (`types.ts`), the pure grader (`evaluate.ts`, `resolveRuling`), the factor-chip vocabulary (`factors.ts`), and Vitest coverage. |
| [`src/content/`](./src/content) | Six first-era precedents as Rulebook pages + twelve fictional analogous cases mapped to correct stamps. Authorable without touching engine code. |
| [`src/desk/`](./src/desk) | The desk view — dossier, exhibit frames, certificate, factor chips, Rulebook, the three stamps, SLIP OPINION and epilogue cards. |
| [`src/state/useDocket.ts`](./src/state/useDocket.ts) | The phase machine: slip opinion → desk → epilogue → done. |
| [`docs/CASE_TEMPLATE.md`](./docs/CASE_TEMPLATE.md) | How to author a case (the authoring kit). |
| [`docs/ART_MANIFEST.md`](./docs/ART_MANIFEST.md) | The containers-and-backgrounds art checklist. |
| [`public/art/`](./public/art) | Where art PNGs drop in. Empty by design — every frame renders in pure CSS today. |

## Two design constraints made first-class in code

- **Deterministic (DESIGN.md §9).** All content is authored data; `evaluate()` is a
  pure function. The same inputs always grade the same way — the basis for a
  seed-shareable Daily Docket with no server.
- **Containers, not sprites (DESIGN.md §11).** Every visual is a `<Frame art="…">`
  keyed to an art-manifest name. Today each frame is CSS; dropping a 9-slice PNG
  into `public/art/<key>.png` swaps it in with no component changes.

## The loop it proves

Read the plain-language factor chips → cross-check the Rulebook → **STAMP**. A
SLIP OPINION hands down a new precedent mid-docket and *re-grades what "correct"
means* — the same facts that read INFRINGES yesterday flip to FAIR USE today. After
each ruling, an epilogue card reveals the real case it mirrored. A casual ↔
authentic terminology toggle swaps plain chips for full doctrinal vocabulary, so
the same build doubles as a teaching tool.
