# Response to the Playthrough Critique — Suggestions, Point by Point

*A companion to [`critique.md`](./critique.md). It answers every point that review
raised, in the same order, with two tiers each:*

- **▸ Near-term** — a pragmatic fix that reuses the engine we already have (the
  precedent/`flip` grader, `decisiveFactorKeys`, `factorChips`, seeded draws). Buildable
  now, low risk.
- **▸ Stretch** — a bolder redesign that changes what the game *is*, not just how it
  reads. Bigger lift, flagged as such.

Where a suggestion has already shipped in this branch it's marked **✅ done in this
branch** with the files touched, so this doc doubles as an implementation backlog.

A quick map of the machinery every suggestion leans on, so the ideas stay concrete:

| Concept | Where it lives |
|---|---|
| Grading (baseline → `flip`s, last active flip wins) | `src/engine/evaluate.ts` (`resolveRuling`, `evaluate`) |
| "Same facts, new law" narrowing | ordered `flips` + `Precedent.narrows` (`src/engine/types.ts`) |
| Which chip is "the answer" | `Case.decisiveFactorKeys` → `src/desk/evidence.ts` → `Desk.tsx:68` |
| Exhibit art | single glyph in `src/desk/motif.ts`, rendered `Desk.tsx:47`, enlarged in `ExhibitDrawer.tsx` |
| Economy | `state.salary` (`useCampaign.ts:286/302/312`), shown `Hud.tsx:63` |
| Docket draw / collapse re-drill | `drawnSynopsisIds` (`useCampaign.ts:146`), re-drawn identically at `:325` |
| AI-era "open" cases | `Case.isOpen` (`types.ts:263`); `evaluate()` **throws** on it (`evaluate.ts:147`); **zero** content sets it |

---

## A. Protecting what already works ("What's fun")

The review is right that the premise, the narrowing beat, and the regime rotations are
the assets. The risk isn't that they're bad — it's that they're **under-staged**.

### A1. The narrowing "aha" (Campbell → Rogers v. Koons) appears once and is easy to miss

This is the design's best teaching moment (`resolveRuling` letting the *last active
flip* win — `evaluate.ts:32`). It fires on exactly two authored cases (`L6-S1`,
`L6-BOSS`) and then never again.

- **▸ Near-term.** Make the flip *felt*. On the `CanonizeCard`, when the newly-canonized
  precedent has a non-empty `narrows: []` (e.g. `rogers-koons` narrows `campbell-acuff`),
  render a "**SAME FACTS — NEW LAW**" ribbon over the existing narrows callout
  (`CanonizeCard.tsx`), then seed the *next* docket so a case the player already ruled
  on re-appears first and now grades the other way. The data to detect this is already
  there (`Precedent.narrows`); it's a display + draw-order change.
- **▸ Stretch.** A **"Precedent Ledger"** view: a small timeline for a handful of
  landmark fact-patterns showing their outcome *flipping* as each rule canonizes
  (INFRINGES → FAIR USE → INFRINGES). It's a pure read over `flips` + the player's
  `permanent` set — the clearest possible visualization of "you are writing case law,"
  and it turns a one-time beat into a persistent artifact the player can revisit.

---

## B. The core loop ("What's boring or weak")

### B1. Nothing to inspect — the desk is two-thirds empty

The single biggest note, and correct. `.claim{margin-top:auto}` (`desk.css:478`) pins
content to the top and bottom; exhibits are two 44px stripe placeholders
(`desk.css:361`) whose only content is one glyph from `motif.ts`; "Compare exhibits"
enlarges the *same* stripe (`ExhibitDrawer.tsx`, `desk.css:971`). There is no act of
looking.

- **▸ Near-term.** Two moves, no new engine:
  1. **Reclaim the dead space.** Drop `.claim{margin-top:auto}` and let the exhibits be
     the vertical anchor of the desk, sized up, centered.
  2. **Make the two works actually differ.** Replace the single `MOTIF` glyph with a
     small **procedural SVG swatch** seeded from the work's `title`/`caption` (a few
     colored blocks, a shape grid, a waveform for `album`, a code-lines pattern for
     `code`). Give the *accused* swatch a seeded, tunable delta from the *work* swatch —
     nearly identical when `market.substitutes`/copying is high, clearly different when
     it isn't. Now "Compare exhibits" shows **two pictures you can eyeball**, and the
     stripe placeholder is gone. Still pure CSS/SVG — consistent with the README's
     "containers, not sprites" stance, just containers that carry signal.
