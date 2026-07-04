# Case Factory — plan for 50 fictional drills per real precedent

> **Status:** plan/design only. No cases are generated and no gameplay code changes in
> the PR that introduces this file. Execution happens in a later session (see §9).

## 1. Context & goal

*Precedent, Please* teaches copyright doctrine by having the player decide **fictional
practice cases** ("synopses") that mirror a real landmark, then face the **boss** — the real
case — which canonizes a rule into a permanent, growing rulebook. Today only **6** real
precedents are wired in (`src/content/precedents.ts`), each with **3** hand-authored drills.

We want, **per real precedent, a pool of 50 fictional drills**, so each playthrough draws a
**random, non-repeating assortment** before the boss; and we want to cover the **full
chronological arc** so the game communicates the **compounding, cumulative** nature of
precedent. Generated prose must read as **human-authored**, not samey/LLM. It will be produced
by a **massively parallel batch** of subagents.

### Locked decisions (from planning Q&A)

- **First run = the 21 copyright masters only.** They all fit the current engine unchanged.
  The 22 real cross-IP cases are **deferred** until the non-copyright engine adaptation is
  decided (§3a) — but the *fictional* "wrong venue → DISMISS" drill type stays available in
  run-1 pools (see §3).
- **AI-era cases are excluded** from the 50-drill model — they remain the open "you set
  precedent" finale (`DESIGN.md §6`; `evaluate()` throws on `isOpen`; the consistency scorer
  is unbuilt).
- **Docket = seeded shuffle, draw ~10 of the 50** per playthrough (shareable dockets).
- **Scope of the introducing PR = plan only.**

## 2. The source corpus already exists: `case-studies/`

The 45 real precedents live in `case-studies/` (`json/`, `markdown/`, `index.json`),
extracted from the *Intellectual Properties* game. Each `json/NN-*.json` is **richer than a
template** and is the direct input to generation:

```
case: { name, citation, court, year, parties[], outcome, keyHolding }
legalContext: { doctrines[], statutes[], relevantPrecedents[], keyFacts[] }
educationalNote, hypotheticalScenario, arguments: { strong[], weak[] }, tags[]
```

`hypotheticalScenario` + `arguments.strong/weak` + `keyFacts` are especially valuable — they
seed the drills' fact patterns and the mis-citation traps. **No user-supplied roster is
needed;** the pipeline maps `case-studies/*.json` → the engine's `Precedent`/`Case` shapes.

## 3. The critical fit problem: the engine is copyright-only, the corpus is all-IP

The engine has exactly **three stamps** (`INFRINGES / FAIR_USE / DISMISS`) and the **four
fair-use factors** — it models **copyright**. The 45 span patent, trademark, trade secret,
CFAA, antitrust, and procedure. You cannot build a 50-drill *doctrine* level around patent
obviousness inside a copyright examiner's Bureau.

**Approach — three roles; run 1 builds only the first** (leverages the existing `R-VENUE`
"wrong body of law → DISMISS" rule so nothing is wasted long-term):

| Role | What it becomes | ~count | Run 1? |
|---|---|---|---|
| **Masters** | Copyright/fair-use/ownership/copyrightability cases → a chronological level, each with a 50-drill pool + boss | ~16 from the folder **+ the 5 foundational built-ins not in the folder** (Baker, Feist, Sony, Harper & Row, Rogers) = **21 masters** (of which **6 already built**, **15 new**) | ✅ **yes** |
| **Cross-IP** | Patent/TM/trade-secret/CFAA **real cases** → masters/epilogue Easter eggs under a future non-copyright regime | ~22 | ⛔ **deferred (§3a)** |
| **Open finale** | The unsettled AI cases → the `isOpen` climax, no fixed key | ~4 | ⛔ excluded |

**Run 1 keeps venue distractors — as fiction.** The ~20% threshold-distractor slice of each
pool still rotates all six DISMISS gates, *including* wrong-venue (a fictional plaintiff suing
in the copyright Bureau over a trademark/patent). That drill type needs no engine change and no
real cross-IP case — the existing `Grumbly Foods v. Snack Rebel` synopsis already does exactly
this. Only the **22 real cross-IP case studies** wait on §3a.

### Triage of the 45 (starting point — the generation session finalizes borderline calls)

