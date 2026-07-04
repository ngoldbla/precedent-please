# Precedent, Please

*A Papers, Please–style copyright-examiner sim. Fully deterministic, no API key, ever.*

Disputes land on your desk; you stamp **INFRINGES / FAIR USE / DISMISS** by checking
the facts against a Rulebook that *grows* as real precedents (Feist, Campbell,
Warhol…) get handed down. See [`DESIGN.md`](./DESIGN.md) for the full design.

This repo is the **prototype** on the locked stack (DESIGN.md §10) — the desk view,
the deterministic rules engine, and a full six-level campaign. It is the foundation,
not a throwaway.

## The loop (DESIGN.md §4, §8)

The game is a ladder of **levels**, one doctrine each, mirroring how case law forms:

1. **Briefing** — a *working rule* is assigned to the Rulebook (provisional).
2. **Drill** — scrutinize the level's fictional **synopses** against the rulebook and
   stamp **INFRINGES / FAIR USE / DISMISS**. Pass them all to prove mastery; **3
   strikes collapses** the docket and you re-drill.
3. **Boss** — the real landmark case reaches the high bench. Harder, with a twist.
4. **Canonize** — deciding it correctly makes the rule **permanent law**, carried into
   every later level, sometimes **narrowing or overruling** an earlier rule so the
   same facts resolve differently from then on.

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
| [`src/engine/`](./src/engine) | The schema (`types.ts`), the pure grader (`evaluate.ts` — `resolveRuling` with ordered `flips`, precedent-sourced reasons), the factor-chip vocabulary (`factors.ts`), and Vitest coverage. |
| [`src/content/`](./src/content) | Six baseline "grammar" rules + six boss precedents, and the six-level campaign (`levels.ts`) — 18 drill synopses + 6 real-case bosses mapped to correct stamps. Authorable without touching engine code. |
| [`src/desk/`](./src/desk) | The desk view — dossier, exhibit frames, certificate, factor chips, Rulebook (permanent vs working), the three stamps, and the briefing / result-flash / boss-intro / canonize cards. |
| [`src/state/useCampaign.ts`](./src/state/useCampaign.ts) | The level phase machine: briefing → drill (docket/result) → collapse → boss → canonize → next. |
| [`docs/CASE_TEMPLATE.md`](./docs/CASE_TEMPLATE.md) | How to author levels, synopses, and bosses (the authoring kit). |
| [`docs/ART_MANIFEST.md`](./docs/ART_MANIFEST.md) | The containers-and-backgrounds art checklist. |
| [`public/art/`](./public/art) | Where art PNGs drop in. Empty by design — every frame renders in pure CSS today. |

## Two design constraints made first-class in code

- **Deterministic (DESIGN.md §9).** All content is authored data; `evaluate()` is a
  pure function. The same inputs always grade the same way — the basis for a
  seed-shareable Daily Docket with no server.
- **Containers, not sprites (DESIGN.md §11).** Every visual is a `<Frame art="…">`
  keyed to an art-manifest name. Today each frame is CSS; dropping a 9-slice PNG
  into `public/art/<key>.png` swaps it in with no component changes.

## What it proves

Read the plain-language factor chips → cross-check the Rulebook → **STAMP**. Drill a
doctrine to mastery, then decide its landmark boss to make it permanent law. Because
precedents accumulate and **narrow** each other, the same facts resolve differently
as the campaign advances — a satire case reads FAIR USE under the Parody Rule, then
INFRINGES once Rogers v. Koons narrows it. A casual ↔ authentic terminology toggle
swaps plain chips for full doctrinal vocabulary, so the same build doubles as a
teaching tool.
