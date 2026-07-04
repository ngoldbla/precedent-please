# Precedent, Please — Full Playthrough Critique

*A player's-eye review after playing all 31 dockets start to finish, from the L1
tutorial (Baker v. Selden) through the cross-IP masters to the "The rulebook is
written" ending. Screenshots referenced inline live in [`docs/playthrough/`](./docs/playthrough).*

---

## How I played it

I drove the real build (`npm run dev`) end to end in a browser, stamping every
case and advancing through every phase — briefing → drill → boss → canonize — for
all 31 levels, plus deliberately taking three strikes on Docket 1 to see the
collapse path. Final tally: **31 doctrines settled, 299 cases upheld, $2,115 pay.**

The verdict up front: **the *idea* is genuinely great and the doctrinal content is
excellent, but the moment-to-moment *game* is thin.** The loop is "read the
highlighted line, press the coloured button, repeat 300 times." The clever ideas
(precedent-as-progression, the narrowing payoff, regime rotations) are real and
land — but they're wrapped around a decision that is too often made *for* you, on a
screen that is two-thirds empty.

---

## What's fun

### 1. Precedent-as-progression is a real hook
The central conceit — a rulebook that *grows* as you decide landmark cases, and
canonizing a boss turns a "working rule" into permanent law — is smart and
thematically perfect. The **canonize card** reveal ("The Satire Line **is now**
Rogers v. Koons (1992)" + the real quote) is the most satisfying beat in the game.
You feel like you're writing case law.

![Canonize / precedent-set reveal](./docs/playthrough/21-canonize-L6-narrows.png)

### 2. The narrowing payoff is the standout "aha"
Level 6 delivers on the design's promise: once **Campbell** (Parody Rule) is
permanent, a satire case reads FAIR USE — then **Rogers v. Koons** *narrows* it
back to INFRINGES. Same facts, different outcome, because the rulebook evolved.
That's a genuinely clever teaching mechanic that no flashcard app achieves, and it
made me stop and think. This should be the emotional and mechanical centrepiece —
right now it appears once and is easy to miss.

### 3. Regime rotations keep 31 levels from being one level
Transferring to the **Trademark Division**, then **Patent**, **Trade Secret**, and
**CFAA** divisions — each with new stamp faces (CONFUSING / NO MARK / NOMINATIVE;
UNAUTHORIZED / NO VIOLATION / AUTHORIZED) and its own vocabulary of chips — is the
single best structural decision in the game. The Van Buren "gates-up-or-down vs.
improper-purpose" case below is a real, correct piece of law rendered as a stamp
decision. This variety is what carried me through the back half.

![Trademark division rotation briefing](./docs/playthrough/30-briefing-L22-trademark.png)
![CFAA / Van Buren desk](./docs/playthrough/35-desk-L25-cfaa.png)

### 4. Reversals teach instead of just punishing
A wrong stamp reverses "on appeal" and tells you the correct answer *and the rule
behind it* ("The Interface Rule: An API is not free just because it is an
interface"). Mistakes are educational, not merely a slap. The casual↔authentic
terminology toggle in the HUD is a lovely touch that lets the same build serve a
curious teenager and a law student.

![Reversal feedback teaches the rule](./docs/playthrough/05-reversal-strip.png)

---

## What's boring or weak

### 1. There is nothing to actually *look at* — the desk is two-thirds empty
This is the biggest problem. *Papers, Please*'s soul is **visual document
inspection**: you compare a photo to a face, a date to a chart, a seal to a
sample. Here, every exhibit is a grey diagonal-stripe placeholder with a tiny
glyph, and **"Compare exhibits" opens a drawer of the same empty placeholders.**
There is no act of looking, comparing, or spotting. On early single-factor cases,
the entire middle of the screen — half the viewport — is dead white space.

![Empty desk with one chip and a huge white gap](./docs/playthrough/02-desk-L1.png)
![The exhibit drawer reveals nothing to compare](./docs/playthrough/04-exhibit-open.png)

The README says this is deliberate ("Containers, not sprites… every frame renders
in pure CSS today"), and as an *engineering* stance it's clean. But as a *player*,
the promised inspection game isn't there — I'm reading a text summary and a list of
yes/no chips, not examining evidence.

### 2. The game frequently hands you the answer
The decision often collapses to reading one row literally tagged **"decides
this."** On Docket 1, the chip reads *"A method or blank form, not real expression?
**YES**"* → the answer is DISMISS. That's not deduction; that's transcription. The
`deciding`/`muted` split is good for readability but it removes the puzzle: the
dispositive fact is pre-highlighted and pre-answered.

Worse, **the boss uses the exact same single chip as its own drill.** Compare the
L1 drill (QuickTax) and the L1 boss (Selden's Estate v. Baker) — identical
"decides this" chip, identical answer. The boss gets a banner and a High-Bench
intro card, but mechanically it's the same one-line read.

![The L1 boss — same single dispositive chip as the drill](./docs/playthrough/07-boss-intro-L1.png)

### 3. No stakes — pay is a number that does nothing
There's a Pay counter ($5 correct / −$5 wrong / +$25 boss) but **it is never spent
on anything** — no rent, no quota, no shop, no fail state tied to money. I finished
with $2,115 and it meant exactly nothing. *Papers, Please* got its tension from
"can I make rent this week"; here the economy is a vanity scoreboard. The only real
pressure is the 3-strike collapse, which just makes you re-do the docket.

### 4. The loop never mechanically evolves
By Docket 8 I had seen everything the game does: read chips → stamp → "Next case" →
read result → "Next case." That exact loop repeats ~300 times. What changes is the
*vocabulary* (trademark words, CFAA words), never the *interaction*. There's no
second verb. No multi-issue case that needs two stamps, no timed docket, no "your
own past ruling is cited back at you and must stay consistent," no branching. 31
levels is a lot of the same click.

### 5. Collapse punishes with pure repetition
Three strikes voids the docket and re-drills **the identical seeded set of cases** —
the same captions, same facts, same answers you just saw. Failing doesn't teach you
a varied set; it makes you re-type the same transcription. It reads as a time-out,
not a challenge.

![Docket collapsed — re-drills the same cases](./docs/playthrough/06-collapsed-card.png)

### 6. The ending writes a cheque the game doesn't cash
The graduation screen teases *"the AI-era docket is already stacking up."* But there
are **zero AI-era "open" cases in the content** (`grep isOpen: true` → 0), and the
engine's `evaluate()` actively throws on open cases. The most interesting-sounding
content — cases with no right answer, graded on your *consistency* with your own
precedents — is announced as the finale and then doesn't exist.

![Ending teases AI-era content that isn't implemented](./docs/playthrough/41-graduated.png)

---

## Smaller friction I hit

- **Onboarding drops you in cold.** The very first briefing hands you a doctrine
  ("The Expression Rule") before ever explaining that there are three stamps, that
  FAIR USE is *locked until Docket 3*, or how a chip maps to a stamp. A new player's
  first action is a decision with un-taught rules.
- **The cite-check is passive.** "Check it against the Rulebook ▸" is a nice idea —
  a claim cites a precedent, is the citation valid? — but it just opens the Rulebook
  as reference and the "is this citation a bluff?" sub-puzzle isn't a real gated
  interaction. In my playthrough it even scrolled to the *working* rule rather than
  the *cited* one.

  ![Cite-check opens the Rulebook as passive reference](./docs/playthrough/19-cite-check.png)
- **The Rulebook is a thin vertical rail tab** on the desktop edge — easy to miss,
  and the one piece of reference you actually need is behind the least prominent
  control on screen while half the screen sits empty.
- **The "slam" is invisible.** There's a synthesized audio thunk but no visual stamp
  animation/ink — the single most satisfying micro-moment in the genre is absent.

---

## A content bug my playthrough surfaced

**Two different boss levels share the identical caption "Oracle America v. Google" —
with opposite correct answers.** Docket 14 (the Oracle API case) grades **INFRINGES**;
Docket 20 (the reimplementation case) grades **FAIR USE**. Nothing on the desk or in
the HUD disambiguates them — same title, same `</>` glyph, opposite outcome. It's
legally defensible (they *are* two rulings in the same saga), but as presented it's
indistinguishable and confusing. It also broke automated identification, which is a
smell: if a script can't tell two cases apart by everything shown on screen, a
player can't either. Give them distinct captions (e.g. *"Oracle v. Google
(API copyrightability)"* vs *"Google v. Oracle (fair use)"*).

---

## Recommendations, roughly prioritized

**High impact / define the game:**
1. **Give the player something to inspect.** Even procedurally: real (CSS or SVG)
   thumbnails that visibly differ, a seal to eyeball, a date that contradicts the
   claim, side-by-side works where similarity is *seen*, not stated. Make "Compare
   exhibits" an act, not an empty drawer.
2. **Stop pre-answering the case.** Reserve the "decides this" tag for the tutorial
   dockets, then remove the crutch so the player must weigh the chips themselves.
   Hide it entirely on bosses.
3. **Make bosses mechanically harder,** not just ceremonially. Multiple sub-issues,
   a dissent to weigh, a planted bad citation to catch, a higher pass bar.

**Medium impact / add depth:**
4. **Give pay a purpose** (a docket quota, or spend it to unlock the authentic
   vocabulary / hint tokens), or cut the counter — an idle number reads as unfinished.
5. **Introduce a second verb over the 31 levels** so the loop evolves: a multi-issue
   case needing two stamps, a timed docket, or — best of all — **ship the promised
   AI-era open cases** graded on consistency with the precedents *you* set. That's
   the game's most original idea and it's currently vaporware in the ending text.
6. **Vary the collapse re-drill** (draw a fresh subset, or a harder one) so failure
   isn't pure repetition.

**Low effort / polish:**
7. Fix the duplicate "Oracle America v. Google" caption.
8. Add a real stamp-slam animation to match the audio.
9. Add a 20-second interactive tutorial that teaches the three stamps and the
   FAIR-USE lock before the first real decision.
10. Make the Rulebook opener more prominent, and have cite-check jump to the *cited*
    rule.

---

## Bottom line

*Precedent, Please* has an **A-grade premise and A-grade legal content** stapled to a
**C-grade core loop.** The precedent ladder, the narrowing payoff, and the regime
rotations prove the concept is worth building. But right now the player mostly reads
a pre-highlighted fact and presses a coloured button, on an empty desk, for no
stakes, 300 times. Turn "read the answer the game gave you" into "examine the
evidence and *find* the answer," give the desk something to look at, and pay off the
AI-era promise — and this goes from a clever teaching toy to an actual game.
