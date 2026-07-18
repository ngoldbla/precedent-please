# Exhibit Commission Runbook

How to turn `docs/exhibit-commission.csv` into baked exhibit art — and how to be sure
every generated pair keeps its level playable.

> **Resuming a paused run?** See [`EXHIBIT_RESUME.md`](./EXHIBIT_RESUME.md) for the
> current coverage snapshot and the one-command way to pick up at the frontier. This
> runbook is the full reference; that note is the "where we are / how to finish" summary.

## What the CSV is

One row per case (**all 1,257** drills and bosses). Regenerate any time content changes:

```sh
npx vite-node scripts/gen-artifact-spec.ts
```

Each row is simultaneously:

- **A commission brief** — `prompt_a` / `prompt_b` (and `diptych_prompt` where a
  single two-panel generation is possible) are paste-able into any text-to-image
  service, plus `negative_constraints`, `seed_a`/`seed_b`, and target `file_a`/`file_b`.
- **A QA sheet** — `similarity_spec` (what MUST match), `difference_spec` (what MUST
  differ), `clue_sentence` (what the contrast tells the player — or a warning that the
  art must stay silent), and `validation_check` (the exact gate the output must pass).

### The doctrine behind every row

**The picture shows *similarity*, never *legality*** (docs/ART_MANIFEST.md carve-out,
`src/desk/exhibitArt.ts`). Exhibit B is always a *controlled edit* of Exhibit A:

| `archetype` | The pair must read as… | Gate |
|---|---|---|
| verbatim-copy | the same work, resold | `copy` |
| neutral-threshold | an ordinary copy — **the real clue is off-canvas** (forged seal, wrong venue, dates…) | `copy` |
| transformative-rework | same bones, entirely new skin | `reworked` |
| independent-creation | two unrelated works of the same genre | `independent` |
| method-shared / facts-copied | the same system/data re-dressed | `partial` |
| fragment-taken | B is a small piece of A | `manual` |
| brand-confusion / secret-exfiltration / access-screens | regime-specific similar pairs | `partial`/`manual` |
| abstract-patent | schematic vs. working embodiment of one idea | `manual` |

`tier` stages the commission: **P0** = the 24 built-in cases (the playable spine),
**P0b** = the 25 master bosses, **P1** = the first 8 drills of each master pool,
**P2** = the rest.

## Generating on fal.ai (Ideogram V4)

Budget is **dollar-based via `--max-usd`** (fal bills Ideogram V4 per megapixel, not per
"credit"). Every API call — with its cost — is recorded in
`scripts/artifact-spec/spend-ledger.json` *before* it fires, so commit the ledger and
treat it as the source of truth. The script refuses to exceed `--max-usd` (a legacy
`--max-credits` call-count cap also still works). Runs default to the `instant` tier at
`--speed QUALITY`.

```sh
# Always dry-run first (default — prints the plan and the bill, calls nothing):
npx vite-node scripts/gen-exhibits-fal.ts

# Pilot (10 pairs, 17 instant credits, includes 3 diptych trials):
FAL_KEY=… npx vite-node scripts/gen-exhibits-fal.ts -- --spend --max-credits 17

# After pilot review & threshold calibration — P0 finals on the fast tier:
FAL_KEY=… npx vite-node scripts/gen-exhibits-fal.ts -- --spend --batch p0 --tier-model fast --max-credits 48

# Cherry-pick retries:
FAL_KEY=… npx vite-node scripts/gen-exhibits-fal.ts -- --case L1-S2 --spend --max-credits 2
```

Modes: **pair** = two generations sharing a seed (2 credits; `independent` rows use
distinct seeds); **diptych** = one 2:1 generation split at the gutter (1 credit,
guarantees coherence — the pilot decides if it wins; add `--prefer-diptych` to default
to it wherever a row is eligible).

> **Process gate (user-approved):** after the pilot, STOP and review the images before
> any fast/regular credits are spent.

## Validating (the playability gate)

```sh
npx vite-node scripts/validate-exhibits.ts                    # report + wire manifest
npx vite-node scripts/validate-exhibits.ts -- --accept-manual # after human review
```

Checks every generated pair against its row's `gate_class` (thresholds in
`scripts/artifact-spec/rules.ts` → `CLASS_GATES`, now calibrated **hue-primary** against a
full 900-image run — palette distance separates "same work" from "re-skinned"; the luma
`struct` metric is advisory only), plus WebP format/size checks. Only passing pairs are
written into `src/content/exhibitManifest.ts`; everything else keeps the procedural floor,
so a bad generation can never mislead a player. Exits 1 on failure (CI-friendly).

`manual`-gate pairs (cross-medium, fragments, patent schematics) print their metrics
and wait for a human; wire them with `--accept-manual`.

### Human checklist (every wired pair)

1. **No baked UI text** — titles/captions/year tags are DOM overlays; text *inside* the
   artifact (a form's fields, a logo wordmark) is fine and must use fictional names only.
2. **No verdict leakage** — nothing in either image hints INFRINGES/FAIR USE/DISMISS
   (no gavels, seals, X marks); for `neutral-threshold` rows this is the entire point.
3. **The clue reads** — check the row's `clue_sentence` against the pair at a glance.
4. **Thumb legibility** — the 240px thumb must still communicate in the dossier.
5. **No real-world resemblance** — no recognizable brands, artworks, or people.

## In-game verification

```sh
npm run dev
```

Open a case whose pair was wired and open the exhibit compare view — the baked art
should replace the procedural SVG, with the DOM title/caption/date tags composited on
top (full-screen compare: `src/desk/ExhibitDrawer.tsx`).
