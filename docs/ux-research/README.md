# Loop UX Field Notes — *Precedent, Please*

*Examiner's field notes from a full end-to-end playthrough of the prototype (all six levels,
casual and authentic registers, at 1440×1000).*

A formatted, illustrated version of this report is also published as an interactive page (an
"examiner's field notes" layout, light/dark aware). Screenshots were captured by driving the running
prototype with Playwright — see [`playthrough-driver.mjs`](./playthrough-driver.mjs).

---

## The verdict

The core loop already works and it is genuinely fun. **Read the chips → cross-check the Rulebook →
slam a stamp** is a tight, legible decision with a satisfying *ka-chunk* and an instant verdict. The
intellectual hook lands too: beating a boss canonizes a rule as permanent law, and a later precedent
can **narrow** an earlier one so the same facts flip — that is the whole promise of the design, and
it's here.

The one thing standing between this prototype and its own stated goals is **onboarding**. The design
doc promises "Day 1 has exactly one rule" and load that "grows with mastery" (DESIGN.md §3). The build
instead opens case one with a seven-entry Rulebook, seven factor chips, and all three stamps live. The
loop is great; it just hands the player the entire vocabulary on the first slam.

| | |
|---|---|
| Doctrines settled | 6 |
| Cases ruled | 24 |
| Stamps (one action) | 3 |
| Rules shown on case 1 | 7 |
| Height of the *simplest* case @1440-wide | 1066px (does not fit a 1000px screen) |

---

## One lap around the desk

Every level is the same four-beat rhythm: a rule is briefed → you drill fictional cases against it →
a landmark boss arrives → ruling it correctly writes the rule into permanent law.

### Beat 1 · Briefing — a rule lands on the desk
![Docket briefing](./images/01-briefing.jpg)

One provisional rule, a clear mandate, plain language. This is the strongest onboarding moment in the
game. **Snag:** the full desk (all seven rules, all seven chips) is already lit behind the card, so the
"one rule" framing is undercut the instant you click through.

### Beat 2 · Drill — inspect, then stamp
![The desk](./images/02-desk-casual.jpg)

The whole game lives on one panel: summary, the two works, seven plain-language factor chips, the
registration certificate, the claim, and the Rulebook rail with three stamps. **Fun:** the chips
("Made money from it? · Copied the heart?") let you reason without a law degree. **Snag:** on this first
case the deciding fact is "it's a method, not expression" — buried in the summary/claim — while seven
*irrelevant* fair-use chips dominate the screen and invite pattern-matching over reading.

### Beat 2a · The casual ↔ authentic toggle
![Authentic terminology mode](./images/03-desk-authentic.jpg)

One toggle swaps every chip and rule from plain speech to real doctrine ("Made money from it?" →
"Commercial purpose (§107·1)"). The same build is a casual game and a copyright-course teaching tool —
a rare two-audiences-one-build win.

### Beat 2b · Feedback — every miss teaches
![Reversed on appeal](./images/04-reversed.jpg)

A wrong stamp is "reversed on appeal," tells you the correct stamp, and shows the exact rule you missed.
**Bug:** the first miss reads *"Strike 0 of 3 — 3 left before the docket collapses."* It should read
**Strike 1 of 3**. The flash reads the strike count before it's incremented (the increment happens on
*Proceed*), and the HUD tiles lag a beat too.

### Beat 3 · Boss — the High Bench
![Boss intro](./images/05-boss-intro.jpg)

Pass every drill case and the real landmark reaches the high bench with heightened ceremony. The stakes
step up cleanly without changing the core action — you *earned* the boss.

### Beat 4 · Canonize — the dessert
![Canonize / real-case reveal](./images/06-canonize-l1.jpg)

Rule the boss correctly and the rule is stamped **PRECEDENT SET** — permanent law — and the real case
is revealed (*Baker v. Selden*, 1879) with an *Obra Dinn*-style "what really happened" card. **This is
the best beat in the game.** You learn a real case as a reward, never as an exam.

