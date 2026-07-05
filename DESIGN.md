# Precedent, Please — Game Design Document

*A Papers, Please–style copyright-examiner sim. Fully deterministic, no API key, ever.*

> **One line:** disputes land on your desk; you stamp **INFRINGES / FAIR USE / DISMISS** by checking the facts against a rulebook that *grows* as real precedents (Feist, Campbell, Warhol…) get handed down. Fun = mastery under pressure.

## Design pillars (locked)

- **Tone:** dark satire — copyright-dystopia bureaucracy, *Papers, Please* cynicism, moral tension.
- **Legibility:** no prior legal knowledge, ever. Every correct ruling is derivable from what's on the desk.
- **Answer model:** a deterministic answer key for authored cases **+** an open "AI era" finale where the player *sets* precedent.
- **Determinism:** all content is authored data; a pure function grades it. No model, no API, no server.
- **Engine:** DOM-first web (React + Vite + TypeScript). The prototype *is* the foundation.

Copyright law is almost eerily well-shaped for this formula: it *literally is* "a rulebook that grows by precedent." That coincidence is the whole game.

---

## 1. The fantasy

You are **Examiner #4471** at the **Bureau of Intellectual Property Adjudication** — an underpaid clerk in a bleak alt-present where copyright terms run "Life + 500 years," takedown bots outnumber citizens, and the Bureau exists to serve rights-holders. Disputes land on your desk. You inspect them and slam down a stamp:

- **INFRINGES** — valid copyright, real copying, no defense holds.
- **FAIR USE** — copying happened, but a defense controls (transformative / parody / factual / de minimis).
- **DISMISS** — no valid claim *at all*: not copyrightable, public domain, plaintiff doesn't own it, independent creation, or wrong body of law entirely.

Get it right, keep your job and feed your dependent. Get it wrong, get **reversed on appeal**. The satire target is copyright maximalism itself; the player is a cog inside the machine deciding, case by case, whether to serve it.

---

## 2. Core loop — the desk

Each **case file** arrives as inspectable artifacts, not a wall of text:

- **Caption:** `PLAINTIFF v. DEFENDANT`.
- **The Work** (original) and the **Accused Work**, shown as artifacts you can pick up and compare — album covers, code snippets, book pages, video stills, sculptures, silkscreens.
- **Evidence dossier:** facts arranged along the **four fair-use factors** + a **registration certificate** + **dates**.
- **The claim**, sometimes with a **cited precedent** — which may be *misapplied* (a gotcha).

You inspect → cross-check against the **Rulebook** → **STAMP**. The "aha, gotcha" that powers *Papers, Please* maps onto real doctrine:

| Papers, Please discrepancy | Precedent, Please equivalent | Correct stamp |
|---|---|---|
| Expired passport | Copyright expired / public domain | DISMISS |
| Name mismatch across docs | Plaintiff isn't the owner (broken chain of title) | DISMISS |
| Photo doesn't match face | Accused work **predates** the "original" → independent creation | DISMISS |
| Forged seal | Forged / invalid registration certificate | DISMISS |
| Wrong-city entry permit | It's a **trademark/patent** claim, not copyright — wrong venue | DISMISS |
| Rulebook says deny | Copying + no valid defense | INFRINGES |
| Rulebook exception applies | Transformative / parody / factual defense controls | FAIR USE |
| — | Plaintiff **mis-cites** a precedent (cites *Campbell* for non-parody) | catch it → the cited defense fails |

**The four factors** the dossier presents (1976 Act §107): (1) purpose & character — commercial vs nonprofit, **transformative?**; (2) nature — factual vs creative, published vs unpublished; (3) amount & substantiality — how much, and the **"heart" of the work**; (4) market effect — substitute or harm?

**Inspection tools** (the skill expression): an **overlay/compare** tool to mark copied elements and separate *idea* (uncopyrightable) from *expression*; a **date-checker**; a **registration validator**; and a **Rulebook cross-reference** to test whether a cited precedent actually controls.

