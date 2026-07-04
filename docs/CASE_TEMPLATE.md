# Case Template — how to author content for *Precedent, Please*

This is the authoring kit for the deterministic campaign. It describes, in plain
prose, the exact data the engine grades — the shapes live in
[`src/engine/types.ts`](../src/engine/types.ts), the six-level campaign lives in
[`src/content/levels.ts`](../src/content/levels.ts), and the Rulebook lives in
[`src/content/precedents.ts`](../src/content/precedents.ts).

You do **not** need to touch engine code to author content. The unit tests
([`src/engine/evaluate.test.ts`](../src/engine/evaluate.test.ts)) check every
authored case for internal consistency, so a broken case fails CI rather than
shipping.

---

## The gameplay loop you're authoring for (DESIGN.md §4, §8)

The campaign is a ladder of **levels**, each one doctrine:

1. **Briefing** — the level's *working rule* (provisional) is put in the Rulebook.
2. **Drill** — the player scrutinizes the level's **synopses** against the rulebook
   and stamps. Passing **all** synopses = mastery; **3 strikes collapses** the
   docket and they re-drill.
3. **Boss** — the real landmark case. Harder, with a twist. Deciding it correctly…
4. **Canonizes** the working rule into **permanent law**, which carries into every
   later level and may **narrow/overrule** an earlier rule.

So you author two kinds of `Case` — **synopses** (the drill) and one **boss** — and
wrap them in a `Level`.

---

## The one rule that governs everything (DESIGN.md §3)

> **Every correct ruling must be derivable from the on-desk evidence + the
> currently-active Rulebook — never from outside knowledge of law.**

The active Rulebook during a level = the **permanent** rules + that level's
**working rule**. Your synopses must be winnable from those alone. Recognizing the
real case is a bonus reveal at the boss, never a win requirement.

- **Author the analogue, not the real case** for synopses (invented parties).
- **The boss** may use real/recognizable parties and facts (the "I know this one!"
  jolt) — its `epilogue` names the real case.

---

## The three stamps

The engine has exactly three outcome **slots**. In copyright they read:

| Slot (`Ruling`) | When correct |
|---|---|
| **INFRINGES** | Protected expression copied, no defense holds. |
| **FAIR_USE** | Copying, but a defense controls (transformative / parody / private / factual). |
| **DISMISS** | No valid claim — uncopyrightable, public domain, no ownership, accused predates, forged registration, or wrong venue. |

**Cross-IP regimes reuse the same three slots with their own faces** (`src/engine/regimes.ts`).
The slot is always liable / affirmative-defense / no-claim; only the label changes:

| Regime | INFRINGES (liable) | FAIR_USE (defense) | DISMISS (no claim) |
|---|---|---|---|
| copyright | Infringes | Fair use | Dismiss |
| trademark | Confusing | Nominative | No mark |
| patent | Infringes | Non-infringing | Invalid |
| trade-secret | Misappropriated | Fair means | Not secret |
| cfaa | Unauthorized | Authorized | No violation |

Set a case's `regime` (default `"copyright"`) and author `factorChips` (via `mkChip`) instead of
`factors`; the six threshold predicates and the `baselineRuling`/`flips` skeleton work identically.
See `docs/CASE_FACTORY.md §3a` and a cross-IP master (e.g. `masters/22-jack-daniels-vip.master.ts`).

---

## Anatomy of a `Case`

### Identity & framing
- **`id`** — `"L2-S3"` (synopsis) or `"L2-BOSS"`. Unique; tests enforce it.
- **`caption`** — `"PLAINTIFF v. DEFENDANT"`.
- **`era`**, **`year`** — the era tag and diegetic filing year (drives the date-checker).
- **`summary`** — one plain-language sentence. No jargon.

### Exhibits (`works.original`, `works.accused`)
Each `Exhibit` is `{ title, kind, caption, year? }`. `kind` ∈
`album · code · book · photo · sculpture · film · logo · form` — picks a CSS motif
inside the `exhibit-frame`, **never a bespoke image** (DESIGN.md §11). Put a `year`
on an exhibit when dates are the discrepancy.

### Four-factor chips (`factors`)
Booleans, rendered as plain chips (labels in
[`src/engine/factors.ts`](../src/engine/factors.ts)): `purpose{commercial,
transformative}`, `nature{creative, unpublished}`, `amount{substantial, heart}`,
`market{substitutes}`. Reuse a preset from the `F` block in `levels.ts` and override
what differs.

### Threshold ("DISMISS discrepancy") predicates
Any one firing makes the case a **DISMISS** on a permanent grammar rule, before the
factors matter. For a merits case, set them all "clean" (spread the `clean` const in
`levels.ts`):

| Field (DISMISS trigger) | Grammar rule | Analogue |
|---|---|---|
| `copyrightable: false` | The Expression Rule | idea / method / blank form |
| `inPublicDomain: true` | The Clock Rule | expired term |
| `ownershipValid: false` | The Ownership Rule | broken chain of title |
| `accusedPredatesOriginal: true` | The Independence Rule | accused is older |
| `wrongBodyOfLaw: true` | The Venue Rule | trademark/patent |
| `registration.valid: false` | The Seal Rule | forged certificate |