### Late game · the skill ceiling, and the payoff
![Level 6 boss with mis-cite and grown rulebook](./images/08-l6-boss-miscite.jpg)

By level six the litigant *cites a precedent at you* — "Cites: The Parody Rule" — and it's misapplied.
Catching that the cite doesn't actually control is the highest expression of skill in the loop.
**Snag:** that gotcha is one line of prose at the bottom of a now-scrolling dossier, far from the
Rulebook it asks you to check.

![Rogers narrows Campbell](./images/07-canonize-l6-narrows.jpg)

Canonizing *Rogers v. Koons* explicitly **narrows** the earlier Parody Rule — a satire case that would
have been fair use now infringes. This is the design's central promise (law is time-bound) delivered as
a playable mechanic. **It is the payload; it is worth building the onboarding ramp to protect it.**

### Fail & finish
![Docket collapsed](./images/09-collapsed.jpg)
![The rulebook is written](./images/10-graduated.jpg)

Three strikes voids the docket and re-drills — a clean, on-theme fail loop (more paperwork, no
game-over). The campaign closes by handing off to the unwritten AI-era docket.

---

## Where the fun already is (protect these)

- **The stamp is a good verb** — three color-coded stamps, a synthesized thunk, an instant UPHELD/REVERSED verdict.
- **Legibility holds** — plain chips mean you can rule with no prior legal knowledge; the answer is derivable from the desk.
- **The reveal is the reward** — learning *Baker, Feist, Sony, Campbell, Rogers* as post-boss dessert.
- **Precedent that narrows precedent** — the same facts resolving differently gives the six levels a real arc.
- **The register toggle** — casual ↔ authentic, costless to the casual player, a genuine classroom hook.

---

## Findings — teaching one step at a time

Ordered by leverage. Nearly all trace to one root cause: **the desk reveals the finished game on turn
one instead of growing with the player.**

### P0 · The whole rulebook arrives on case one
Case one shows a working rule *plus* six permanent baseline rules, seven chips, and all three stamps —
before the player has ruled once. DESIGN.md §3: *"Day 1 has exactly one rule … FAIR USE and each new
factor/precedent unlock one at a time, so cognitive load grows with mastery."*
**Fix:** progressive disclosure of the Rulebook. Show only the rules a level's cases test; reveal each
permanent rule the first time a case turns on it. The Rulebook *growing* is the progression — spend it,
don't front-load it.

### P0 · All three stamps are live before two of them can ever be right
FAIR USE is never correct until level three (Sony), yet the stamp is active and un-signposted from case
one — one of three primary actions is a silent trap for two whole levels.
**Fix:** start with INFRINGES / DISMISS only; introduce FAIR USE with a one-card explainer the first time
a case needs it. A locked third stamp with a "not yet" state teaches the ramp instead of hiding it.

### P1 · The decision doesn't fit one screen
The simplest case is 1066px tall @1440-wide; the level-six boss overflows further and clips its own
banner. The claim — often the decisive fact for a DISMISS — sits at the very bottom, far from the
Rulebook and stamps. Eye travel: summary → chips → claim → rulebook → stamp.
**Fix:** collapse the (empty) exhibit frames to thumbnails until clicked, lift the claim beside the
summary, and pin the StampBar. Target: cleanest case fits 1440×900 with no scroll.

### P1 · The strike counter is off by one
First reversal reads "Strike 0 of 3 — 3 left"; HUD strike/pay tiles don't move until the flash is
dismissed. The pressure system contradicts its own count on the first mistake.
**Fix:** show the post-increment strike in the flash, and update the HUD on the stamp, not on Proceed.

### P1 · The best decision is the least visible one
Catching a mis-cited precedent is the loop's skill ceiling, but the cite hint is buried in body text at
the bottom of a scrolling dossier.
**Fix:** promote a cited precedent to a first-class chip beside the Rulebook that the player can hold
against a rule to test whether it controls. This is where the doc's unbuilt "point the rulebook at the
evidence" tool belongs.