- **▸ Stretch.** Turn inspection into the verb (see B4). In `ExhibitDrawer`, render the
  two works overlaid or side-by-side with a **seeable "similarity"** the decision hinges
  on: matching color regions to spot, a **filing date that contradicts the claim**
  (drive off the `accusedPredatesOriginal` / `year` fields the engine already grades),
  a **registration seal** that's forged vs. genuine (the `registration.valid` field
  already exists and already gates a DISMISS). The player *finds* the dispositive fact
  in the exhibit instead of reading it in a chip — which is exactly the `Papers, Please`
  soul the review is asking for.

### B2. The game hands you the answer ("decides this")

`evidence.ts` marks one chip `deciding` and `Desk.tsx:68` prints "decides this" beside
it; threshold/doctrine cases collapse to a single pre-answered chip
(`evidence.ts:61-71`). Great for a tutorial, fatal for a puzzle — and it's on the bosses
too.

- **▸ Near-term.** Gate the crutch. Add an optional `tutorial?: boolean` to `Level`
  (`types.ts:286`), thread it `App → Desk`, and only render the `deciding`/"decides
  this" affordance when `level.tutorial` **and not** `c.isBoss`. Keep it on for L1–L2 as
  scaffolding, then the player must weigh the chips themselves; bosses never show it.
  `evidence.ts` still computes `deciding` internally (the grader and reversal text rely
  on `trippedGate`), we just stop *displaying* the tag. One field, one conditional.
- **▸ Stretch.** A **"weigh the factors" pre-stamp step**: before stamping a merits
  case, the player sorts each `factorChip` into *favors liability* / *favors defense*
  (the `valence` is already authored on every chip — `factors.ts`), then stamps. Score
  the sort against `decisiveFactorKeys` and surface it in the reversal explanation
  ("you had the factors right but read the balance wrong"). This makes the chips an
  input to reason over, not an answer key to transcribe — and it's a genuine second
  interaction (see B4) built entirely from data that already exists.

### B3. Pay is a number that does nothing

`state.salary` accrues (`useCampaign.ts:286/302/312`) and shows in the HUD
(`Hud.tsx:63`) but is never spent — a vanity scoreboard.