### The claim (`claim`)
- **`text`** — plain-language framing.
- **`citedPrecedentId?` + `citedCorrectly?`** — optional gotcha: have a litigant cite
  a real rule that doesn't control (e.g. cite the Parody Rule for satire) and set
  `citedCorrectly: false`. The engine grades against the *true* rule, so a
  mis-citation is a trap, never the answer.

### The answer — `baselineRuling` + ordered `flips` (the important part)
The correct stamp is time-bound. You author it as:

- **`baselineRuling`** — the stamp under the **permanent rulebook alone** (before
  this level's working rule applies).
- **`flips?: Flip[]`** — ordered `{ precedentId, ruling }`. `resolveRuling` starts at
  `baselineRuling` and applies each flip whose precedent is **active**, in order, so
  the **last active flip wins**.

Because a level's synopses are graded with the working rule **active**, a doctrine
synopsis carries a `flips` entry pointing at the working precedent — that's what
makes the working rule decisive during the drill.

**Ordered flips model narrowing.** The satire case reads INFRINGES at baseline, would
flip to FAIR_USE under Campbell, then flips back to INFRINGES once Rogers is active:

```ts
baselineRuling: "INFRINGES",
flips: [
  { precedentId: "campbell-acuff", ruling: "FAIR_USE" },
  { precedentId: "rogers-koons",   ruling: "INFRINGES" }, // narrows Campbell; wins
],
```
A genuine parody instead carries only `[{ campbell-acuff → FAIR_USE }]`, so Rogers
does **not** narrow it — you control narrowing per case by which flips you list.

- **`controllingPrecedentId?`** — the rule that controls the merits; used for the
  reveal and to source the plain-language reason from that precedent's own holding.
- **`isBoss?`** — set `true` on the boss (high-bench presentation).
- **`epilogue`** — **required on the boss** (the real-case reveal); optional on
  synopses (which only get a compact result flash).

### AI-era only (`isOpen`)
`isOpen: true` → no fixed answer; `evaluate()` refuses it (graded by the consistency
scorer, DESIGN.md §6). Not needed for the first-era ladder.

---

## Anatomy of a `Level`

```ts
{
  id: "L7",
  title: "The New Rule",
  era: "2000s",
  workingPrecedentId: "my-precedent", // provisional during the level
  canonizes: "my-precedent",          // made permanent when the boss is decided
  synopses: [ /* 3–5 Case objects: a clean YES, a clean NO, a trap */ ],
  boss: { /* the real landmark Case, isBoss: true, with epilogue */ },
}
```

- `workingPrecedentId` **must** be a non-baseline precedent, and `canonizes` should
  equal it (a test enforces this).
- Every `flips` entry on a level's cases must reference a precedent that is actually
  active during the level (permanent-so-far + working) — a test enforces this, so a
  flip can never be unreachable.
- The mastery gate (pass all synopses) and the 3-strike collapse are **game rules**
  in [`useCampaign.ts`](../src/state/useCampaign.ts) — you don't author them per case.

---

## Recipes

- **Threshold DISMISS synopsis** — set the triggering predicate,
  `baselineRuling: "DISMISS"`, no flips. A great distractor that forces reading.
- **Plain INFRINGES synopsis** — clean predicates, factors against fair use,
  `baselineRuling: "INFRINGES"`, no flips.
- **Working-rule DISMISS/FAIR_USE synopsis** — clean predicates,
  `baselineRuling` = the pre-rule answer, `flips: [{ workingPrecedentId → newRuling }]`.
- **Narrowing callback** — list the earlier precedent's flip *then* the narrower's.
- **Mis-citation trap** — `claim.citedPrecedentId` + `citedCorrectly: false`.

---

## Checklist before you commit
- [ ] A first-time player reaches the correct stamp from the chips + active Rulebook alone.
- [ ] Synopsis parties are invented; the real case appears only on the boss `epilogue`.
- [ ] `id` unique; boss has `isBoss: true` and an `epilogue`.
- [ ] Threshold predicates set deliberately (all clean for a merits case).
- [ ] Every `flips` precedent is active during the level; `canonizes === workingPrecedentId`.
- [ ] `npm test` passes (content-integrity tests included).

---

## The Rulebook you can reference today

**Baseline grammar (permanent from level 1):** `R-COPYING` · `R-TERM` ·
`R-OWNERSHIP` · `R-INDEPENDENT` · `R-VENUE` · `R-REGISTRATION`.

**Boss precedents (each a level's working rule → canonized):**

| id | Rulebook page | Real case | Effect |
|---|---|---|---|
| `baker-selden` | The Expression Rule | Baker v. Selden (1879) | idea/method/blank form → DISMISS |
| `feist-rural` | The Facts Rule | Feist v. Rural (1991) | facts/listings aren't original → DISMISS |
| `sony-universal` | The Time-Shift Rule | Sony v. Universal (1984) | private time-shifting → FAIR USE |
| `harper-row` | The Heart Rule | Harper & Row v. Nation (1985) | heart of an unpublished work → INFRINGES |
| `campbell-acuff` | The Parody Rule | Campbell v. Acuff-Rose (1994) | parody targeting the original → FAIR USE |
| `rogers-koons` | The Satire Line | Rogers v. Koons (1992) | satire ≠ parody; narrows Campbell → INFRINGES |

To add a precedent, append a `Precedent` to `precedents.ts` (`baseline: false`,
plain + authentic text, `realCase`, optional `realQuote`, `narrows`/`overrules`) and
build a `Level` around it in `levels.ts`.
