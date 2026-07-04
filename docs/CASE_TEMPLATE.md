# Case Template — how to author a case for *Precedent, Please*

This is the authoring kit for the deterministic docket. It describes, in plain
prose, the exact data the engine grades — the shapes live in
[`src/engine/types.ts`](../src/engine/types.ts), the first-era docket that follows
this template lives in [`src/content/cases.ts`](../src/content/cases.ts), and the
Rulebook it draws on lives in [`src/content/precedents.ts`](../src/content/precedents.ts).

You do **not** need to touch code to author a case — you write one typed object.
A handful of unit tests ([`src/engine/evaluate.test.ts`](../src/engine/evaluate.test.ts))
check every authored case for internal consistency, so a broken case fails CI
rather than shipping.

---

## The one rule that governs everything (DESIGN.md §3)

> **Every correct ruling must be derivable from the on-desk evidence + the
> currently-unlocked Rulebook — never from outside knowledge of law.**

Recognizing the real case is always a *bonus reveal in the epilogue*, never a
requirement to win. Your dispute is a clean, **invented** case with legible facts.
If a playtester who has never heard of *Feist* cannot reach the right stamp from
the chips + the rules, the case is broken — fix the facts, not the player.

Two corollaries:

- **Author the analogue, not the real case.** "Yellowvane Directory v. QuickList,"
  not "Feist v. Rural." The real case is named only in `epilogue.realCase`.
- **The chips must decide it.** For a FAIR USE / INFRINGES case, the four-factor
  chips should point clearly at the answer once the controlling rule is in force.

---

## The three stamps (DESIGN.md §1)

| Stamp | When it's correct |
|---|---|
| **INFRINGES** | Protected expression was copied and no defense holds. |
| **FAIR USE** | Copying happened, but a defense controls (transformative / parody / factual / private). |
| **DISMISS** | No valid claim *at all* — not copyrightable, public domain, plaintiff doesn't own it, accused predates the original, forged registration, or wrong body of law. |

A **DISMISS** almost always comes from a *threshold* discrepancy (see below) that
ends the case before the four factors ever matter — the copyright analogue of an
expired passport or a forged seal.

---

## Anatomy of a `Case`