- **Copyright masters (build 50-drill pools):** 44 CCNV v. Reid (1989, ownership/work-for-hire) ·
  5 Campbell (1994, parody — *already built*) · 22 Lotus v. Borland (1995, method/idea → DISMISS) ·
  30 Suntrust (2001, parody) · 19 Bridgeport (2005, sampling) · 21 Jacobsen v. Katzer (2008, OSS
  license) · 37 Mattel v. MGA (2010, ownership) · 36 Tetris v. Xio (2012, expression vs. rules) ·
  14 Oracle v. Google copyrightability (2014) · 31 Cambridge UP v. Patton (2014, fair use) ·
  32 Drauglis (2015, Creative Commons attribution) · 42 Star Athletica (2017, separability/
  copyrightability) · 6 Williams v. Gaye (2018, substantial similarity → INFRINGES) · 38 Genius v.
  Google (2020, facts-not-owned lineage) · 4 Google v. Oracle (2021, fair use) · 12 Warhol v.
  Goldsmith (2023, **narrows Campbell**). *(Borderline, likely distractors: 20 Petrella — laches;
  25 No Doubt — right of publicity.)*
- **Cross-IP → venue distractors:** 1,2,3,13,26,27,29,35,41,43 (patent) · 7,8 (trademark) ·
  9,10,18,34,39 (trade secret) · 40,45 (CFAA) · 28,33 (license/venue) · 24 (antitrust/NIL).
- **Open finale (excluded from drills):** 11 Thaler v. Vidal · 15 Andersen v. Stability ·
  16 Thomson Reuters v. Ross · 17 NYT v. OpenAI.

> **Run-1 scope is settled: the 21 masters.** The one remaining open design decision is *how*
> the engine should later handle cross-IP cases (§3a) — deferred, and not on the run-1 path.

## 3a. Adapting the engine for cross-IP (IMPLEMENTED — Option B)