### P1 · Chips are shown even when they don't decide the case
All seven fair-use chips render on every case, including threshold cases (wrong venue, forged seal,
public domain) the four factors have nothing to do with.
**Fix:** introduce chips one factor at a time across levels 3–6 (purpose → nature → amount → market);
on threshold cases de-emphasize or omit the factor grid.

### P2 · No first-run tutorial for the act of stamping
The briefing explains the rule but never the verbs (DISMISS vs FAIR USE, what a strike costs, that a
cite can be a trap).
**Fix:** a 20-second first-run overlay introducing one thing at a time — read the summary → here is the
one rule → here is the stamp, you try.

### P2 · The backlog and the streak are invisible
DESIGN.md §8 calls for a visible docket queue and a clean-docket streak bonus; today progress is a lone
"Mastery n/3" and pay ticks silently.
**Fix:** add a queue indicator ("Case 2 of 3 · 1 to master") and a visible streak; animate pay/strike
tiles on change.

---

## If you fix three things

1. **P0 — Grow the Rulebook and stamps with the player.** One rule, two stamps on day one. Restores the
   "one step at a time" ramp; turns the Rulebook's growth into the progression itself.
2. **P0 — Show only the chips that decide the current doctrine.** Stops chip pattern-matching; keeps
   attention on the evidence that actually controls.
3. **P1 — Make the cleanest case fit one screen and pin the stamps.** The decision, its inputs, and its
   action belong in one glance — the genre's core readability.

*The loop is good — protect the reveal, ramp the rest.*

---

## Single-screen redesign (Carbon)

Follow-up to the field notes: the desk rebuilt as **one locked screen that never scrolls**, with all
reference material moved into **pull-out drawers** — a **desktop** and a **mobile** version — styled to
IBM's **Carbon Design System** (IBM Plex Sans, flat 0px corners, one-blue accent, 1px hairlines).

Interactive prototype: [`single-screen-redesign.html`](./single-screen-redesign.html) (self-contained,
Plex Sans embedded; both device prototypes are clickable — stamp a case, pull the drawers).

### What locks on screen vs. what pulls out

| Locked (always visible) | Drawer (pulled out on demand) |
|---|---|
| HUD — docket / case / strikes / pay + casual↔authentic | **Rulebook** — right rail (desktop) / bottom sheet (mobile), non-modal, shows only rules *in play* |
| Case caption + summary | **Registration certificate** — decisive only for threshold cases; closed by default |
| Deciding factor chips (the controlling one is marked) | **Exhibits — compare** — Work vs Accused enlarged; a lightbox, not a scroll |
| The claim + a **"check the cite"** action | **Casebook & help / tutorial** — reference, never in the decision path |
| The three stamps (pinned bottom) + in-frame result strip | **Phase cards** (briefing / boss / canonize) — bottom-sheet drawers |

### Improvements implemented in the prototype

- **P0 — Progressive Rulebook.** Drawer badged "3 of 8 in play"; rules appear as cases put them in play.
- **P0 — Two stamps on day one.** Fair Use is locked with a visible "Unlocks in Docket 3" note.
- **P0 — Deciding chips only.** The controlling factor carries a blue rule + a "decides this" tag.
- **P1 — Locked screen.** Case + stamps + HUD always visible; reference lives in drawers; zero page scroll.
- **P1 — "Check the cite" is a button** that opens the Rulebook to the cited rule.
- **P1 — Strike counter fixed** ("Strike 1 of 3 — 2 left") with live HUD updates on the stamp.
- **P2 — Queue + streak** surfaced in the HUD; one-step coach marks noted.

![Desktop — locked desk with the Rulebook drawer pulled out](./images/redesign-desktop.jpg)
![Mobile — the same desk, one column, Rulebook as a bottom sheet](./images/redesign-mobile.jpg)