Every field below maps 1:1 to the `Case` interface. Copy the
[skeleton](#skeleton-copy-this) at the bottom and fill it in.

### Identity & framing
- **`id`** — `"CASE-013"`. Unique; the tests enforce it.
- **`caption`** — `"PLAINTIFF v. DEFENDANT"`, the invented parties.
- **`era`** — one of `FOUNDATIONS · 1980s · 1990s · 2000s · 2010s · 2020s · AI_ERA`.
- **`year`** — the diegetic filing year (the Bureau runs on a satirical future
  calendar; the date-checker compares this against exhibit years and the term clock).
- **`summary`** — one plain-language sentence at the top of the dossier. No jargon.

### The exhibits (`works.original`, `works.accused`)
Each is an `Exhibit`: `{ title, kind, caption, year? }`.
- **`kind`** picks the CSS motif inside the `exhibit-frame` — one of
  `album · code · book · photo · sculpture · film · logo · form`. **Never a bespoke
  image** (DESIGN.md §11).
- Put a **`year`** on an exhibit whenever dates are the discrepancy (independent
  creation, public domain) — it prints on the exhibit tag for the date-checker.

### The four-factor chips (`factors`)
Authored as booleans; rendered as plain-language chips (labels in
[`src/engine/factors.ts`](../src/engine/factors.ts)). The player reasons about the
chips directly.

| Path | Casual chip | Pushes toward |
|---|---|---|
| `purpose.commercial` | "Made money from it?" | INFRINGES |
| `purpose.transformative` | "Changed its meaning?" | FAIR USE |
| `nature.creative` | "Original was creative?" | INFRINGES |
| `nature.unpublished` | "Original still unpublished?" | INFRINGES (esp. with `amount.heart`) |
| `amount.substantial` | "Copied a lot?" | INFRINGES |
| `amount.heart` | "Copied the heart?" | INFRINGES |
| `market.substitutes` | "Replaces the original on the market?" | INFRINGES |

Author these honestly even for DISMISS cases — but for a DISMISS the case dies on a
threshold question, so the chips are flavor, not the decider.

### Threshold ("DISMISS discrepancy") predicates
These are the gate questions. Any one of them firing makes the case a **DISMISS**
regardless of the factors — and each maps to a baseline Rulebook rule the player
already has on Day 1:

| Field (value that triggers DISMISS) | Rulebook rule | Real-world analogue |
|---|---|---|
| `copyrightable: false` | The Expression Rule | idea / method / blank form (Baker v. Selden) |
| `inPublicDomain: true` | The Clock Rule | expired term → public domain |
| `ownershipValid: false` | The Ownership Rule | broken chain of title / wrong registrant |
| `accusedPredatesOriginal: true` | The Independence Rule | accused work is older → no copying possible |
| `wrongBodyOfLaw: true` | The Venue Rule | it's really trademark/patent |
| `registration.valid: false` | The Seal Rule | forged / impossible certificate |

For a **non-threshold** case (a real merits fight), set all of these to their
"clean" values (`copyrightable: true`, `inPublicDomain: false`,
`ownershipValid: true`, `accusedPredatesOriginal: false`, `wrongBodyOfLaw: false`,
valid registration).

### The claim (`claim`)
- **`text`** — how the plaintiff/defendant frames it, in plain language.
- **`citedPrecedentId?`** + **`citedCorrectly?`** — optional gotcha. Have a litigant
  **cite a real rule that doesn't actually control** (e.g. cite the Parody Rule for
  satire that doesn't target the original) and set `citedCorrectly: false`. The
  engine still grades against the *true* controlling rule, so a mis-citation is a
  trap the attentive player catches — it never changes the correct answer.

### The answer (this is the important part)
The correct stamp is **time-bound**: it can flip when a precedent is handed down
(DESIGN.md §4, §5.2). You author it as two fields:

- **`baselineRuling`** — the correct stamp under the *baseline* (Day-1) Rulebook,
  before any precedent unlocks.
- **`flip?`** — `{ precedentId, ruling }`. Once `precedentId` is unlocked, the
  correct stamp becomes `ruling`. Omit `flip` for a case that never changes.

The engine's `resolveRuling(case, unlocked)` returns `flip.ruling` if
`flip.precedentId` is unlocked, else `baselineRuling`. That single mechanism is the
whole "same facts, different day" engine.

- **`controllingPrecedentId?`** — the rule that actually controls the merits, for
  the epilogue and the Rulebook cross-reference. (For a pure threshold DISMISS,
  this is the baseline rule that killed it.)
- **`unlocksBefore?`** — precedent ids handed down via a **SLIP OPINION** *before*
  this case is presented. **If your case has a `flip`, its `flip.precedentId` must
  appear here** (a test enforces this, so a flip is never unreachable).

### The reveal (`epilogue`)
- **`realCase`** — e.g. `"Feist v. Rural (1991)"`.
- **`text`** — what really happened and its cultural fallout (Obra-Dinn-style).
  Satirical in voice, accurate in substance.

### AI-era only (`isOpen`)
Set `isOpen: true` for a 2020s finale case with **no fixed answer** (DESIGN.md §6).
`evaluate()` refuses to grade these — they go through the consistency scorer against
the player's own revealed preferences. Leave `baselineRuling` as a placeholder; it
is ignored. (Not needed for first-era authoring.)

---

## Recipes

**A Day-1 threshold DISMISS** (no precedent needed):
set the triggering predicate, `baselineRuling: "DISMISS"`, no `flip`,
`controllingPrecedentId` = the baseline rule, and put the tell in the evidence
(a mismatched date, a forged seal, a trademark-flavored claim).

**A plain INFRINGES** (Day-1 teacher): clean threshold predicates, factors all
point against fair use (`commercial: true`, `transformative: false`,
`substitutes: true`), `baselineRuling: "INFRINGES"`, no `flip`.

**A flip that grants fair use** (e.g. parody): `baselineRuling: "INFRINGES"`,
`flip: { precedentId: "campbell-acuff", ruling: "FAIR_USE" }`,
`unlocksBefore: ["campbell-acuff"]`, and set `purpose.transformative: true`.

**A flip that takes fair use away** (e.g. the heart of an unpublished work):
`baselineRuling: "FAIR_USE"`, `flip: { precedentId: "harper-row", ruling: "INFRINGES" }`,
`unlocksBefore: ["harper-row"]`, with `nature.unpublished: true` and `amount.heart: true`.

**A mis-citation trap**: set `claim.citedPrecedentId` to a real rule and
`claim.citedCorrectly: false`; the correct stamp is whatever the *true* controlling
rule dictates, not what the citation implies.

---

## Checklist before you commit

- [ ] A first-time player could reach the correct stamp from the chips + Rulebook alone.
- [ ] The parties and works are invented; the real case appears only in `epilogue`.
- [ ] `id` is unique.
- [ ] Threshold predicates are set deliberately (all "clean" for a merits case).
- [ ] If there's a `flip`, its `precedentId` is also in `unlocksBefore`.
- [ ] `baselineRuling` and any `flip.ruling` are the stamps you actually intend.
- [ ] `npm test` passes (content-integrity tests included).

---

## Skeleton (copy this)

```ts
{
  id: "CASE-013",
  caption: "Plaintiff v. Defendant",
  era: "FOUNDATIONS",
  year: 2231,
  summary: "One plain-language sentence framing the dispute.",

  works: {
    original: { title: "The Work", kind: "book", caption: "…", year: 2229 },
    accused:  { title: "The Accused Work", kind: "book", caption: "…", year: 2231 },
  },

  factors: {
    purpose: { commercial: true,  transformative: false },
    nature:  { creative:   true,  unpublished:    false },
    amount:  { substantial: true, heart:          true  },
    market:  { substitutes: true },
  },

  // Threshold predicates — all "clean" here (a real merits fight).
  copyrightable: true,
  inPublicDomain: false,
  ownershipValid: true,
  accusedPredatesOriginal: false,
  wrongBodyOfLaw: false,
  registration: { registrant: "Plaintiff", number: "TX-0-000-000", year: 2229, valid: true },

  claim: {
    text: "How the litigant frames it.",
    // citedPrecedentId: "campbell-acuff", citedCorrectly: false,  // optional gotcha
  },

  controllingPrecedentId: "R-COPYING",
  baselineRuling: "INFRINGES",
  // flip: { precedentId: "campbell-acuff", ruling: "FAIR_USE" },  // optional
  // unlocksBefore: ["campbell-acuff"],                            // required if flip is set

  epilogue: {
    realCase: "Real Case v. Other (YEAR)",
    text: "What really happened and its cultural fallout.",
  },
}
```

---

## The first-era Rulebook you can reference today

Baseline rules (unlocked Day 1): `R-COPYRIGHTABLE` · `R-TERM` · `R-OWNERSHIP` ·
`R-INDEPENDENT` · `R-VENUE` · `R-REGISTRATION` · `R-COPYING`.

Precedents that unlock via SLIP OPINION (usable as `flip` / `controlling` targets):

| id | Rulebook page | Real case | Effect |
|---|---|---|---|
| `feist-rural` | The Facts Rule | Feist v. Rural (1991) | facts/alphabetical listings aren't original → DISMISS |
| `sony-universal` | The Time-Shift Rule | Sony v. Universal (1984) | private, non-commercial time-shifting → FAIR USE |
| `harper-row` | The Heart Rule | Harper & Row v. Nation (1985) | heart of an *unpublished* work → INFRINGES |
| `campbell-acuff` | The Parody Rule | Campbell v. Acuff-Rose (1994) | parody targeting the original is transformative → FAIR USE |
| `rogers-koons` | The Satire Line | Rogers v. Koons (1992) | satire that doesn't target the original ≠ parody → INFRINGES |

To add a **new** precedent, append a `Precedent` to `src/content/precedents.ts`
(`baseline: false`, plain + authentic text, `realCase`, optional `realQuote`,
`narrows`/`overrules`) and reference its `id` from your case's `flip` /
`unlocksBefore`.