---

## 3. Legibility — no prior knowledge, ever (design guardrail)

**Core principle: every correct ruling is derivable from on-screen evidence + the current Rulebook. Never from outside knowledge of law.** Recognizing the real case is always a *bonus reveal*, never a requirement to win. This is the *Papers, Please* contract: it never asks you to know immigration law; it gives you a rulebook and a document, and the answer is the mismatch between them.

Three things make this concrete:

- **Players decide analogous, fictional cases — not the real ones directly.** The real precedents live in the **Rulebook** (the rule you apply) and in the **Casebook/epilogue** (the real case revealed *after* you rule). The dispute on your desk is a clean, invented case with legible facts, authored so its answer follows from the evidence + unlocked rules. (Same design as Papers, Please's Jorji Costava in fictional Arstotzka.)
- **Plain-language factor chips, not jargon.** The four factors appear as simple readable tags the player reasons about directly — *"Made money from it? YES · Changed its meaning? NO · Copied the heart? YES · Replaces the original on the market? YES"* — and the game maps them to doctrine behind the scenes.
- **The Rulebook-onto-evidence tool.** Drag a Rulebook rule onto an evidence line and the game highlights whether it matches — exactly Papers, Please's "point the rulebook at the discrepancy" affordance. Wrong stamps show *which rule you missed*, so every mistake teaches.

**Onboarding ramp:** Day 1 has exactly one rule (*Is it copyrightable? Is there copying?* → INFRINGES / DISMISS only). FAIR USE and each new factor/precedent unlock one at a time, so cognitive load grows with mastery.

**Terminology (classroom-aware):** default to **plain-language first** — everyday factor chips, with real doctrinal terms ("substantiality," "transformative," "de minimis") introduced gradually through the Rulebook. A **settings toggle (casual ↔ authentic)** lets the same build swap in full legal vocabulary, so it doubles as a teaching tool for an IP/copyright course without alienating casual players.

### Worked example — proving the loop is followable

> **CASE 014 — PixelPeach v. DJ Vok.** DJ Vok looped two seconds of PixelPeach's registered track into a club single and sold it.
> **Evidence chips on the desk:** Registered? ✔ 2019 · Copying? ✔ (overlay shows an identical waveform) · Made money? YES · Changed its meaning? NO (same groove, new drums) · Copied the heart? YES (it's the hook) · Replaces it on the market? YES (same club playlists).
> **Current Rulebook:** the *Sampling Rule* — "get a license or do not sample."
> **Correct stamp:** **INFRINGES** — no knowledge of law needed; the chips + the rule decide it.
> **Epilogue reveal card:** *"This echoed* Bridgeport v. Dimension Films*. After it, sampling got expensive — hip-hop production changed overnight."*

The same skeleton flips to **FAIR USE** if the facts change to *"Changed its meaning? YES — it mocks the original"* once the **Parody Rule** is unlocked. That's the whole game in one screen: read the chips, apply the rules, stamp — and the real case is the dessert, not the exam.

---

## 4. The hook — a rulebook that grows by precedent

Career structured across **eras**. Some mornings open with a **SLIP OPINION** bulletin: a new precedent is handed down, added to your Rulebook — and sometimes it **narrows or overrules** an old one. This *re-grades what "correct" means*: a case that was INFRINGES yesterday becomes FAIR USE today. That single mechanic is the escalating-cognitive-load engine of the genre **and** an honest model of how case law works.

**Chronological arc** (each real case = a Rulebook page that spawns cases testing it):

- **Foundations** — *Baker v. Selden* (idea/method ≠ expression; merger), *Feist v. Rural* (facts & alphabetized listings aren't original; "sweat of the brow" is not enough), the idea–expression dichotomy, the four factors.
- **1980s** — *Sony v. Universal* (Betamax; time-shifting is fair use; "substantial noninfringing uses"); *Harper & Row v. Nation* (the "heart of the work"; unpublished status weighs against).
- **1990s** — *Campbell v. Acuff-Rose* (2 Live Crew; **parody is transformative**; commerciality isn't dispositive); *Rogers v. Koons* ("String of Puppies"; **satire ≠ parody** — didn't target the original — not fair use).
- **2000s** — *Bridgeport v. Dimension* ("get a license or do not sample"); *MGM v. Grokster* (inducement); *Perfect 10 v. Amazon* (thumbnails transformative; server test); *Blanch v. Koons* (this time Koons *is* transformative — same artist, opposite result).
- **2010s** — *Cariou v. Prince* (appropriation art); *Authors Guild v. Google* (mass scanning + snippets = transformative); *Lenz v. Universal* ("dancing baby"; must consider fair use **before** a takedown).
- **2020s / finale** — *Google v. Oracle* (Java API declaring code = fair use); **Warhol v. Goldsmith** (purpose judged *in context*; commercial licensing **narrows** *Campbell*). Then the **open AI era** (see §6).

---

## 5. Using real cases "to great effect" — the payload

Six concrete devices:

1. **Ripped-from-the-docket cases** — fictionalized-but-recognizable disputes drawn from real facts (the dancing-baby home video; a *Barbie Girl*-style parody song; the Betamax; the Warhol Prince silkscreens; the Google Books scan). Players who know the case get an "I *know* this one!" jolt; players who don't learn it painlessly.
2. **Each analogous case's answer tracks the precedent that would really control it — and shifts as your timeline advances.** An authored parody case reads as INFRINGES *before* the Parody Rule unlocks and flips to FAIR USE *after* — mirroring how the same facts really would resolve differently pre/post-*Campbell* (1994). The player never needs to know that; they just apply today's Rulebook. The mechanic quietly teaches that law is time-bound.
3. **Real quotes as Rulebook flavor and as rhetoric** — Souter on parody, O'Connor's "sweat of the brow is not enough," Sotomayor on Warhol. Sometimes a litigant *weaponizes* a real quote by ripping it out of context; you catch it.
4. **Epilogue reveal cards** (*Obra Dinn*–style) — after you rule on a mirror case, a card shows the **real outcome and cultural fallout**: *"Bridgeport made sampling prohibitively expensive; a generation of hip-hop production changed overnight."*
5. **The Casebook** — a growing in-game law library you collect. 100% completion means you've genuinely absorbed real copyright doctrine. This is the classroom-friendly spine hiding inside the satire.
6. **"Amicus" footnotes** — optional plain-language tooltips: satirical in voice, accurate in substance.

---

## 6. The AI-era finale — where the key runs out

The 2020s cases (*Andersen v. Stability*, *Thomson Reuters v. Ross*, *NYT v. OpenAI*, *Authors Guild v. OpenAI*, *Bartz v. Anthropic*, *Kadrey v. Meta*) are genuinely **unsettled and split**. So the deterministic answer key **ends here on purpose**. In the finale, there is no "right" stamp — **you set precedent.** Cases are scored not against a fixed answer but on **internal consistency**: does today's ruling align with the factor patterns you *rewarded in your own earlier rulings*? The engine tracks your revealed preferences and grades coherence. Still fully deterministic given your inputs — no model, no API. It's the thematic climax: the machine you've served now asks *you* to define the rule for the age of the machine.

---

## 7. Dark-satire narrative layer

- **The Bureau:** productivity metrics, a demotion-happy supervisor, absurd copyright-term-extension memos taped over older ones.
- **Survival stakes (Papers-Please vice):** salary per correct stamp; fines for reversals; you must pay for something bleak (your adjudicator's license; a dependent's needs). By-the-book rulings are frequently *unjust* — ruling with conscience gets you reversed, and reversals cost your dependent. The tension is the point.
- **Factions & branching alignment:**
  - **The Estate** — a maximalist rights-holder cartel. Bribes you toward INFRINGES; dangles promotions.
  - **The Commons** — a free-culture underground. Slips you cases to DISMISS / FAIR-USE; offers a different ending.
  - Hidden alignment meter → **multiple endings**: company man, whistleblower, burnout, the clerk who reforms the office, or the humane judge who sets AI-era precedent.
- **Recurring characters** whose cases return: a small artist repeatedly trolled, the troll who targets them, a musician being sued over a two-second sample.

---

## 8. Pressure & mastery systems

- **Docket quota** per session; a visible backlog/queue.
- **Score** = accuracy × speed; **streak bonus** for a "clean docket."
- **Reversals on appeal** = citations. N reversals → warning → termination (game over).
- **Difficulty ramps** via *rulebook interactions*, not twitch: more factors in play, overruling precedents, mis-citations, forged registrations, idea-vs-expression traps.
- **Daily Docket mode** — a seeded deterministic docket, identical for everyone that day → leaderboard-friendly with **no server**.

---

## 9. Determinism & content schema

Every authored case is data; a pure function grades it. No randomness beyond a seeded shuffle. Sketch:

```
Precedent  { id, caption, year, factorEffects, holding, realQuote, epilogue, narrows[], overrules[] }
Case       { id, caption, era, artifacts[],
             factors{ purpose, nature, amount, market },
             copyrightable, ownershipValid, accusedPredatesOriginal,
             citedPrecedentId?, citedCorrectly,
             controllingPrecedentId, correctRuling, isOpen }
GameState  { day, era, unlockedPrecedents[], reversals, salary,
             dependents, alignment{ estate, commons }, casebook%, seed }
```

Grading: `evaluate(playerStamp, case, unlockedPrecedents) → correct | reversed`. For `isOpen` (AI-era) cases, grade against the player's own revealed factor-preferences instead of `correctRuling`.

---

## 10. Tech / engine — desk-view-driven

**No engine is purpose-built for a copyright-examiner sim.** *Papers, Please* itself was custom (Haxe/OpenFL → Unity) and isn't reusable. Two hard constraints settle the choice:

- **The desk view is the whole game**, and it is a *document-layout* problem — panels, folders, certificates, a rulebook, draggable paper, a stamp — dense with **dynamic text** (names, dates, factor values, rule text, stamp imprints).
- **Art is containers & backgrounds only — no sprites.** Everything dynamic is text/data composited *into* static container images. No character animation, no sprite sheets.

Both point at the same tool: **the DOM.** HTML/CSS/SVG is best-in-class for text-in-frames, drag-drop, and skeuomorphic paper UI. Sprite/canvas engines (**Godot, Ren'Py, Phaser**) are the *wrong* tool here — optimized for sprites we don't have, and they make text-heavy documents harder. This also matches the paperwork soul of the genre: the supervisor, litigants, and factions are represented as **documents and notes**, never portraits — the no-sprite constraint turned into an aesthetic.

**The engine — locked from the start (the prototype builds on this, not a throwaway):**
- **React + Vite + TypeScript** — the desk, document inspection, drag-to-inspect, and stamp interaction. Deploys as a fully static site (no server, no API key, ever).
- **A custom TypeScript rules engine** (`/engine`) — the deterministic key + AI-era consistency scoring. Pure functions, unit-tested with **Vitest**.
- **Typed JSON content** (`/content`) — precedents, cases, factor chips, epilogue cards, art references. Authorable without touching code.
- **Interaction/feel** — native Pointer Events for drag/stamp; **CSS keyframes / a tiny motion lib** for the stamp "ka-chunk," paper slides, folder opens. **Web Audio** for the stamp thunk and desk foley.
- **Narrative seam (`/narrative`, deferred)** — a clean boundary so **`ink` via `inkjs`** can be slotted in *later* for the branching faction story and endings, without rework. The **prototype doesn't need it** — plain typed narrative JSON proves the loop first.

**Alternatives considered & rejected:** *Godot* (sprite/scene-graph model fights a text-and-paper UI; heavier deploy) · *Ren'Py* (great VN engine, wrong shape for a custom draggable desk + web leaderboards) · *Twine/SugarCube* (fastest throwaway prototype, but its passage model makes the real rules engine and inspection UI awkward — and we want the prototype to *be* the foundation).

---

## 11. Art / asset manifest (containers & backgrounds only — no sprites)

The whole visual is: **static container/background images + DOM/SVG text and data composited on top.** Everything below is an *empty* frame or backdrop; the game fills it. Where a frame holds variable-length text, author it **9-slice-friendly** (stretchable borders, plain center) so it scales. See `docs/ART_MANIFEST.md` for the standalone artist checklist.

**Backgrounds (large, opaque):** `desk-bg` · `title-bg` · `epilogue-bg`.

**Containers / frames (transparent, ideally 9-slice):** `folder-closed` · `dossier-open` · `document-sheet` · `exhibit-frame` · `certificate` · `rulebook-cover` / `rulebook-spread` · `casebook-cover` / `casebook-page` · `stamp-base` · `slip-opinion` · `note-slip` / `bribe-envelope`. *(Optional, else pure CSS: `hud-plate`, `evidence-card`.)*

**Rendered in-engine, NOT art assets:** the three **stamp imprints** (INFRINGES / FAIR USE / DISMISS) and all factor chips are styled SVG/CSS text — crisp, recolorable, localizable, zero per-mark image work. If a litigant ever needs a "face," it's an `id-photo-frame` container holding an abstract silhouette — a container, still not a sprite.

**Principle for the artist:** make **frames and backdrops with empty middles**; never bake in text, names, or case-specific art. One good `document-sheet` + one `exhibit-frame` serves hundreds of cases because the DOM fills them.

**Carve-out — baked exhibit art (the one exception).** The critique's #1 note was that
the desk has *nothing to look at*: an exhibit is the one place where case-specific,
non-container art earns its keep, because the whole point is to *compare Exhibit A to
Exhibit B and see the relationship*. So exhibits — and only exhibits — may carry baked
per-case images (`public/art/exhibits/<caseId>-{a,b}.webp`, generated by
`scripts/gen-exhibits.ts`). Everything else stays containers-only.

This is deliberately layered so the doctrine still holds by default:
- **Procedural is the floor.** Every case renders a deterministic, seeded SVG exhibit
  (`src/desk/exhibitArt.ts` + `ExhibitScene.tsx`) — a *container that carries signal*,
  fully in keeping with "no sprites." Baked art never gates play.
- **Baked art is an override**, keyed on `case.id` via `src/content/exhibitManifest.ts`;
  a missing asset falls back to the procedural floor. Assets are frozen/committed, so
  determinism and seed-sharing are unaffected (the app never generates at runtime).
- **Exhibit B is a controlled edit of Exhibit A** (img2img), so the comparison is
  diagnostic — similarity means copying, never legality (satire vs. parody is left to
  the Rulebook, per §4/§5.2).

---

## 12. Build order (roadmap)

The engine (§10) and art manifest (§11) are locked, so two streams run in parallel:

1. **Prototype scaffold** on the locked stack — **desk view first**: render one hard-coded case into the `dossier-open` + `exhibit-frame` + `document-sheet` frames, wire the three stamps, and prove the read-the-chips → apply-a-rule → stamp loop *feels* good.
2. **Rules engine + content schema** (§9) with a handful of first-era cases (Baker, Feist, Sony, Harper & Row, Campbell, Rogers v. Koons) and Vitest coverage of `evaluate()`.
3. **Growing Rulebook + SLIP OPINION** morning beat; unlock cadence and the "same case flips" moment.
4. **Casebook + epilogue reveal cards**; the plain-language ↔ authentic terminology toggle.
5. **Narrative/faction layer** (adopt `ink` here) → alignment meter and multiple endings.
6. **Daily Docket** seeded mode.

**Art can begin immediately** against `docs/ART_MANIFEST.md`, independent of code.
