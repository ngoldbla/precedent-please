# Implementation Handoff — turn the prototype into the real app

**Goal:** convert the live game (`src/`) into the **single-screen, drawer-based, IBM Carbon** desk
proven out in the prototype. The game must fit **one locked screen with no page scroll**; all reference
material (Rulebook, certificate, exhibits) lives in **pull-out drawers**. Ship the behavioural fixes
(progressive Rulebook, locked Fair Use, fixed strike counter, live HUD, check-the-cite) along the way.

## Read these first (they contain the exact answers)

| Artifact | Why |
|---|---|
| `docs/ux-research/single-screen-redesign.html` | **The source of truth.** Self-contained Carbon prototype with the exact tokens, `@font-face` embeds, drawer CSS, chip/result/HUD markup, and the interaction JS (`initDesk`, `CASES`, `stamp()`, `openDrawer()`). Translate this into React, don't reinvent it. |
| `docs/ux-research/README.md` | The findings + the "locked vs drawer" decision table + the improvement backlog with P0/P1/P2. |
| The pasted Carbon design reference (in the session that produced this) | Carbon rules: flat `0px` corners, IBM Plex Sans weight-300 display, `letter-spacing:0.16px` body, one blue `#0f62fe`, 1px hairlines, no drop shadows. |
| `DESIGN.md` §3, §4, §8 | The onboarding ramp the fixes restore ("Day 1 = one rule; grows with mastery"). |

Everything below is the delta from the current code to that prototype.

---

## 0. Scope & non-goals

**In scope:** the *play* screen (App shell, Desk, StampBar, Rulebook, Certificate, ExhibitFrame) and the
phase overlays (briefing / result / bossIntro / boss / canonize / collapsed / graduated), restyled to
Carbon and re-laid-out as a locked screen + drawers.

**Do NOT touch:**
- `src/engine/evaluate.ts`, `types.ts`, `factors.ts` (except *adding* optional fields — see §6) — the
  grader is pure and unit-tested (`evaluate.test.ts`). Keep those tests green.
- `src/content/levels.ts`, `precedents.ts` content values (except *adding* optional authored fields).
- The determinism guarantee (no network, no API, no randomness beyond seeded shuffle).

Keep the existing `useCampaign` **phase state machine** (`briefing → docket → result → collapsed →
bossIntro → boss → canonize → graduated`); we change *timing* inside it, not the shape.

---

## 1. Fonts — vendor IBM Plex Sans (offline, no CDN)

Carbon's weight-300 display is the brand. Vendor the woff2 (do not link Google Fonts — keep it
self-contained/offline).

1. Add three subset files to `public/fonts/`:
   `IBMPlexSans-Light.woff2` (300), `IBMPlexSans-Regular.woff2` (400), `IBMPlexSans-SemiBold.woff2` (600).
   Source: npm `@ibm/plex-sans` → `package/fonts/split/woff2/IBMPlexSans-{Light,Regular,SemiBold}-Latin1.woff2`
   (Latin-1 subset is ~20 KB each and enough for this UI). The prototype already embeds these as base64 in
   `single-screen-redesign.html` — you can extract them from there if npm is unavailable.
2. Add `@font-face` rules (font-family `"IBM Plex Sans"`, `font-display:swap`) at the top of the new CSS,
   pointing at `/fonts/…`.
3. Fallback stack: `"IBM Plex Sans","Helvetica Neue",Arial,sans-serif`.

---

## 2. Carbon design tokens — replace `src/styles/desk.css`