- **▸ Near-term (pick one).**
  - **Give it a floor.** A per-division **quota**: "clear $N before the boss unlocks."
    The number now gates progress, so a sloppy docket (−$5 per reversal) has a cost. All
    the plumbing (`salary`, `strikes`, phase gating) is already in `useCampaign.ts`.
  - **Or spend it.** A tiny store between divisions: buy a **hint token** (reveal one
    chip's valence on a hard case), or **unlock the Authentic vocabulary early** instead
    of it being a free toggle. Pay becomes a currency with a sink.
  - **Or cut the counter.** If neither ships, hide `pay` — an idle number reads as
    unfinished, which the review noticed immediately.
- **▸ Stretch.** A light *Papers, Please* economy: a between-division **"ledger day"**
  with a fixed cost (bench upkeep / clerk's salary) that must be met from accrued pay,
  with a soft-fail (a warning, a docked bonus) rather than a hard game-over. This is the
  "can I make rent" tension the review explicitly missed, reusing `salary` as-is.

### B4. The loop never mechanically evolves — there is no second verb

Read chips → stamp → next, ~300×. Vocabulary rotates (trademark, CFAA); the
*interaction* never does.

- **▸ Near-term.** Introduce **one** genuinely different case shape and let it recur:
  a **multi-issue boss** that needs *two* stamps (e.g. "copyrightable? → then fair use?"
  — literally the two Oracle phases). The grader already supports staged outcomes via
  ordered `flips`; the addition is a `subIssues: Case[]`-style boss and a StampBar that
  collects two rulings before grading. Even one such case per division breaks the
  monotony and models how real appellate decisions stack.
- **▸ Stretch — ship the AI-era open cases (the game's best unbuilt idea).** The ending
  promises cases "graded on your *consistency* with your own precedents." The scaffolding
  is half-there and half-actively-broken: `Case.isOpen` exists (`types.ts:263`), the CI
  answer-key field `intendedRuling` exists, **but `evaluate()` throws on `isOpen`**
  (`evaluate.ts:147`) and **no content sets it**. To make it real:
  1. **Author** a handful of `isOpen: true` finale cases (AI-training / generative-output
     fact patterns) with **no `flips`** — deliberately no "right" answer — plus an
     `intendedRuling` used only for tie-breaking/telemetry.
  2. **Replace the throw** with a *consistency scorer*: for an open case, don't reverse.
     Instead compute the direction the player's *own* active precedents lean (walk the
     player's `permanent` set + each precedent's `narrows`/baseline, tally toward
     liability vs. defense on the case's `factorChips`), compare it to the stamp, and
     return a **"consistency %"** verdict variant (`Verdict` gains an `open` outcome
     alongside `correct`/`reversed`). No case gets marked wrong; the feedback is "this
     ruling is / isn't consistent with the law *you* wrote."
  3. **Surface** it as a distinct finale phase with its own card (a sibling of
     `CanonizeCard`), closing the loop the graduation screen opens.
  This is the most original thing the design has, and right now it is literally
  `throw new Error`. Building it is the single highest-leverage move on this list.

### B5. Collapse punishes with pure repetition

Three strikes → re-drill `drawnSynopsisIds(levelIndex)` (`useCampaign.ts:325`), which is
**deterministic in the level**, so you re-type the identical seeded set.

- **▸ Near-term ✅ near-trivial.** The master pools are **larger than `DRAW_COUNT` (10)**,
  so a different seed yields a genuinely fresh subset. Thread a `retryCount` into the
  collapse transition and fold it into the seed:
  `seededShuffle(ids, (DOCKET_SEED ^ (levelIndex+1) ^ (retryCount<<8)) >>> 0)`
  (`drawnSynopsisIds`, `useCampaign.ts:151`). Re-drill now draws *different* cases from
  the same doctrine — still deterministic, still fair, no longer a re-run. (Built-in
  L1–L6 pools are ≤10 so they'd repeat; that's fine, they're the tutorial.)
- **▸ Stretch.** Make failure *teach*: re-drill the specific cases the player missed
  plus their nearest edge-case neighbors (adjacent `decisiveFactorKeys`), so a collapse
  becomes a targeted remediation set rather than a time-out.

### B6. The ending writes a cheque the game doesn't cash

Directly downstream of B4: the graduation copy teases AI-era open cases that don't exist.

- **▸ Near-term (honesty).** Until the B4 stretch ships, soften the graduation text so it
  no longer promises unimplemented content — frame the AI docket as "next term," not
  "already stacking up."
- **▸ Stretch.** Build B4 and let the ending mean it.

---

## C. Smaller friction

### C1. Onboarding drops you in cold

The cold-open (`Welcome.tsx`) is expository prose; the first *action* is a real decision
with un-taught rules (three stamps, FAIR USE locked until Docket 3, chip→stamp mapping).

- **▸ Near-term.** A scripted **guided first docket**: reuse the `tutorial` flag from B2
  on L1 to (a) call out the three stamps on first sight, (b) explain the FAIR-USE lock
  where the `.locknote` already renders (`StampBar.tsx:83`), and (c) walk the player
  through one safe stamp before grading counts. No new screens — it's coach-marks over
  the existing desk.
- **▸ Stretch.** Interactive tutorial cases that can't be failed, gating the real docket
  until each of the three stamps has been used once correctly.

### C2. Cite-check is passive (and scrolled to the wrong rule)

"Check it against the Rulebook ▸" (`Desk.tsx:93`) opened the Rulebook but — because
`rulebookView()` only lists the working rule + *encountered, in-regime* permanents
(`RulebookDrawer.tsx:34`) — a cited rule that was out-of-regime or not-yet-seen had **no
DOM node to scroll to**, so the drawer silently sat on the working rule (exactly what the
review saw).

- **▸ Near-term ✅ done in this branch.** The cited precedent is now surfaced as an
  explicit **"Cited"** rule block whenever it isn't already shown, so the scroll target
  always exists and the right page highlights. *(Files: `src/desk/RulebookDrawer.tsx`,
  `src/styles/desk.css`.)*
- **▸ Stretch.** Make it a real sub-puzzle. The schema already carries
  `claim.citedCorrectly` (`types.ts`), currently unused as a gate. Turn the cite-check
  into a bluff-catch: the player judges whether the citation actually supports the claim
  and that judgment factors into grading — the "is this citation a bluff?" interaction
  the review wanted, using a field that already exists.

### C3. The Rulebook is a thin, easy-to-miss rail tab

The one reference you actually need was the least prominent control on screen
(`.railtab`, formerly charcoal-on-edge, `desk.css:716`).

- **▸ Near-term ✅ done in this branch.** The rail tab is now an accent-blue bookmark
  with a book glyph, a lift shadow, a rounded protruding edge, and a slow low-amplitude
  "nudge" (honoring `prefers-reduced-motion`) so the eye finds it — without changing the
  locked one-screen layout. *(Files: `src/App.tsx`, `src/styles/desk.css`.)*
- **▸ Stretch.** Pulse the tab only when a *new* rule enters play (diff `encountered`
  across transitions) so the attention cue is meaningful rather than ambient.

### C4. The "slam" is invisible

There was a synthesized Web-Audio thunk (`StampBar.tsx:24`) but the `.stamp` button had
no press/impact animation — the genre's most satisfying micro-moment, absent.

- **▸ Near-term ✅ done in this branch.** Stamping now plays a CSS **slam**: a quick
  press-down + settle with an ink/inset-ring flash, timed with the audio and suppressed
  under `prefers-reduced-motion`. *(Files: `src/desk/StampBar.tsx`,
  `src/styles/desk.css`.)*
- **▸ Stretch.** An ink *imprint* left on the case itself (a stamped verdict mark over
  the desk that persists into the result strip), for the full "ka-chunk → ink on paper"
  beat.

### C5. Casual↔Authentic is a global switch, not an inline glossary

Praised in the review, but a player who hits an unknown term must flip the whole UI.

- **▸ Near-term.** On the `authentic` rule text, add hover/tap tooltips mapping the term
  back to its casual phrasing — both strings already exist per chip/rule (`casual` /
  `authentic` in `factors.ts`, `plainText` / `authenticText` in `precedents.ts`), so
  it's a display-only enhancement.

---

## D. The content bug — duplicate "Oracle America v. Google" caption

Docket 14 (`L14-BOSS`) and Docket 20 (`L20-BOSS`) shared the identical caption with
**opposite** correct answers (INFRINGES vs FAIR USE), indistinguishable on the desk — and
it broke automated identification, which the review rightly called a smell.

- **✅ done in this branch.** The two are now disambiguated, matching how the
  `case-studies/` corpus already names them:
  - Docket 14 → **"Oracle America v. Google — API Copyrightability"**
  - Docket 20 → **"Google LLC v. Oracle America — Fair Use"**

  *(Files: `src/content/masters/14-oracle-google-api.master.ts`,
  `src/content/masters/20-google-oracle.master.ts`.)*

---

## What shipped in this branch vs. what's proposed

**Shipped (the low-effort polish tier):**
- D — Oracle captions disambiguated.
- C4 — real stamp-slam animation (reduced-motion aware).
- C2 — cite-check reliably jumps to & highlights the *cited* rule.
- C3 — prominent Rulebook bookmark opener.

**Proposed, not yet built** — roughly by leverage:
1. **B4 stretch — the AI-era open cases + consistency scorer.** The highest-impact item;
   replaces a `throw` with the game's most original mechanic.
2. **B1 — real exhibit inspection** (procedural swatches → seeable comparison).
3. **B2 — stop pre-answering** (tutorial-gate "decides this"; bosses never show it).
4. **B5 near-term — vary the collapse re-drill** via a `retryCount` seed (near-trivial).
5. **B3 — give pay a purpose** (quota or store), and **C1 — a guided first docket**.

The through-line the review nailed: turn *"read the answer the game gave you"* into
*"examine the evidence and find the answer."* Items B1, B2, and B4 are that sentence,
made mechanical.
