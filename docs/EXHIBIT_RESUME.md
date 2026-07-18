# Exhibit Art — Resume Note

Where the baked exhibit-art production stands, and exactly how to finish it later.
Production is **paused on purpose** — the early/mid game is fully illustrated; the
late-game cross-IP levels are not yet. Nothing here needs doing now; this note exists so
a future session can pick up cleanly.

> The authority on spend is always `scripts/artifact-spec/spend-ledger.json` (it records
> every API call with its dollar cost). Read it first, before trusting any number below.

## Snapshot (as of commit `97c7244`)

- **862 pairs wired** into `src/content/exhibitManifest.ts` — these render in-game.
- **902 pairs on disk** in `public/art/exhibits/`. The extra **40 are genuine-divergence
  validation fails**, left unwired on purpose (they keep the procedural floor rather than
  mislead a player). They can be cheaply re-rolled — see below.
- **$8.06 spent** lifetime, all on fal.ai Ideogram V4 **instant** tier at **QUALITY**.
- **Coverage: levels L1–L23 complete**, plus L24 drills S01–S19. The player meets
  uninterrupted authentic artifacts from the start of the campaign.

## What remains

**Frontier: `L24-BOSS` + `L24-S20` → all of L31** — **355 cases, ≈ $3.14** at instant
QUALITY (~$0.009/case). This is entirely the **cross-IP domains**: trade-secret (L24,
L27, L29, L30, L31), CFAA (L25, L28), and trademark (L26). Their exhibits are engineering
documents, access screens, and brand marks rather than albums and book pages.

## How to resume (one command)

The `campaign` batch generates in campaign order (the order players meet levels) and
**auto-skips any case whose `file_a`/`file_b` already exist on disk**, so it resumes
exactly at the frontier — no bookkeeping needed.

```sh
# 1. Dry-run first (omit --spend): prints the remaining count and the dollar estimate.
npx vite-node scripts/gen-exhibits-fal.ts -- --batch campaign --prefer-diptych

# 2. Generate. --max-usd is the HARD budget guard; a charge is written to the ledger
#    BEFORE each call, so an abort can never lose or exceed the budget.
FAL_KEY=… npx vite-node scripts/gen-exhibits-fal.ts -- \
  --spend --batch campaign --prefer-diptych --max-usd 3.25
```

To finish the whole game in one go, `--max-usd 3.5` covers the ~$3.14 remainder plus a
little headroom for re-rolls. For a partial run, any smaller `--max-usd` stops at a clean
frontier and the next run continues from there.

## After generating — gate, wire, ship

```sh
# Re-roll any safety-filter blocks the run reports (see "Needs manual re-roll: …" line):
FAL_KEY=… npx vite-node scripts/gen-exhibits-fal.ts -- --case L27-S13 --nudge 1234 --spend --max-usd 0.10

# Gate every pair and wire the passing ones into the manifest:
npx vite-node scripts/validate-exhibits.ts -- --accept-manual

# Confirm nothing broke, then commit + push the new webp + manifest:
npm run build && npx vitest run
```

`validate-exhibits.ts` writes only passing pairs into `src/content/exhibitManifest.ts`;
everything else keeps the procedural floor, so a bad generation can never reach a player.

## Gotchas learned this run (save yourself the rediscovery)

1. **fal's `fast` tier has a stricter safety filter than `instant`.** The whole campaign
   ran on `instant` at `--speed QUALITY` (the default) for this reason. If you try `fast`
   for quality, expect more `content_policy_violation` blocks; they fall back to instant.
2. **Safety-filter-sensitive subjects**, seen blocking repeatedly: trophy-hunting,
   plantation/slavery framing, celebrity-portrait/silkscreen, alcohol trade dress, and
   doll/figurine + "edgy". Two fixes, in order of preference:
   - Transient (output-side) blocks usually clear with a different seed: add `--nudge <n>`.
     The driver already auto-retries once with a nudged seed before skipping.
   - Persistent (semantic) blocks need a reworded subject. **Never edit the case data.**
     Add an entry to `SUBJECT_OVERRIDE` in `scripts/artifact-spec/rules.ts` (the drill-case
     analogue of `BOSS_BESPOKE`) that neutralizes the depicted subject while keeping the
     legal clue intact — see the existing `L9-S21` / `L21-S9` entries as models.
3. **The validation gate is `hue`-primary** (`CLASS_GATES` in `scripts/artifact-spec/rules.ts`).
   Palette-histogram distance reliably separates "same work" (copy/partial) from
   "re-skinned" (reworked). The 32×32 luma `struct` metric is **advisory only** — it
   false-fails near-identical forms, code screens, and diptych splits (it was recalibrated
   away from `struct` after the first full run over-rejected 280 good pairs). If you tighten
   the gate, eyeball a sample of the new fails before trusting the count.
4. **The 40 unwired divergence fails** are worth a cheap re-roll pass: they are real
   hue-divergence cases (mostly `reworked` where B didn't change palette enough). Re-roll
   with a fresh `--nudge` and re-validate; each is ~1¢.

## In-game check

```sh
npm run dev
```

Open a wired case and its exhibit compare view (`src/desk/ExhibitDrawer.tsx`): the baked
WebP replaces the procedural SVG, with the DOM title/caption/year tags composited on top.

---

See `docs/EXHIBIT_COMMISSION.md` for the full commission workflow and the per-archetype
doctrine table; this note is just the "where we are / how to finish" summary.