Rewrite `desk.css` wholesale (the current file is the warm-dossier aesthetic; we're replacing it). Start
from the prototype's `<style>` block — copy the token set and component CSS verbatim, then adapt selectors
to the React class names. Token set to define on `:root`:

```
--canvas:#ffffff; --surface-1:#f4f4f4; --surface-2:#e0e0e0;
--hairline:#e0e0e0; --hairline-strong:#161616;
--ink:#161616; --ink-muted:#525252; --ink-subtle:#8c8c8c;
--inverse-canvas:#161616; --inverse-ink:#fff; --inverse-ink-muted:#c6c6c6;
--primary:#0f62fe; --blue-60:#0043ce; --blue-hover:#0353e9;
--success:#24a148; --warning:#f1c21b; --error:#da1e28;
/* 4px grid */ --xxs:4 --xs:8 --sm:12 --md:16 --lg:24 --xl:32 --xxl:48
--font:"IBM Plex Sans","Helvetica Neue",Arial,sans-serif;
```

Global rules: `body{font-family:var(--font);letter-spacing:.16px}`, headings `font-weight:300;
letter-spacing:0`, **every** button/card/input/drawer `border-radius:0`, hierarchy via 1px hairlines +
surface change (no drop shadows). Reserve `--primary` for links, selected states, focus underline, the
result "Next" button, and the drawer pull-tab active state — nothing else.

---

## 3. The locked screen — rewrite `src/App.tsx`

Structure the play view as a fixed-height frame that **never scrolls the page**:

```
<div class="app">                      /* html,body,#root,.app { height:100%; overflow:hidden } */
  <div class="screen">                 /* flex column, height:100dvh, overflow:hidden */
    <Hud .../>                          /* flex:none — docket/case/strikes/pay + Casual|Authentic + ? */
    <div class="stage">                /* flex:1; position:relative; overflow:hidden */
      <Desk .../>                       /* the case, absolutely filling the stage, no scroll */
      <RailTab/> or <SheetBar/>        /* the Rulebook opener (desktop rail / mobile bottom bar) */
      <ResultStrip/>                    /* slides up in-frame on a ruling */
      <Scrim/>
      <RulebookDrawer/> <RegDrawer/> <ExhibitDrawer/>
    </div>
    <StampBar .../>                     /* flex:none — pinned bottom */
  </div>
  {phaseOverlay}                        /* briefing/bossIntro/canonize/collapsed/graduated as bottom-sheet cards */
</div>
```

- Move all **drawer open/close** state into `App` with `useState` (UI-only; not part of `useCampaign`).
  One piece of state is enough: `const [drawer,setDrawer] = useState<null|'rb'|'reg'|'exh'>(null)`.
- The **result** is now an in-frame strip, not the current fixed-overlay `ResultFlash`. During
  `phase === 'result'` render `<ResultStrip>` inside the stage instead of a modal. Keep the boss-result
  handling (it currently re-shows the boss desk).
- Delete the old `.frame--*` art-container usage on the play surface; the `Frame`/`ArtKey` seam can stay
  in the file for later art but the new components should render plain Carbon divs.

### Drawer mechanics (CSS, from the prototype)

- **Desktop:** drawer is `position:absolute; top:0; right:0; height:100%; width:372px;
  transform:translateX(101%)`, `.is-open{transform:none}`. A vertical **rail tab** pinned to the stage's
  right edge toggles the Rulebook. Rulebook is **non-modal** (no scrim — you cross-reference while
  deciding). Registration/Exhibits are modal (scrim on).
- **Mobile:** drawer is a **bottom sheet** — `left/right:0; bottom:0; height:74%;
  transform:translateY(101%)`. The Rulebook opener is a persistent **bar above the stamps**
  ("Rulebook · N in play ▲"). Registration opens from a tool button under the claim.
- Toggle behaviour by a `.device--desktop` / `.device--mobile` class OR by CSS media query at 672px
  (Carbon's tablet breakpoint). In the real app use a media query on screen width, not a manual toggle.

**Acceptance:** at any supported size the page body does not scroll; only drawer bodies scroll internally.

---

## 4. Components to build / rewrite (`src/desk/`)

| Component | Change |
|---|---|
| `Hud.tsx` (new, from inline HUD in App) | Slim Carbon bar. Stats: Docket, Case (`queue position`), Strikes, Pay + the Casual↔Authentic content-switcher + a `?` help button. **Mobile:** hide stat labels + the Docket stat, keep it one line (see `.device--mobile .hud*` in the prototype). |
| `Desk.tsx` | Carbon case panel: caption row (`no` chip + light-300 caption + year), summary, **exhibit thumbnails** (buttons that open the Exhibit drawer — not big frames), the evidence chips, the claim with the **check-the-cite** action. Must fit the stage with no scroll; collapse the exhibits to thumbnails to buy vertical space. |
| `StampBar.tsx` | Three flat square Carbon stamps: **Infringes = `--error` red, Fair Use = `--success` green, Dismiss = `--ink` charcoal**, white labels, uppercase imprint in Plex SemiBold. Keep the Web Audio "thunk". Add a **locked** state for Fair Use (§6). Pin to the bottom; disable all three while a result is showing. |
| `RulebookDrawer.tsx` (was `Rulebook.tsx`) | Drawer body: a working-rule card (blue left rule + "Working" tag), then only the **in-play** permanent rules (§6 progressive), then a muted "N more unlock as you go" line. Header shows "Rulebook · X of 8 in play". |
| `RegistrationDrawer.tsx` (wraps `Certificate`) | Restyle `Certificate` as a Carbon structured-list (key/value rows, hairline top-rules). Forged seal → red seal ring + a red inline-notification flag. |
| `ExhibitDrawer.tsx` (wraps `ExhibitFrame`) | The Work vs Accused enlarged side-by-side (stacked on mobile). Keep the CSS motif per `kind`. |
| Phase cards (`BriefingCard`, `BossIntro`, `CanonizeCard`, `ResultFlash`, collapsed, graduated) | Restyle to Carbon **bottom-sheet** cards (white, hairline, square). Keep all copy and logic. `CanonizeCard` keeps the "narrows earlier law" beat + the real-case reveal — it's the payoff, don't lose it. |

Reuse the prototype's chip markup: 1px bordered rows; the deciding chip gets `border-left:3px solid
--primary` + a sentence-case "decides this" tag; YES = red outline, NO = green outline.

---

## 5. Result strip + strike fix — `src/state/useCampaign.ts`

Two changes, both about **timing** so the HUD is live and the strike count is correct:

1. **Increment strikes on the STAMP, not on PROCEED.** Today `STAMP` (docket, wrong) sets
   `phase:'result'` but leaves `strikes` unchanged; `PROCEED` from `result` does `strikes+1`. That's the
   off-by-one ("Strike 0 of 3"). Move the `strikes+1` (and the pay delta) into the `STAMP` reducer branch
   for a wrong docket ruling, and have `PROCEED` from a wrong `result` only decide `collapsed` vs
   `docket` by reading the already-incremented `strikes`. Do the same for the boss branch (it already
   increments on stamp — verify it stays consistent). After this, the result strip shows
   `Strike ${strikes} of 3 — ${3-strikes} left`, and the HUD Strikes/Pay tiles update the instant the
   stamp lands.
2. Expose `queuePosition` for the HUD "Case n / m" (e.g. `passed.length+1` of `synopses.length`, or the
   boss).

Keep the collapse-on-3-strikes and re-queue-to-back behaviour identical.

---

## 6. The onboarding fixes (P0)

### 6a. Locked Fair Use
Fair Use is never correct until L3 (Sony). Gate it:
- In `useCampaign`, expose `fairUseUnlocked = state.levelIndex >= 2` (L3 index) — or, more robustly,
  `permanent.includes('sony-universal') || activeIds.includes('sony-universal')`.
- `StampBar` renders the Fair Use button `disabled` with a "Unlocks in Docket 3" note until unlocked.

### 6b. Progressive Rulebook ("X of 8 in play")
Don't dump all six baseline rules on case one.
- Add `encountered: string[]` to `CampaignState`. When a case becomes current, add its
  `controllingPrecedentId` (and any threshold rule its predicate triggers — map `!copyrightable`→
  `baker-selden`/`R-...`, `wrongBodyOfLaw`→`R-VENUE`, `registration.valid===false`→`R-REGISTRATION`,
  `!ownershipValid`→`R-OWNERSHIP`, `accusedPredatesOriginal`→`R-INDEPENDENT`, `inPublicDomain`→`R-TERM`)
  to `encountered`.
- The Rulebook drawer lists: the working rule + permanent rules whose id ∈ `encountered`. Always allow
  `R-COPYING` (the base "copying infringes" rule) so level one isn't empty. Show
  `${shown} of ${PRECEDENTS.length}` in the header.
- If tracking `encountered` is too invasive for v1, an acceptable interim is: show working rule +
  `R-COPYING` + the rules referenced by *this level's* cases only. The point is: **not all 8 at once.**

### 6c. Deciding-chip emphasis (needs light content authoring)
The controlling evidence isn't always a fair-use factor (L1 turns on "it's a method", encoded in a
`flip`, not in a chip). So derive where possible and author where not:
- **Threshold DISMISS cases** (`!copyrightable`, `wrongBodyOfLaw`, forged reg, etc.): surface the
  triggered predicate as the single deciding chip and **de-emphasise or hide the 7 factor chips** — they
  don't decide it.
- **Merits cases:** highlight the factor(s) the controlling precedent turns on. Add an optional authored
  field to `Case`: `decisiveFactorKeys?: string[]` (dotted factor paths, e.g. `["purpose.transformative"]`)
  and populate it per case in `levels.ts`. Chips in that list get the "decides this" treatment; others
  render muted. This is the one change that touches content — keep it optional so unauthored cases still
  render all chips.

### 6d. Check-the-cite action
When `case.claim.citedPrecedentId` is set, render a Carbon button next to the claim
("Check it against the Rulebook ▸") that opens the Rulebook drawer scrolled to that precedent. It's the
skill-ceiling interaction (catching a misapplied cite) — make it first-class, not buried prose.

---

## 7. Responsive spec

- **Breakpoint:** 672px (Carbon tablet). Above = desktop layout (Rulebook right rail); below = mobile
  (Rulebook bottom sheet, one-column case, compact HUD, stamp hints hidden).
- **Touch targets:** 48px min on the stamps, tabs, drawer handles (Carbon spec).
- **Type:** display scales down but stays weight 300.
- Verify both at 1280×800 and 390×844 with no page scroll.

---

## 8. The three-stamp colour note (decision to confirm)

Carbon says "one accent colour." We extend it with **semantic outcome colour** on the three stamps
(red/green/charcoal) because the rulings *are* semantic outcomes — this is a deliberate, documented
exception, and IBM Blue stays reserved for interaction. If the team prefers strict Carbon, the fallback
is charcoal stamps with a coloured left-border stripe. Confirm before shipping; default to the semantic
trio (matches the prototype).

---

## 9. Verification checklist (definition of done)

- [ ] `npm run typecheck` and `npm test` pass (engine tests still green — you didn't change the grader).
- [ ] `npm run build` succeeds; `npm run dev` runs.
- [ ] **No page scroll** at 1280×800 and 390×844 — screenshot both. Only drawer bodies scroll.
- [ ] Rulebook opens/closes (rail on desktop, bottom sheet on mobile); non-modal on desktop.
- [ ] Registration and Exhibit drawers open with a scrim and close on scrim/✕.
- [ ] First wrong ruling reads **"Strike 1 of 3 — 2 left"**; HUD Strikes/Pay update on the stamp.
- [ ] Fair Use is disabled with "Unlocks in Docket 3" during L1–L2; active from L3.
- [ ] Rulebook shows a small in-play subset on L1, not all eight rules.
- [ ] "Check the cite" appears on L6 cases and opens the Rulebook to the cited rule.
- [ ] Casual↔Authentic still swaps chip + rule vocabulary.
- [ ] Canonize card still shows the real-case reveal + "narrows earlier law".
- [ ] Play the full campaign once (see `docs/ux-research/playthrough-driver.mjs` for the answer key /
      a Playwright driver you can adapt) to confirm the loop still resolves end-to-end.

## 10. Gotchas

- **StrictMode** double-invokes effects in dev — keep the Web Audio init idempotent (it already guards).
- Don't let a drawer or the result strip cover the **stamps** or **HUD** — anchor drawers inside
  `.stage`, not the whole screen.
- `evaluate()` throws on `isOpen` cases — none exist yet, but don't call it on them.
- Preserve `prefers-reduced-motion` handling (the prototype disables drawer transitions under it).
- The prototype's `CASES` array is sample data for the demo — the real app already has the full content
  in `levels.ts`; wire the components to `useCampaign`'s `currentCase`, don't hardcode.
