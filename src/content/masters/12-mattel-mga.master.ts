/**
 * Master 12 — The Idea-Ownership Rule (boss: Mattel Inc. v. MGA Entertainment, 2010).
 *
 * Doctrine taught: an employer does NOT automatically own every idea or design an
 * employee creates. Work conceived on personal time, outside the scope of the job,
 * belongs to the worker — an overbroad "we own everything you think of" assignment
 * reaches too far and its infringement claim fails. DISMISS.
 *
 * Skeleton (per docs/CASE_FACTORY.md §5, checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline INFRINGES, flip `mattel-mga` → DISMISS (own time / outside scope).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (design made squarely within the job → owned).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded only in case-studies/json/37-mattel-inc-v-mga-entertainment-inc.json.
 */

import type { Case, MasterModule } from "../authoring";
import { clean, F, reg } from "../authoring";

const ERA = "2010s" as const;
const YEAR = 2237;

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) -------

/** Employer overreach: baseline INFRINGES, flips to DISMISS once the Idea-Ownership Rule is in force. */
const doctrine = {
  ...clean,
  controllingPrecedentId: "mattel-mga",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "mattel-mga", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
} satisfies Partial<Case>;

/** Design made squarely within the job → validly owned → an ordinary copying case. */
const meritsInfringes = {
  ...clean,
  controllingPrecedentId: "R-COPYING",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — one original work, "Nova Doll", flips the stamp ==============
  {
    id: "L12-S1",
    caption: "ToyTitan v. Designer Bryce",
    era: ERA,
    year: YEAR,
    summary:
      "Designer Bryce sketched the Nova Doll at her kitchen table, nights and weekends, months before ToyTitan ever put her on dolls. The studio says its contract swallowed it anyway.",
    works: {
      original: { title: "The Nova Doll", kind: "sculpture", caption: "Fashion-doll concept sketched at home", year: 2234 },
      accused: { title: "Nova Doll line", kind: "sculpture", caption: "Bryce's own dolls, sold elsewhere", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("D. Bryce", "VA-2-234-118", 2234),
    claim: { text: "ToyTitan waves its 'we own every idea you have' clause and insists the Nova Doll was 'ours the moment she thought it.'" },
    ...doctrine,
  },
  {
    id: "L12-S2",
    caption: "Designer Bryce v. Knockoff Kart",
    era: ERA,
    year: YEAR,
    summary:
      "Now selling the Nova Doll herself, Bryce catches a cart vendor casting exact copies from a stolen mold and undercutting her at every fair.",
    works: {
      original: { title: "The Nova Doll", kind: "sculpture", caption: "Bryce's own registered doll", year: 2234 },
      accused: { title: "Nova Doll (cast copy)", kind: "sculpture", caption: "Molded knockoffs sold for cash", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("D. Bryce", "VA-2-234-118", 2234),
    claim: { text: "Bryce owns the doll outright and the vendor copied it mold-for-mold — plain and simple." },
    ...meritsInfringes,
  },

  // === ON-DOCTRINE — employer overreach on out-of-scope / own-time work =============
  {
    id: "L12-S3",
    caption: "MegaMold Toys v. Sculptor Quill",
    era: ERA,
    year: YEAR,
    summary:
      "Quill carved his monster-figure prototype in his home garage on Sundays. MegaMold, which only ever assigned him packaging mock-ups, now claims the figure.",
    works: {
      original: { title: "Gargoyle Gus", kind: "sculpture", caption: "Weekend-carved action figure", year: 2235 },
      accused: { title: "Gargoyle Gus (Quill's line)", kind: "sculpture", caption: "The figure Quill licensed himself", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Sculptor Quill", "VA-2-235-407", 2235),
    claim: { text: "MegaMold says every worker's brainwave 'belongs to the company store,' garage hours or not." },
    ...doctrine,
  },
  {
    id: "L12-S4",
    caption: "GigaGames v. Coder Reyes",
    era: ERA,
    year: YEAR,
    summary:
      "Reyes spent her day job maintaining GigaGames' billing tools and her nights building a little tile-puzzle app of her own. Guess which one GigaGames sued over.",
    works: {
      original: { title: "Tumble Tiles", kind: "code", caption: "A home-built puzzle app", year: 2236 },
      accused: { title: "Tumble Tiles (store listing)", kind: "code", caption: "Reyes' own release", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("A. Reyes", "TX-2-236-551", 2236),
    claim: { text: "GigaGames argues her employment contract 'covers anything she codes, anywhere, forever.'" },
    ...doctrine,
  },
  {
    id: "L12-S5",
    caption: "Nimbus Studios v. Animator Vane",
    era: ERA,
    year: YEAR,
    summary:
      "On unpaid evenings Vane drew a wide-eyed fox character for a webcomic hobby. Nimbus, who employed her to ink other people's storyboards, wants the fox.",
    works: {
      original: { title: "Fennec the Fox", kind: "photo", caption: "Personal webcomic character", year: 2235 },
      accused: { title: "Fennec merchandise", kind: "photo", caption: "Vane's own comic and prints", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("M. Vane", "VA-2-235-902", 2235),
    claim: { text: "Nimbus claims the fox is a 'work of the studio' because Vane 'is a studio person even off the clock.'" },
    ...doctrine,
  },
  {
    id: "L12-S6",
    caption: "BrightBox Software v. Engineer Doss",
    era: ERA,
    year: YEAR,
    summary:
      "Doss shipped a weekend note-taking app built entirely on his own laptop. BrightBox, whose assignment to him was a database migration, filed a takedown the next morning.",
    works: {
      original: { title: "JotJar", kind: "code", caption: "A personal weekend side project", year: 2236 },
      accused: { title: "JotJar 1.0", kind: "code", caption: "Doss' own app-store release", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("E. Doss", "TX-2-236-118", 2236),
    claim: { text: "BrightBox insists its assignment clause is 'total' — 'anything an engineer builds is ours by default.'" },
    ...doctrine,
  },
  {
    id: "L12-S7",
    caption: "Carousel Toys v. Illustrator Fenn",
    era: ERA,
    year: YEAR,
    summary:
      "Fenn drew his glamour-doll fashion plates a full year before Carousel even hired him. Carousel's welcome packet, he learns, claimed 'all prior and future ideas.'",
    works: {
      original: { title: "Runway Roses", kind: "photo", caption: "Doll fashion plates drawn pre-hire", year: 2234 },
      accused: { title: "Runway Roses dolls", kind: "sculpture", caption: "A line Fenn licensed to a rival", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("R. Fenn", "VA-2-234-640", 2234),
    claim: { text: "Carousel says its onboarding form retroactively 'assigns everything he ever drew' — even work that predates the job." },
    ...doctrine,
  },
  {
    id: "L12-S8",
    caption: "AtlasPlay v. Modeler Crane",
    era: ERA,
    year: YEAR,
    summary:
      "Crane designed a cooperative dungeon board game at his dining table over one long winter. AtlasPlay, which hired him to paint miniatures, wants the whole box.",
    works: {
      original: { title: "Lantern Hollow", kind: "book", caption: "A home-designed board game", year: 2235 },
      accused: { title: "Lantern Hollow (Crane's edition)", kind: "book", caption: "Crane's self-published game", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Modeler Crane", "TX-2-235-773", 2235),
    claim: { text: "AtlasPlay argues a paintshop contract 'naturally covers' any game its painter dreams up at home." },
    ...doctrine,
  },
  {
    id: "L12-S9",
    caption: "Wondersmith Toys v. Designer Lune",
    era: ERA,
    year: YEAR,
    summary:
      "Lune sculpted a delicate doll face in her personal home studio, past midnight, on materials she bought herself. Wondersmith assigned her only to size existing molds.",
    works: {
      original: { title: "Porcelain Pearl", kind: "sculpture", caption: "A doll face sculpted at home", year: 2236 },
      accused: { title: "Porcelain Pearl dolls", kind: "sculpture", caption: "Lune's own boutique line", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("D. Lune", "VA-2-236-114", 2236),
    claim: { text: "Wondersmith calls the sculpt 'company property' because 'her hands are on our payroll.'" },
    ...doctrine,
  },
  {
    id: "L12-S10",
    caption: "PixelForge v. Artist Okafor",
    era: ERA,
    year: YEAR,
    summary:
      "On her own time Okafor painted a knight-heroine for a portfolio piece. PixelForge, whose day job for her was UI icons, says the knight is theirs.",
    works: {
      original: { title: "Ser Valen", kind: "photo", caption: "A personal portfolio character", year: 2235 },
      accused: { title: "Ser Valen (indie game)", kind: "code", caption: "A game Okafor made after hours", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Artist Okafor", "VA-2-235-330", 2235),
    claim: { text: "PixelForge argues that 'anything an artist paints reflects our brand,' so the knight is a work for hire." },
    ...doctrine,
  },
  {
    id: "L12-S11",
    caption: "HappyHatch v. Hobbyist Devon",
    era: ERA,
    year: YEAR,
    summary:
      "Devon stitched a bug-eyed plush chick as a birthday gift, then sold a few at a craft stall. HappyHatch, his weekday employer, demands the pattern.",
    works: {
      original: { title: "Cheepers", kind: "sculpture", caption: "A weekend hobby plush", year: 2236 },
      accused: { title: "Cheepers plush", kind: "sculpture", caption: "Devon's small-batch craft run", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Hobbyist Devon", "VA-2-236-771", 2236),
    claim: { text: "HappyHatch insists a plushmaker 'never really clocks out,' so the birthday gift is really theirs." },
    ...doctrine,
  },
  {
    id: "L12-S12",
    caption: "Cobalt Interactive v. Writer Sable",
    era: ERA,
    year: YEAR,
    summary:
      "Sable filled a personal notebook with a sprawling fantasy world on the train home. Cobalt hired him to test other people's games, not to build worlds — but it filed anyway.",
    works: {
      original: { title: "The Ashen Reaches", kind: "book", caption: "A private worldbuilding notebook", year: 2235 },
      accused: { title: "The Ashen Reaches (novel)", kind: "book", caption: "Sable's self-published book", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Writer Sable", "TX-2-235-908", 2235),
    claim: { text: "Cobalt argues a QA contract 'implicitly covers all creative output,' notebooks included." },
    ...doctrine,
  },
  {
    id: "L12-S13",
    caption: "FunFleet Toys v. Sculptor Bianchi",
    era: ERA,
    year: YEAR,
    summary:
      "Bianchi modeled a chunky toy hovercar at home for fun. FunFleet, which employed her to touch up factory paint masks, wants the hovercar.",
    works: {
      original: { title: "Zoomer Nine", kind: "sculpture", caption: "A toy vehicle modeled at home", year: 2236 },
      accused: { title: "Zoomer Nine (Bianchi's run)", kind: "sculpture", caption: "Her own die-cast release", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Sculptor Bianchi", "VA-2-236-455", 2236),
    claim: { text: "FunFleet says its 'sweeping invention clause' captures 'every toy that crosses her mind.'" },
    ...doctrine,
  },
  {
    id: "L12-S14",
    caption: "StarStitch v. Designer Ames",
    era: ERA,
    year: YEAR,
    summary:
      "Off the clock, Ames sketched a whole capsule wardrobe for fashion dolls. StarStitch, who assigned her only to grade hemlines, claims the collection.",
    works: {
      original: { title: "Velvet Season", kind: "photo", caption: "A doll wardrobe drawn off-hours", year: 2235 },
      accused: { title: "Velvet Season line", kind: "sculpture", caption: "Ames' own doll-clothing brand", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("D. Ames", "VA-2-235-661", 2235),
    claim: { text: "StarStitch insists 'a seamstress on salary sews for us alone,' even at her own machine." },
    ...doctrine,
  },
  {
    id: "L12-S15",
    caption: "NovaWorks v. Concepter Idris",
    era: ERA,
    year: YEAR,
    summary:
      "Idris boarded an entire doll line on personal nights while employed only to label swatches. NovaWorks now claims 'every board, every night.'",
    works: {
      original: { title: "City Sparrows", kind: "photo", caption: "A doll line concept boarded at home", year: 2236 },
      accused: { title: "City Sparrows dolls", kind: "sculpture", caption: "Idris' own pitched line", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Concepter Idris", "VA-2-236-208", 2236),
    claim: { text: "NovaWorks reads its contract to mean 'we own the idea before you finish having it.'" },
    ...doctrine,
  },
  {
    id: "L12-S16",
    caption: "Merriment Media v. Composer Pike",
    era: ERA,
    year: YEAR,
    summary:
      "Pike wrote a hook for his own weekend band, on his own keyboard, at home. Merriment, which hired him to edit ad audio, wants the song.",
    works: {
      original: { title: "Slow Comet", kind: "album", caption: "A tune written for Pike's band", year: 2235 },
      accused: { title: "Slow Comet (single)", kind: "album", caption: "The band's own release", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Composer Pike", "PA-2-235-119", 2235),
    claim: { text: "Merriment argues an audio-editor contract 'obviously covers any melody he hums,' band or no band." },
    ...doctrine,
  },
  {
    id: "L12-S17",
    caption: "BuildBlox v. Designer Renn",
    era: ERA,
    year: YEAR,
    summary:
      "Renn designed a clever bridge-building brick set at home. BuildBlox, whose only assignment to him was catalog layout, claims the set.",
    works: {
      original: { title: "Spanworks", kind: "sculpture", caption: "A construction-toy set made off-hours", year: 2236 },
      accused: { title: "Spanworks kit", kind: "sculpture", caption: "Renn's self-funded kit", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Designer Renn", "VA-2-236-337", 2236),
    claim: { text: "BuildBlox says its 'catch-all invention clause' means 'if you build it, we brand it.'" },
    ...doctrine,
  },
  {
    id: "L12-S18",
    caption: "DreamDoll Co. v. Painter Voss",
    era: ERA,
    year: YEAR,
    summary:
      "Voss painted a series of moody doll portraits on her own weekends. DreamDoll, who hired her to prime blank heads, claims the portraits.",
    works: {
      original: { title: "Midnight Belles", kind: "photo", caption: "Personal doll portraits", year: 2235 },
      accused: { title: "Midnight Belles prints", kind: "photo", caption: "Voss' own print series", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Painter Voss", "VA-2-235-556", 2235),
    claim: { text: "DreamDoll argues 'a painter we pay paints for us,' whichever brush and whichever weekend." },
    ...doctrine,
  },
  {
    id: "L12-S19",
    caption: "Tinbox Toys v. Inventor Marsh",
    era: ERA,
    year: YEAR,
    summary:
      "Marsh's contract said, in plain words, that it covered 'packaging copy.' He designed a wind-up tin robot on his own — squarely outside that scope. Tinbox sued anyway.",
    works: {
      original: { title: "Ratchet Rob", kind: "sculpture", caption: "A wind-up toy designed off-scope", year: 2236 },
      accused: { title: "Ratchet Rob (Marsh's run)", kind: "sculpture", caption: "Marsh's own limited edition", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Inventor Marsh", "VA-2-236-902", 2236),
    claim: { text: "Tinbox insists a contract limited to 'packaging copy' still somehow 'means the whole toy inside the box.'" },
    ...doctrine,
  },
  {
    id: "L12-S20",
    caption: "LumenPlay v. Coder Bex",
    era: ERA,
    year: YEAR,
    summary:
      "Bex wrote a small level-editor tool for personal use at home. LumenPlay, which assigned him only to patch a live server, claims the tool.",
    works: {
      original: { title: "TileSmith", kind: "code", caption: "A personal level-editor tool", year: 2236 },
      accused: { title: "TileSmith (open release)", kind: "code", caption: "Bex's own free download", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Coder Bex", "TX-2-236-771", 2236),
    claim: { text: "LumenPlay argues a server-patch assignment 'naturally extends' to every tool its coder ever writes." },
    ...doctrine,
  },
  {
    id: "L12-S21",
    caption: "Fablewind v. Illustrator Sen",
    era: ERA,
    year: YEAR,
    summary:
      "During an unpaid sabbatical, Sen drew a picture-book badger on his own dime. Fablewind, back at his desk, now claims the badger 'belongs to the imprint.'",
    works: {
      original: { title: "Barnaby Badger", kind: "book", caption: "A character drawn on sabbatical", year: 2235 },
      accused: { title: "Barnaby Badger (picture book)", kind: "book", caption: "Sen's own published book", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Illustrator Sen", "VA-2-235-448", 2235),
    claim: { text: "Fablewind says even an unpaid sabbatical is 'company time in spirit,' so the badger is theirs." },
    ...doctrine,
  },
  {
    id: "L12-S22",
    caption: "CraftHive v. Designer Oro",
    era: ERA,
    year: YEAR,
    summary:
      "Oro designed a line of tiny doll hats and handbags at home on weekends. CraftHive, whose assignment to her was inventory tagging, claims the accessories.",
    works: {
      original: { title: "Tiny Trimmings", kind: "sculpture", caption: "Doll accessories made off-hours", year: 2236 },
      accused: { title: "Tiny Trimmings set", kind: "sculpture", caption: "Oro's own accessory line", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Designer Oro", "VA-2-236-663", 2236),
    claim: { text: "CraftHive claims a tagging job 'sweeps in every accessory she stitches,' work hours be damned." },
    ...doctrine,
  },
  {
    id: "L12-S23",
    caption: "Skylark Toys v. Sculptor Dane",
    era: ERA,
    year: YEAR,
    summary:
      "Dane finished her collectible dragon figurine two months before Skylark hired her. Skylark's contract, she discovers, reaches back to 'anything ever conceived.'",
    works: {
      original: { title: "Emberwyrm", kind: "sculpture", caption: "A figurine sculpted before employment", year: 2234 },
      accused: { title: "Emberwyrm (Dane's edition)", kind: "sculpture", caption: "Dane's own collectible", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Sculptor Dane", "VA-2-234-229", 2234),
    claim: { text: "Skylark insists its assignment clause 'reaches backward in time' to grab work made before the job began." },
    ...doctrine,
  },
  {
    id: "L12-S24",
    caption: "GrandLoom v. Weaver Cho",
    era: ERA,
    year: YEAR,
    summary:
      "On her home loom, on personal weekends, Cho designed an original doll-blanket pattern. GrandLoom, who hired her to thread machines, claims the pattern.",
    works: {
      original: { title: "Starfall Weave", kind: "photo", caption: "A textile pattern designed at home", year: 2236 },
      accused: { title: "Starfall Weave goods", kind: "photo", caption: "Cho's own woven line", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Weaver Cho", "VA-2-236-118", 2236),
    claim: { text: "GrandLoom argues 'every thread a weaver ties is company thread,' home loom or not." },
    ...doctrine,
  },
  {
    id: "L12-S25",
    caption: "PlushWorks v. Designer Marlow",
    era: ERA,
    year: YEAR,
    summary:
      "Marlow doodled a snaggle-toothed swamp creature in a personal sketchbook on his commute. PlushWorks, whose assignment was restocking bins, claims the doodle.",
    works: {
      original: { title: "Bogart the Bog Beast", kind: "photo", caption: "A personal sketchbook doodle", year: 2235 },
      accused: { title: "Bog Beast plush", kind: "sculpture", caption: "Marlow's own plush toy", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Designer Marlow", "VA-2-235-770", 2235),
    claim: { text: "PlushWorks says a stockroom contract 'covers whatever he scribbles,' commute or couch." },
    ...doctrine,
  },

  // === ON-DOCTRINE + MIS-CITATION (employer cites the wrong rule) ===================
  {
    id: "L12-S26",
    caption: "Wondersmith Toys v. Designer Halloran",
    era: ERA,
    year: YEAR,
    summary:
      "Halloran designed a jointed marionette at home. Wondersmith cites the Ownership Rule, claiming it 'automatically' holds title to any employee's creation.",
    works: {
      original: { title: "String Sally", kind: "sculpture", caption: "A marionette designed off the clock", year: 2236 },
      accused: { title: "String Sally (Halloran's line)", kind: "sculpture", caption: "Halloran's own puppets", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Designer Halloran", "VA-2-236-514", 2236),
    claim: {
      text: "Wondersmith cites the Ownership Rule for the idea that an employer 'automatically owns' whatever a worker makes — but off-clock, off-scope work is the worker's, not the firm's.",
      citedPrecedentId: "R-OWNERSHIP",
      citedCorrectly: false,
    },
    ...doctrine,
  },
  {
    id: "L12-S27",
    caption: "Regent Toys v. Coder Pryce",
    era: ERA,
    year: YEAR,
    summary:
      "Pryce built a hobby physics demo on his home rig. Regent cites the Copying Rule — 'we own it, they copied it' — skipping the small matter of whether it owns anything.",
    works: {
      original: { title: "Bouncelab", kind: "code", caption: "A personal-time physics demo", year: 2236 },
      accused: { title: "Bouncelab (Pryce's release)", kind: "code", caption: "Pryce's own open project", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Coder Pryce", "TX-2-236-221", 2236),
    claim: {
      text: "Regent cites the Copying Rule to shout 'infringement!' — but the demo was a personal-time project, so Regent never owned the right it says was copied.",
      citedPrecedentId: "R-COPYING",
      citedCorrectly: false,
    },
    ...doctrine,
  },
  {
    id: "L12-S28",
    caption: "Halcyon Toys v. Designer Wex",
    era: ERA,
    year: YEAR,
    summary:
      "Halcyon waves a real, sealed registration certificate — but it lists Halcyon only because of its 'everything you think of' clause. Wex drew the doll at home, off-scope.",
    works: {
      original: { title: "Meadow May", kind: "sculpture", caption: "A doll designed on personal time", year: 2236 },
      accused: { title: "Meadow May (Wex's line)", kind: "sculpture", caption: "Wex's own boutique doll", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Halcyon Toys", "VA-2-236-808", 2236),
    claim: {
      text: "Halcyon cites the Seal Rule, insisting a facially valid certificate proves ownership — but a real seal cannot cure an overbroad claim to off-scope, own-time work.",
      citedPrecedentId: "R-REGISTRATION",
      citedCorrectly: false,
    },
    ...doctrine,
  },

  // === COUNTER-EXAMPLES — design made squarely within the job → owned → INFRINGES ===
  {
    id: "L12-S29",
    caption: "ToyTitan v. Raider Toys",
    era: ERA,
    year: YEAR,
    summary:
      "A staff designer drew the Comet Doll at her ToyTitan desk, on the clock, as her assigned project. A rival poached the finished sculpt and rushed it to shelves.",
    works: {
      original: { title: "The Comet Doll", kind: "sculpture", caption: "Designed on assignment, on company time", year: 2235 },
      accused: { title: "Comet Doll (Raider copy)", kind: "sculpture", caption: "A rival's rushed knockoff", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("ToyTitan", "VA-2-235-141", 2235),
    claim: { text: "The doll was ToyTitan's assigned, on-the-clock project — squarely a work for hire — and Raider copied it wholesale." },
    ...meritsInfringes,
  },
  {
    id: "L12-S30",
    caption: "MegaMold Toys v. PoacherWorks",
    era: ERA,
    year: YEAR,
    summary:
      "MegaMold's staff sculptor built the Titan Trooper figure as his day job, in the studio, to a company brief. PoacherWorks casts identical copies.",
    works: {
      original: { title: "Titan Trooper", kind: "sculpture", caption: "Sculpted on assignment for MegaMold", year: 2235 },
      accused: { title: "Titan Trooper (poached)", kind: "sculpture", caption: "PoacherWorks' identical cast", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("MegaMold Toys", "VA-2-235-660", 2235),
    claim: { text: "The figure was made squarely within the job to a MegaMold brief — validly owned — and PoacherWorks copied it." },
    ...meritsInfringes,
  },
  {
    id: "L12-S31",
    caption: "GigaGames v. CloneCo",
    era: ERA,
    year: YEAR,
    summary:
      "GigaGames' team built Rift Runner on company hardware as their assigned project. CloneCo shipped a byte-for-byte reskin two weeks after launch.",
    works: {
      original: { title: "Rift Runner", kind: "code", caption: "Built on assignment by the GigaGames team", year: 2236 },
      accused: { title: "Rift Runner (CloneCo reskin)", kind: "code", caption: "A near-identical clone", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("GigaGames", "TX-2-236-330", 2236),
    claim: { text: "The game was the team's assigned, on-the-clock work — clearly the studio's — and CloneCo copied the code." },
    ...meritsInfringes,
  },
  {
    id: "L12-S32",
    caption: "Nimbus Studios v. BootlegToon",
    era: ERA,
    year: YEAR,
    summary:
      "Nimbus' staff animator created Captain Comet during work hours to a studio brief. BootlegToon lifts the character for its own unlicensed series.",
    works: {
      original: { title: "Captain Comet", kind: "film", caption: "Created on assignment, on company time", year: 2235 },
      accused: { title: "Captain Comet (bootleg)", kind: "film", caption: "An unlicensed knockoff series", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Nimbus Studios", "PA-2-235-770", 2235),
    claim: { text: "The character was made within the job to a Nimbus brief — a work for hire — and BootlegToon copied it." },
    ...meritsInfringes,
  },
  {
    id: "L12-S33",
    caption: "BrightBox Software v. CodeCrib",
    era: ERA,
    year: YEAR,
    summary:
      "BrightBox assigned an engineer to build the LedgerLite module; he did, at his desk, on the clock. CodeCrib rehosts the whole thing as its own.",
    works: {
      original: { title: "LedgerLite", kind: "code", caption: "An assigned on-the-job deliverable", year: 2236 },
      accused: { title: "LedgerLite (CodeCrib fork)", kind: "code", caption: "A wholesale rehost", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("BrightBox Software", "TX-2-236-441", 2236),
    claim: { text: "The module was the assigned, on-the-clock deliverable — plainly BrightBox's — and CodeCrib copied it." },
    ...meritsInfringes,
  },
  {
    id: "L12-S34",
    caption: "Carousel Toys v. Copycat Cove",
    era: ERA,
    year: YEAR,
    summary:
      "Carousel's designer created the Sunbeam Doll on assignment, on company time. Copycat Cove sells an identical doll under a new name.",
    works: {
      original: { title: "Sunbeam Doll", kind: "sculpture", caption: "Designed on assignment for Carousel", year: 2235 },
      accused: { title: "Sunbeam Doll (Cove copy)", kind: "sculpture", caption: "An identical rebrand", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Carousel Toys", "VA-2-235-552", 2235),
    claim: { text: "The doll was made squarely within the job — Carousel owns it — and Copycat Cove reproduced it outright." },
    ...meritsInfringes,
  },
  {
    id: "L12-S35",
    caption: "StarStitch v. Seam Snatchers",
    era: ERA,
    year: YEAR,
    summary:
      "StarStitch's designer created the Aurora wardrobe line on assignment during work hours. Seam Snatchers copies every piece for a cut-price set.",
    works: {
      original: { title: "Aurora Line", kind: "photo", caption: "A doll wardrobe made on assignment", year: 2236 },
      accused: { title: "Aurora Line (snatched)", kind: "sculpture", caption: "A cut-price copy set", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("StarStitch", "VA-2-236-118", 2236),
    claim: { text: "The wardrobe was assigned, on-the-clock work — StarStitch's own — and Seam Snatchers copied it piece for piece." },
    ...meritsInfringes,
  },
  {
    id: "L12-S36",
    caption: "FunFleet Toys v. Ex-designer Vail",
    era: ERA,
    year: YEAR,
    summary:
      "Vail drew the Blaze Buggy at her FunFleet desk, on the clock, as her assigned project — then walked out with it. She now cries 'my own time!'",
    works: {
      original: { title: "Blaze Buggy", kind: "sculpture", caption: "Designed at her desk, on assignment", year: 2236 },
      accused: { title: "Blaze Buggy (Vail's line)", kind: "sculpture", caption: "The design she took on the way out", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("FunFleet Toys", "VA-2-236-909", 2236),
    claim: {
      text: "Vail cites the Idea-Ownership Rule and its 'own time' shield — but the record shows she drew the buggy at her desk, on the clock, on the assigned project, so it is FunFleet's.",
      citedPrecedentId: "mattel-mga",
      citedCorrectly: false,
    },
    ...meritsInfringes,
  },
  {
    id: "L12-S37",
    caption: "PixelForge v. Engineer Pell",
    era: ERA,
    year: YEAR,
    summary:
      "Pell built the Forge shader toolkit as his core assigned task, on company machines, during work hours. On his way to a rival he calls it a 'personal project.'",
    works: {
      original: { title: "Forge Toolkit", kind: "code", caption: "His core assigned deliverable", year: 2236 },
      accused: { title: "Forge Toolkit (Pell's fork)", kind: "code", caption: "The toolkit he took to a rival", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("PixelForge", "TX-2-236-337", 2236),
    claim: {
      text: "Pell cites the Idea-Ownership Rule to call it a personal project — but the toolkit was his core assigned task on company machines, squarely within scope, so it is PixelForge's.",
      citedPrecedentId: "mattel-mga",
      citedCorrectly: false,
    },
    ...meritsInfringes,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates =========================
  // Broken chain of title (ownershipValid:false) — weighted, per the Ownership theme.
  {
    id: "L12-S38",
    caption: "Regent Toys v. Loomis",
    era: ERA,
    year: YEAR,
    summary:
      "Regent sues over the Willow Doll design — but its own paperwork shows Regent signed that design over to another firm two years ago. It no longer owns a thing.",
    works: {
      original: { title: "Willow Doll", kind: "sculpture", caption: "A design Regent already sold off", year: 2234 },
      accused: { title: "Willow Doll (Loomis line)", kind: "sculpture", caption: "Loomis' licensed version", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("Meridian Toys (assignee)", "VA-2-234-100", 2234),
    claim: { text: "Regent sues on the Willow Doll — yet its own records show it assigned that design to another company two years back. Broken chain of title." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L12-S39",
    caption: "Cobalt Interactive v. Drift",
    era: ERA,
    year: YEAR,
    summary:
      "Cobalt bought the studio that made Ghostline — but the assignment of the game was never recorded to Cobalt. The paperwork stops two owners short.",
    works: {
      original: { title: "Ghostline", kind: "code", caption: "A game with an unrecorded assignment", year: 2235 },
      accused: { title: "Ghostline (Drift port)", kind: "code", caption: "Drift's competing port", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("Perigee Studios (prior owner)", "TX-2-235-220", 2235),
    claim: { text: "Cobalt says it bought the studio, but the assignment of Ghostline was never recorded to it. The chain of title is broken." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L12-S40",
    caption: "HappyHatch v. Fable",
    era: ERA,
    year: YEAR,
    summary:
      "Two firms claim the same designer's plush output. HappyHatch's transfer was never filed; the certificate names a different company entirely.",
    works: {
      original: { title: "Waddle Pals", kind: "sculpture", caption: "Plush line with a disputed owner", year: 2235 },
      accused: { title: "Waddle Pals (Fable set)", kind: "sculpture", caption: "Fable's rival plush set", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("Downy Co. (record owner)", "VA-2-235-440", 2235),
    claim: { text: "HappyHatch's transfer was never filed, and the certificate names a different company. It cannot show it owns the plush line." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L12-S41",
    caption: "Skylark Toys v. Marrow",
    era: ERA,
    year: YEAR,
    summary:
      "A departing co-founder took the Kite Doll design with her under a signed release. Skylark sues on a right it gave away in writing.",
    works: {
      original: { title: "Kite Doll", kind: "sculpture", caption: "A design released to a co-founder", year: 2234 },
      accused: { title: "Kite Doll (Marrow line)", kind: "sculpture", caption: "Marrow's own release", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("K. Marrow (assignee)", "VA-2-234-771", 2234),
    claim: { text: "Skylark signed the Kite Doll over to a departing co-founder in a written release. It no longer owns the right it sues on." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Wrong body of law (trademark / patent).
  {
    id: "L12-S42",
    caption: "ToyTitan v. Rival Brandz",
    era: ERA,
    year: YEAR,
    summary:
      "ToyTitan is furious a rival's doll brand has a confusingly similar name and smiling-star logo 'stealing our shoppers.' That is a brand-confusion gripe, not copying.",
    works: {
      original: { title: "GLIMMER GIRLS", kind: "logo", caption: "Brand name + star mascot", year: 2230 },
      accused: { title: "GLIMMR GALS", kind: "logo", caption: "A rival brand name + mascot", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("ToyTitan", "—", 2230),
    claim: { text: "ToyTitan says the rival's name and star logo 'confuse our shoppers and steal our brand.' That is a trademark complaint, not copyright." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L12-S43",
    caption: "MegaMold v. Gearworks",
    era: ERA,
    year: YEAR,
    summary:
      "MegaMold's real complaint is that a rival copied the spring-loaded launching mechanism inside its toy. A functional invention is patent territory, not copyright.",
    works: {
      original: { title: "Spring-Launch Core", kind: "form", caption: "A toy's launching mechanism", year: 2231 },
      accused: { title: "Gearworks Launcher", kind: "form", caption: "A rival's like mechanism", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("MegaMold", "—", 2231),
    claim: { text: "MegaMold says the rival copied its spring-loaded launch mechanism. A functional invention is a patent matter — wrong body of law." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L12-S44",
    caption: "PlushWorks v. LookAlike Labs",
    era: ERA,
    year: YEAR,
    summary:
      "PlushWorks complains that a rival copied its store layout, tag shape, and overall brand look so customers 'mistake them for us.' That is trade dress — a trademark claim.",
    works: {
      original: { title: "PlushWorks trade dress", kind: "logo", caption: "Store look + tag styling", year: 2230 },
      accused: { title: "LookAlike storefront", kind: "logo", caption: "A confusingly similar look", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("PlushWorks", "—", 2230),
    claim: { text: "PlushWorks says shoppers 'mistake them for us' because of a similar look and tag. That is trade dress — trademark, not copyright." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Uncopyrightable idea / method / blank form.
  {
    id: "L12-S45",
    caption: "GigaGames v. RuleReader",
    era: ERA,
    year: YEAR,
    summary:
      "GigaGames claims another studio 'stole its game' — but what it points to is only the rules: draw three, discard one, race to ten. A method of play is an idea, not expression.",
    works: {
      original: { title: "Ten-Race Rules", kind: "book", caption: "The bare rules of a card game", year: 2233 },
      accused: { title: "RuleReader Deck", kind: "book", caption: "A game using the same rules", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    copyrightable: false,
    registration: reg("GigaGames", "TX-2-233-118", 2233),
    claim: { text: "GigaGames points to its rules — draw three, discard one, race to ten. A method of play is an unprotectable idea, not expression." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L12-S46",
    caption: "BuildBlox v. FormFolks",
    era: ERA,
    year: YEAR,
    summary:
      "BuildBlox sues over its blank parts-order form — ruled boxes for quantity and color, nothing more. A blank form conveys no protectable expression.",
    works: {
      original: { title: "Parts-Order Form", kind: "form", caption: "A blank ruled order sheet", year: 2232 },
      accused: { title: "FormFolks Order Pad", kind: "form", caption: "A like blank ruled form", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    copyrightable: false,
    registration: reg("BuildBlox", "TX-2-232-441", 2232),
    claim: { text: "BuildBlox sues over a blank parts-order form — ruled boxes for quantity and color. A blank form is not protectable expression." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Forged / invalid registration.
  {
    id: "L12-S47",
    caption: "DreamDoll Co. v. Reuploader",
    era: ERA,
    year: YEAR,
    summary:
      "DreamDoll waves a certificate for the Velour Doll — but the seal is wrong and the number's format never existed at the Bureau. The proof of ownership is forged.",
    works: {
      original: { title: "Velour Doll", kind: "sculpture", caption: "Allegedly registered 2235", year: 2235 },
      accused: { title: "Velour Doll (re-upload)", kind: "sculpture", caption: "A re-upload, 2237", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("DreamDoll Co.", "VA-9-XX-000-000", 2235, false),
    claim: { text: "DreamDoll's certificate has a forged seal and an impossible number format. Its proof of ownership is invalid on its face." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L12-S48",
    caption: "Nimbus Studios v. GrabBag",
    era: ERA,
    year: YEAR,
    summary:
      "Nimbus produces a registration dated a year the Bureau was shuttered for its move — a certificate that could never have issued. Forged on its face.",
    works: {
      original: { title: "Comet Cadets", kind: "film", caption: "Certificate dated an impossible year", year: 2233 },
      accused: { title: "Comet Cadets (rip)", kind: "film", caption: "An unlicensed rip", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Nimbus Studios", "PA-0-000-000", 2233, false),
    claim: { text: "Nimbus' certificate is dated a year the Bureau was closed and bears a null number. It could never have issued — forged." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Expired term (public domain).
  {
    id: "L12-S49",
    caption: "Heritage Toys v. Revival Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Heritage sues over a carved wooden doll design first published centuries ago. Under 'Life + 500 years' its term lapsed long since — the design is public domain, free to all.",
    works: {
      original: { title: "The Olde Poppet", kind: "sculpture", caption: "A design published in 1699", year: 1699 },
      accused: { title: "Olde Poppet (revival)", kind: "sculpture", caption: "A faithful modern reissue", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    registration: reg("Heritage Toys", "—", 1699),
    claim: { text: "Heritage sues over a doll first published in 1699. Under 'Life + 500 years' the term expired ages ago — the design is public domain." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Accused predates the "original" (independent creation).
  {
    id: "L12-S50",
    caption: "Wondersmith Toys v. Prior Play",
    era: ERA,
    year: YEAR,
    summary:
      "Wondersmith says Prior Play copied its employee's robot toy — but Prior Play's toy shipped three years before that employee ever sketched a thing. No copying is possible.",
    works: {
      original: { title: "Cog Captain", kind: "sculpture", caption: "The employee's design, made 2236", year: 2236 },
      accused: { title: "Prior Play Mecha", kind: "sculpture", caption: "On shelves since 2233", year: 2233 },
    },
    factors: F.infringing,
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Wondersmith Toys", "VA-2-236-660", 2236),
    claim: { text: "The accused robot toy shipped in 2233, three years before Wondersmith's designer drew hers. The older work cannot have copied the newer — independent creation." },
    controllingPrecedentId: "R-INDEPENDENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
];

const boss: Case = {
  id: "L12-BOSS",
  caption: "Mattel v. MGA Entertainment",
  era: ERA,
  year: YEAR,
  summary:
    "A doll giant sues an upstart over a blockbuster line of edgy fashion dolls. Its designer sketched the first concepts while on the giant's payroll — and the giant's invention contract, it says, 'assigns every idea he ever had.' The upstart says he drew them on his own time.",
  works: {
    original: { title: "The Bratz Sketches", kind: "photo", caption: "Preliminary doll concepts by a designer", year: 2234 },
    accused: { title: "The Bratz Line", kind: "sculpture", caption: "A rival's multi-billion-dollar dolls", year: 2237 },
  },
  factors: F.infringing,
  ...clean,
  registration: reg("Mattel, Inc.", "VA-2-234-001", 2234),
  claim: {
    text: "Mattel insists its invention-assignment agreement swept up 'every idea, every doodle' its designer made — but the agreement covered 'inventions,' and doll sketches drawn on his own time are neither plainly inventions nor plainly within the job.",
  },
  controllingPrecedentId: "mattel-mga",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "mattel-mga", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
  isBoss: true,
  epilogue: {
    realCase: "Mattel Inc. v. MGA Entertainment (2010)",
    text: "Carter Bryant sketched the first Bratz dolls while working at Mattel, then took them to MGA, where they became a multi-billion-dollar franchise. Mattel argued its invention-assignment agreement made the sketches its own. The Ninth Circuit disagreed: the agreement's coverage of 'inventions' was ambiguous, the sketches were not clearly within the scope of his employment, and an employer does not own every idea a worker ever has. After a decade of trials, MGA kept Bratz — and won some $310 million. 'America thrives on competition; Barbie, the all-American girl, will too.'",
  },
};

const master: MasterModule = {
  chronoIndex: 6,
  precedent: {
    id: "mattel-mga",
    title: "The Idea-Ownership Rule",
    era: ERA,
    baseline: false,
    plainText:
      "An employer does not automatically own everything an employee dreams up. A design made on the worker's own time, outside the scope of the job, belongs to the worker — a 'we own every idea you have' assignment reaches too far. DISMISS.",
    authenticText:
      "An invention-assignment agreement reaches only the work it clearly covers, created within the scope of employment. Ideas and artistic works an employee conceives on personal time, outside assigned duties, are not the employer's; an overbroad 'everything you conceive' clause does not capture them, and an infringement claim built on that overreach fails.",
    realCase: "Mattel Inc. v. MGA Entertainment (2010)",
    year: 2010,
    realQuote: "America thrives on competition; Barbie, the all-American girl, will too. — Kozinski, C.J.",
    narrows: ["R-OWNERSHIP"],
  },
  level: {
    id: "L12",
    title: "The Idea-Ownership Rule",
    era: ERA,
    workingPrecedentId: "mattel-mga",
    canonizes: "mattel-mga",
    synopses,
    boss,
  },
};

export default master;