> **Status:** done. Option **B** shipped: a regime-aware engine keeps the single three-slot
> grader (`INFRINGES / FAIR_USE / DISMISS`) and drives the stamp faces, evidence chips,
> threshold phrasings, and Rulebook pages per `Regime` from `src/engine/regimes.ts`. Copyright
> plays identically (default regime). Four proof masters ship — trademark (Jack Daniel's, L22),
> patent (Alice, L23), trade secret (Waymo, L24), CFAA (Van Buren, L25). See "How B was built"
> below. The remaining ~18 cross-IP cases can now become masters using the same seam.

The engine modeled copyright: three stamps (`INFRINGES / FAIR_USE / DISMISS`) and the four
fair-use factors. Patent obviousness, trademark confusion, and trade-secret misappropriation
don't fit that. Three directions were weighed, cheapest → most ambitious:

- **A. Venue-only (no engine change).** Every non-copyright claim is DISMISS as wrong venue.
  Zero cost; already supported. Pedagogically shallow — the player never *reasons about* patent
  or trademark doctrine, only spots "not copyright." Good enough if cross-IP stays flavor.
- **B. Unified "does the claim survive?" abstraction (medium).** Generalize the three stamps to
  a regime-agnostic outcome (e.g. `UPHOLD / DEFENSE / DISMISS`) fed by per-regime factor sets
  (trademark: likelihood-of-confusion factors; trade secret: secrecy + misappropriation; patent:
  novelty/obviousness). One stamp UI, one grader shape, swappable rulebook pages per regime.
  Keeps the *Papers, Please* feel; most of the work is authoring factor models + rulebook copy.
- **C. Multi-regime Bureau (large).** Distinct stamp sets and inspection tools per IP regime,
  with the Bureau's "department" switching by case. Richest, but a major UI/engine build and a
  tonal shift from the tight copyright satire; roughly doubles master count.

Recommendation when the time comes: **B**, because it preserves the single-stamp loop and the
deterministic-key model while letting the ~22 cross-IP cases become real masters. **A** is the
fallback if cross-IP should stay a distractor gag.

### How B was built (the shipped design)

- **One grader, three SLOTS.** `Ruling` stays `INFRINGES / FAIR_USE / DISMISS` — now read as
  liable / affirmative-defense / no-claim. `resolveRuling` is byte-for-byte unchanged; per the
  locked framing, "invalid / no violation / not a secret / no mark" rides the **DISMISS** slot
  and the FAIR_USE slot is a true defense (non-infringing, nominative use, independent development,
  authorized access).
- **`Regime` + registry.** `Case`/`Level`/`Precedent` gain an optional `regime` (default
  `"copyright"`). `src/engine/regimes.ts` (`REGIMES`, `regimeOf`) supplies, per regime: the three
  stamp faces, the six threshold-gate phrasings + which Rulebook page each gate opens
  (`gateRuleId`), the `primaryRuleId` anchor, and the defense-slot lock (`defenseUnlockedBy` —
  copyright waits for Sony; cross-IP is open).
- **Factor chips generalize.** Copyright keeps `factors: Factors`; cross-IP cases author a generic
  `factorChips: FactorChip[]` (regime vocabulary) via `mkChip` presets in their master file.
- **Baseline grammar ships in the master.** A cross-IP master carries its regime's grammar in
  `MasterModule.baselinePrecedents`; the registry collects them (`MASTER_BASELINE_PRECEDENTS`) into
  the permanent rulebook. Every regime's grammar is permanent day-one; the Rulebook drawer only
  *shows* the active regime's pages. This is grading-safe because **regimes never share flip ids**
  — enforced by a regime-isolation test in `src/engine/evaluate.test.ts`.
- **Rotation.** When a level changes body of law, the briefing announces the new Division; the
  StampBar, evidence chips, Rulebook, and result labels all switch to that regime's vocabulary.
- **Verification.** `evaluate.test.ts` grades every generated case to its `intendedRuling`, checks
  regime isolation / registry completeness / rulebook scoping, and asserts the vocabulary reaches
  the desk (`deskEvidence` / stamp faces). Copyright behavior is unchanged.

## 4. Chronological spine & compounding

Order masters by decision year (**1879 Baker → 2023 Warhol**). Each master = one level = one
boss, grouped under its `Era`; diegetic filing years track real time
(`FOUNDATIONS`→2231, `1980s`→2232, …). The cumulative `permanent` rulebook grows across levels
(the engine's `activeIdsOf` already accumulates every prior `canonizes`), so a late-era drill
can legitimately turn on a rule handed down eras earlier — and on a **narrowing chain**
(Campbell 1994 → Warhol 2023; the Baker/Selden idea-method line → Lotus, Tetris). That stacking
*is* the compounding lesson.

Pedagogy occasionally outranks raw year (as the current build already does — Rogers 1992 is
taught *after* Campbell 1994 so the narrowed rule exists first). The `narrows`/`overrules` edges
in `legalContext.relevantPrecedents` drive ordering; a drill may reference only **earlier**
precedents (enforced in §6).

## 5. Generation architecture — split SKELETON from FLESH

**The grader ignores `factors` and all prose.** `evaluate()` → `resolveRuling()` computes the
answer purely from `baselineRuling` + ordered `flips[]` (last active flip wins); threshold
predicates and `factors` only feed the reason string and the on-desk chips. So **correctness is
a small structured skeleton — machine-checkable — and an LLM never touches it.**

- **Stage 0 — Planner (deterministic code, no LLM).** For master `P` at chrono index `k`,
  compute its active rulebook (baseline + all canonized `< k` + `P`), then emit **50 decided
  case specs**: skeleton (`baselineRuling`, `flips`, threshold predicates, `factors`,
  `controllingPrecedentId`, `claim.citedPrecedentId/citedCorrectly`, `era`, `year`, `isBoss`) +
  variation coordinates + difficulty tier. Answer-key correct **by construction**; reproducible
  from a seed. Per-pool mix: ~55% on-doctrine flips · ~15% counter-examples · ~20% threshold
  distractors (rotate the 6 DISMISS gates; incl. cross-IP venue) · ~10% mis-citation / narrowing
  callbacks.
- **Stage 1 — Fan-out prose (LLM subagents, ~1,000+ in parallel).** One agent per spec; writes
  **only** prose fields, grounded in the master's `hypotheticalScenario`/`keyFacts`; returns a
  schema-valid `Case` via **structured output**.
- **Stage 2 — Deterministic validator (code, runs the real engine).** Reject unless: schema/enum
  valid; `resolveRuling(case, activeIds) === spec.intendedRuling`; threshold coherence (exactly
  the intended gate trips, no stray gate on a merits case); **factor coherence** (chips actually
  derive the answer); `flips` reference only precedents active by index `k`; `year` in era band;
  `id` unique. Failures → return the specific violation for a bounded retry, or resample.
- **Stage 3 — Voice / anti-LLM critic (cheap LLM).** Rubric-scores for human voice (no
  "delve/tapestry/rich/nestled" tells, sentence-rhythm variety, concrete nouns, satirical-but-
  accurate) and rewrites failing prose **without touching skeleton**, then re-validates.
- **Stage 4 — Dedup (code).** Fingerprint (party archetype + `kind` + copying-medium + scenario
  n-grams + caption); reject collisions **within a pool and across the whole corpus**; resample.
- **Stage 5 — Assembly (code).** Write pools to `src/content/pools/<precedent-id>.ts` (or JSON
  for bundle size); wire into levels; replace the hardcoded `ANSWER_KEY` with a structural test.

## 6. Voice — how 2,000+ cases avoid sounding samey / LLM

Style guide distilled from the existing 18 drills (full analysis lives with this plan):

- **Length budgets:** caption 3–6 words `X v. Y`; summary 1–2 sentences (~16–30 words merits, up
  to ~45 for traps, often a punchy closing fragment); claim 1 sentence merits / 2 for traps &
  flips; exhibit title 2–5 words; boss epilogue 2–3 sentences ending on cultural fallout.
- **Naming:** corporations = two-morpheme portmanteaus (`StreamGuard`, `BoxScore Bot`);
  individuals = `Role Surname` (`Muralist Vane`); infringers = guilt-telegraphing
  (`Poster Pirate`, `BootlegBarn`); **bosses use real party names**.
- **Satire delivery:** scare-quote the plaintiff's maximalist rhetoric; satirical in voice,
  accurate in substance.
- **Worldbuilding:** "the Bureau," "Life + 500 years," takedown bots; registration numbers use
  real USCO prefixes (`TX/VA/PA/SR`) with year-echoing digits, forged ones use impossible
  formats; **never present-day years**; exhibit `kind` stays within the 8-value CSS-motif set
  (prose carries the variety, not new media types).
- **Five variety axes**, assigned **combinatorially** in Stage 0 so diversity is *guaranteed*,
  not hoped: party archetype · work `kind` · copying-medium · case function · claim register.
- **Reusable teaching device:** contrast pairs sharing one original work but flipping the stamp
  (the existing `StreamGuard` private-taping vs. bootlegger pair).

## 7. Engine & test changes (specified now, built in the generation session)

Roster-independent; could be a separate small PR ahead of generation:

- **Seeded draw:** add a PRNG (`mulberry32`) + `seededShuffle`; in `src/state/useCampaign.ts`
  draw `DRAW_COUNT` (~10) from each level's pool in `levelSlice`/`init`; add a per-level
  `masteryTarget` = drawn count; update the `passed.length >= lvl.synopses.length` check and
  `mastery.target`. Guarantee each drawn set holds ≥1 threshold distractor and ≥1 counter-example,
  ramped easy→hard.
- **Level shape:** keep `synopses` as the 50-case **pool**; the draw selects the playable ~10.
- **Test rework:** replace `ANSWER_KEY` in `src/engine/evaluate.test.ts` with a structural
  invariant (for every pool case assert `resolveRuling` under the level-active rulebook equals
  the spec's recorded ruling) + the existing invariants (unique ids, `canonizes ===
  workingPrecedentId`, valid precedent refs, `activeDuring` for flips, all three rulings appear).
- **Cosmetic:** make `App.tsx` "Six doctrines" / "Three reversals" strings dynamic.

## 8. Risks & other considerations

1. **Legal accuracy.** Holdings/quotes/`narrows` edges must be right; a closed-book fact-check
   pass validates each master against its own `case-studies/*.json` (never the open web).
2. **AI-era finale still owes a consistency scorer** — excluded here, noted so it isn't lost.
3. **Scale/cost.** Run 1 = 21 masters × 50 ≈ **1,050 drills** × (generate + validate + critic +
   retries). **Pilot-gate strongly recommended:** run **one** master's 50-pool first for review,
   tune the style guide, then fan out the other 20.
4. **Bundle size.** ~1,000+ cases as TS may bloat the build → prefer JSON data + lazy-load per
   era, or code-split pools.
5. **Determinism.** The draw must be **seeded** (Daily-Docket shareability), never `Math.random`.
6. **Human QA.** The batch emits a per-pool review CSV (caption, ruling, function, difficulty)
   for spot-checking even after automated validation.
7. **Recurring characters (`DESIGN §7`)** — optional 6th variation axis: reserve a few party
   names to recur across a pool / across eras for narrative texture.

## 9. Execution order (later session) & verification

1. Finalize the **21-master** list + chronological order (resolve the two borderline folder
   cases, Petrella and No Doubt — in or out). Cross-IP (§3a) and the AI finale stay out.
2. Build the Stage-0 planner, the deterministic validator (Vitest), and the §7 engine/test
   changes. Gate: `npm test` green with the new structural test.
3. **Pilot:** generate one master's 50-pool through Stages 1–5; human review.
4. Fan out the remaining 20 masters as a parallel batch; `log()` any spec that exhausts retries
   so nothing is silently dropped.
5. Assemble pools, wire levels, run: full validator over all pools green; a seeded playthrough
   smoke test (à la `docs/ux-research/playthrough-driver.mjs`) confirms a level draws ~10, ramps,
   and the boss canonizes; bundle-size check.

**Verification for the introducing PR (plan only):** this doc renders; no code/gameplay change,
so `npm test` stays green.
