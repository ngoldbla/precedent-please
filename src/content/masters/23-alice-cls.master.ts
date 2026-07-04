/**
 * Master 17 — The Abstract-Idea Rule (boss: Alice Corp. v. CLS Bank Int'l, 2014).
 *
 * Regime: PATENT. Doctrine taught: you cannot patent an abstract idea just by adding
 * "on a computer." If a claim recites a well-known concept run on a generic machine,
 * with no real inventive step, the patent is ineligible under §101 — INVALID, DISMISS.
 * In this division the working rule `alice-cls` DOUBLES as the §101-eligibility page:
 * the registry sets gateRuleId.protectability = "alice-cls", so there is no separate
 * eligibility baseline (exactly like copyright's baker-selden).
 *
 * Skeleton (per docs/CASE_FACTORY.md §5, checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline INFRINGES, flip `alice-cls` → DISMISS (abstract idea on a computer).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (a concrete, inventive device, copied element-for-element).
 *  - DEFENSE           → baseline FAIR_USE, no flip (outside the claims / exhausted by first sale).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded only in case-studies/json/03-alice-corp-v-cls-bank-international.json.
 */

import type { Case, FactorChip, MasterModule } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "2010s" as const;
const YEAR = 2241;

// --- Evidence chips (the patent desk's vocabulary; override `value` per case) --------

/** Build the six-chip patent panel for a case. */
const chips = (
  claimRead: boolean,
  eligible: boolean,
  inventive: boolean,
  genericComputer: boolean,
  novel: boolean,
  exhausted: boolean,
): FactorChip[] => [
  mkChip("pat.claim-read", "Copies every part of the claim?", "Reads on all claim elements", "favors-liability", claimRead),
  mkChip("pat.eligible", "More than an abstract idea?", "Patent-eligible subject matter (§101)", "favors-liability", eligible),
  mkChip("pat.inventive", "A real inventive step?", "Inventive concept beyond the idea", "favors-liability", inventive),
  mkChip("pat.generic-computer", "Just 'do it on a computer'?", "Generic computer implementation", "favors-defense", genericComputer),
  mkChip("pat.novel", "New over the prior art?", "Novel over prior art (§102)", "favors-liability", novel),
  mkChip("pat.exhausted", "Bought from the patent owner?", "First sale / exhaustion", "favors-defense", exhausted),
];

/** Valid claim, read element-for-element, no defense — the plain infringement panel. */
const infringing = (): FactorChip[] => chips(true, true, true, false, true, false);
/** A well-known concept on a generic computer — the abstract-idea panel. */
const abstract = (): FactorChip[] => chips(true, false, false, true, true, false);
/** Valid patent, but the accused is outside the claims or exhausted by first sale. */
const nonInfringing = (): FactorChip[] => chips(false, true, true, false, true, true);

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) --------

/** Abstract idea on a generic computer: baseline INFRINGES, flips to DISMISS once the Abstract-Idea Rule is in force. */
const onDoctrine = {
  ...clean,
  ...AS("patent"),
  controllingPrecedentId: "alice-cls",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "alice-cls", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
  decisiveFactorKeys: ["pat.eligible", "pat.generic-computer"],
} satisfies Partial<Case>;

/** A concrete, inventive device, copied element-for-element → a valid claim, read on → INFRINGES. */
const counter = {
  ...clean,
  ...AS("patent"),
  controllingPrecedentId: "PAT-CLAIMS",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
  decisiveFactorKeys: ["pat.claim-read", "pat.inventive"],
} satisfies Partial<Case>;

/** Valid patent, but the accused falls outside the claims or was bought from the patentee → a defense controls. */
const defense = {
  ...clean,
  ...AS("patent"),
  controllingPrecedentId: "PAT-CLAIMS",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
  decisiveFactorKeys: ["pat.claim-read", "pat.exhausted"],
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — same field (intermediated settlement), opposite stamp ==========
  {
    id: "L23-S1",
    caption: "SettleLoop v. ClearWire Bank",
    era: ERA,
    year: YEAR,
    summary:
      "SettleLoop patented 'holding funds with a neutral middleman until both sides perform' — escrow, the oldest trick in commerce — and bolted the words 'via a computer' to the end.",
    works: {
      original: { title: "The '118 Escrow Patent", kind: "code", caption: "Intermediated settlement, run on a PC", year: 2238 },
      accused: { title: "ClearWire settlement rail", kind: "form", caption: "The bank's own clearing system", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("SettleLoop Pty. Ltd.", "US 12,241,118", 2238),
    claim: { text: "SettleLoop insists that 'nobody ever computerized escrow before us,' so running a centuries-old settlement idea on an ordinary server is 'a brand-new invention.'" },
    ...onDoctrine,
  },
  {
    id: "L23-S2",
    caption: "Cryptobridge v. Skim Systems",
    era: ERA,
    year: YEAR,
    summary:
      "Cryptobridge built an actual settlement machine: a purpose-etched cryptographic co-processor that nets thousands of trades in a single hardware pass. Skim shipped a chip that copies the design gate-for-gate.",
    works: {
      original: { title: "The Netting Co-Processor", kind: "form", caption: "A purpose-built settlement chip", year: 2238 },
      accused: { title: "Skim NetCore", kind: "form", caption: "A gate-for-gate hardware copy", year: 2241 },
    },
    factorChips: infringing(),
    registration: reg("Cryptobridge Inc.", "US 12,241,204", 2238),
    claim: { text: "Cryptobridge's claim recites a concrete circuit with a real technical improvement — and Skim's chip reads on every element of it." },
    ...counter,
  },

  // === ON-DOCTRINE — abstract ideas on a generic computer ============================
  {
    id: "L23-S3",
    caption: "PayLoop v. QuickCart",
    era: ERA,
    year: YEAR,
    summary:
      "PayLoop's patent claims 'buying an item with a single click.' Store the address, skip the confirm screen — a shopkeeper's shortcut, now 'implemented on a computer.'",
    works: {
      original: { title: "The '221 One-Tap Patent", kind: "code", caption: "One-click ordering on a website", year: 2238 },
      accused: { title: "QuickCart checkout", kind: "code", caption: "A rival's fast-checkout button", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("PayLoop LLC", "US 12,241,221", 2238),
    claim: { text: "PayLoop argues that 'letting a customer skip a step' becomes 'a patentable machine the instant it touches a browser.'" },
    ...onDoctrine,
  },
  {
    id: "L23-S4",
    caption: "HedgeMind v. Grainway Co-op",
    era: ERA,
    year: YEAR,
    summary:
      "HedgeMind patented 'reducing risk by taking an offsetting position' — hedging, taught in every finance class — and recites a generic processor to do the arithmetic.",
    works: {
      original: { title: "The '309 Hedging Patent", kind: "code", caption: "Risk-hedging by offset, on a computer", year: 2238 },
      accused: { title: "Grainway price shield", kind: "code", caption: "A grain co-op's hedging tool", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("HedgeMind Analytics", "US 12,241,309", 2238),
    claim: { text: "HedgeMind says the 'age-old idea of hedging' is 'transformed into an invention' the moment a CPU multiplies the numbers." },
    ...onDoctrine,
  },
  {
    id: "L23-S5",
    caption: "Loyalind v. BrewPoints",
    era: ERA,
    year: YEAR,
    summary:
      "A punch-card loyalty scheme — buy ten, get one free — re-titled as 'a computerized method of incentivizing repeat purchase.' The idea is as old as the corner cafe.",
    works: {
      original: { title: "The '412 Rewards Patent", kind: "code", caption: "Loyalty points tallied by software", year: 2238 },
      accused: { title: "BrewPoints app", kind: "code", caption: "A coffee chain's stamp-card app", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("Loyalind Corp.", "US 12,241,412", 2238),
    claim: { text: "Loyalind maintains that a paper punch-card 'ascends to patentable subject matter' once the punches are counted on a phone." },
    ...onDoctrine,
  },
  {
    id: "L23-S6",
    caption: "MatchMint v. SwapShelf",
    era: ERA,
    year: YEAR,
    summary:
      "MatchMint claims 'pairing a willing buyer with a willing seller.' A marketplace — the function of every bazaar since antiquity — recited to run 'over a network.'",
    works: {
      original: { title: "The '515 Matching Patent", kind: "code", caption: "Buyer/seller matching on a server", year: 2238 },
      accused: { title: "SwapShelf listings", kind: "code", caption: "A classifieds site's match engine", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("MatchMint Inc.", "US 12,241,515", 2238),
    claim: { text: "MatchMint says 'connecting buyers and sellers' is 'a novel invention' whenever the connection is made 'electronically.'" },
    ...onDoctrine,
  },
  {
    id: "L23-S7",
    caption: "TallyTrack v. StockRoom Co.",
    era: ERA,
    year: YEAR,
    summary:
      "TallyTrack patented 'knowing how much stock you have left' — inventory counting — and adds only that a database holds the tally. A ledger clerk's job, on a hard drive.",
    works: {
      original: { title: "The '618 Inventory Patent", kind: "code", caption: "Stock counting via a database", year: 2238 },
      accused: { title: "StockRoom manager", kind: "code", caption: "A warehouse's counting tool", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("TallyTrack Systems", "US 12,241,618", 2238),
    claim: { text: "TallyTrack argues that 'the moment a clerk's ledger becomes a spreadsheet, the counting itself is patentable.'" },
    ...onDoctrine,
  },
  {
    id: "L23-S8",
    caption: "SlotSage v. BookIt",
    era: ERA,
    year: YEAR,
    summary:
      "A patent on 'scheduling appointments to avoid conflicts' — what any receptionist does with a diary — recited as 'a computer-implemented calendar method.'",
    works: {
      original: { title: "The '727 Scheduling Patent", kind: "code", caption: "Conflict-free scheduling, on a PC", year: 2238 },
      accused: { title: "BookIt planner", kind: "code", caption: "A clinic's appointment app", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("SlotSage LLC", "US 12,241,727", 2238),
    claim: { text: "SlotSage insists that 'checking two appointments don't overlap' is 'an inventive concept' when a calendar app does the checking." },
    ...onDoctrine,
  },
  {
    id: "L23-S9",
    caption: "TaxPilot v. FileFast",
    era: ERA,
    year: YEAR,
    summary:
      "TaxPilot claims 'gathering figures and applying the tax rules to them.' Doing your taxes — a rote human procedure — with the added flourish 'on a computer.'",
    works: {
      original: { title: "The '830 Tax Patent", kind: "code", caption: "Applying tax rules by software", year: 2238 },
      accused: { title: "FileFast returns", kind: "code", caption: "A rival's tax-prep wizard", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("TaxPilot Inc.", "US 12,241,830", 2238),
    claim: { text: "TaxPilot says 'the rules of arithmetic and the tax code, run by a program,' add up to 'a patentable invention.'" },
    ...onDoctrine,
  },
  {
    id: "L23-S10",
    caption: "BidBloom v. GavelNet",
    era: ERA,
    year: YEAR,
    summary:
      "BidBloom patented 'selling to the highest bidder.' An auction — Roman, at least — reframed as 'an electronic method of competitive price discovery.'",
    works: {
      original: { title: "The '141 Auction Patent", kind: "code", caption: "Highest-bidder selling, on a server", year: 2238 },
      accused: { title: "GavelNet auctions", kind: "code", caption: "An auction site's bid engine", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("BidBloom Corp.", "US 12,241,142", 2238),
    claim: { text: "BidBloom argues that 'the ancient auction becomes our invention' as soon as the bids arrive 'via the internet.'" },
    ...onDoctrine,
  },
  {
    id: "L23-S11",
    caption: "PollPost v. TownVote",
    era: ERA,
    year: YEAR,
    summary:
      "A patent on 'counting votes and reporting the winner' — a poll-worker's tally — claimed as 'a computerized tabulation apparatus.' Nothing but generic counting.",
    works: {
      original: { title: "The '243 Voting Patent", kind: "code", caption: "Vote-tallying software", year: 2238 },
      accused: { title: "TownVote tally", kind: "code", caption: "A civic app's vote counter", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("PollPost LLC", "US 12,241,243", 2238),
    claim: { text: "PollPost says that 'tallying ballots' is 'a new machine' whenever the tallying happens 'inside a server.'" },
    ...onDoctrine,
  },
  {
    id: "L23-S12",
    caption: "PlateMate v. FreshPlan",
    era: ERA,
    year: YEAR,
    summary:
      "PlateMate patented 'planning meals for the week from what's in the pantry.' A homemaker's Sunday chore, now 'a computer-implemented meal-optimization method.'",
    works: {
      original: { title: "The '344 Meal Patent", kind: "code", caption: "Meal planning by algorithm", year: 2238 },
      accused: { title: "FreshPlan menus", kind: "code", caption: "A grocery app's weekly planner", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("PlateMate Inc.", "US 12,241,344", 2238),
    claim: { text: "PlateMate insists that 'deciding what to cook this week' is 'an inventive concept' once an app suggests the menu." },
    ...onDoctrine,
  },
  {
    id: "L23-S13",
    caption: "AdSort v. Feedly Media",
    era: ERA,
    year: YEAR,
    summary:
      "AdSort claims 'showing people ads they might like.' Targeted advertising — a billboard placed on the right road — recited as 'a computerized ad-selection engine.'",
    works: {
      original: { title: "The '445 Ad Patent", kind: "code", caption: "Ad targeting by software", year: 2238 },
      accused: { title: "Feedly ad slots", kind: "code", caption: "A publisher's ad picker", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("AdSort Corp.", "US 12,241,445", 2238),
    claim: { text: "AdSort argues that 'matching an ad to an audience' becomes 'a patentable machine' the instant it runs on a generic server." },
    ...onDoctrine,
  },
  {
    id: "L23-S14",
    caption: "GuardText v. NetNanny Co.",
    era: ERA,
    year: YEAR,
    summary:
      "A patent on 'blocking words you don't want to see.' Content filtering — a librarian's red pen — claimed as 'a computer-implemented objectionable-content screen.'",
    works: {
      original: { title: "The '546 Filter Patent", kind: "code", caption: "Keyword filtering, on a PC", year: 2238 },
      accused: { title: "NetNanny screen", kind: "code", caption: "A parental-control filter", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("GuardText LLC", "US 12,241,546", 2238),
    claim: { text: "GuardText says 'crossing out bad words' is 'a novel apparatus' once the crossing-out is done by software." },
    ...onDoctrine,
  },
  {
    id: "L23-S15",
    caption: "RemindRun v. NudgeApp",
    era: ERA,
    year: YEAR,
    summary:
      "RemindRun patented 'sending someone a reminder before a deadline.' A string-around-the-finger, recited as 'a computerized notification method.' Utterly generic.",
    works: {
      original: { title: "The '647 Reminder Patent", kind: "code", caption: "Deadline reminders by software", year: 2238 },
      accused: { title: "NudgeApp alerts", kind: "code", caption: "A to-do app's reminder feature", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("RemindRun Inc.", "US 12,241,647", 2238),
    claim: { text: "RemindRun argues that 'a nudge before a deadline' is 'an inventive step' whenever a phone sends the nudge." },
    ...onDoctrine,
  },
  {
    id: "L23-S16",
    caption: "SheetSmart v. CalcGrid",
    era: ERA,
    year: YEAR,
    summary:
      "SheetSmart claims 'updating a total when a number changes.' A bookkeeper's running sum, re-cast as 'a computer-implemented spreadsheet recalculation method.'",
    works: {
      original: { title: "The '748 Spreadsheet Patent", kind: "code", caption: "Auto-recalculating totals", year: 2238 },
      accused: { title: "CalcGrid tables", kind: "code", caption: "A rival's spreadsheet engine", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("SheetSmart Corp.", "US 12,241,748", 2238),
    claim: { text: "SheetSmart insists that 'adding a column back up when a figure changes' is 'patentable' because a program does the adding." },
    ...onDoctrine,
  },
  {
    id: "L23-S17",
    caption: "SortServe v. MailMuster",
    era: ERA,
    year: YEAR,
    summary:
      "A patent on 'putting a mailing list in alphabetical order.' Sorting — a clerk with index cards — claimed as 'a computerized list-ordering apparatus.'",
    works: {
      original: { title: "The '849 Sorting Patent", kind: "code", caption: "Alphabetical sorting, on a PC", year: 2238 },
      accused: { title: "MailMuster lists", kind: "code", caption: "A mailer's list sorter", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("SortServe LLC", "US 12,241,849", 2238),
    claim: { text: "SortServe says 'alphabetizing names' becomes 'a new invention' the moment a computer, rather than a clerk, does the alphabetizing." },
    ...onDoctrine,
  },
  {
    id: "L23-S18",
    caption: "QueuePro v. LineLess",
    era: ERA,
    year: YEAR,
    summary:
      "QueuePro patented 'serving customers in the order they arrived.' First-come-first-served — the rule of every deli counter — recited as 'a computer-implemented queue.'",
    works: {
      original: { title: "The '950 Queue Patent", kind: "code", caption: "First-in-first-out service, in software", year: 2238 },
      accused: { title: "LineLess ticketing", kind: "code", caption: "A pharmacy's virtual line", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("QueuePro Inc.", "US 12,241,950", 2238),
    claim: { text: "QueuePro argues that 'take a number and wait your turn' is 'an inventive concept' once a program hands out the numbers." },
    ...onDoctrine,
  },
  {
    id: "L23-S19",
    caption: "SplitSum v. TabShare",
    era: ERA,
    year: YEAR,
    summary:
      "SplitSum claims 'dividing a bill among friends.' The dinner-table math everyone does badly, patented as 'a computer-implemented expense-apportionment method.'",
    works: {
      original: { title: "The '151 Bill-Split Patent", kind: "code", caption: "Splitting a check, by software", year: 2238 },
      accused: { title: "TabShare split", kind: "code", caption: "A payments app's bill splitter", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("SplitSum Corp.", "US 12,241,151", 2238),
    claim: { text: "SplitSum insists that 'dividing the dinner bill' is 'a patentable machine' because the division happens in an app." },
    ...onDoctrine,
  },
  {
    id: "L23-S20",
    caption: "RouteRight v. PathPilot",
    era: ERA,
    year: YEAR,
    summary:
      "A patent on 'picking the shortest way from A to B.' A map-reader's judgment, dressed up as 'a computer-implemented route-selection method' — no more than generic pathfinding.",
    works: {
      original: { title: "The '252 Routing Patent", kind: "code", caption: "Shortest-path selection, on a server", year: 2238 },
      accused: { title: "PathPilot directions", kind: "code", caption: "A delivery app's router", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("RouteRight LLC", "US 12,241,252", 2238),
    claim: { text: "RouteRight says that 'choosing the shortest route' is 'our invention' whenever the choosing is done 'by computer.'" },
    ...onDoctrine,
  },

  // === COUNTER-EXAMPLES — concrete, inventive devices, copied element-for-element =====
  {
    id: "L23-S21",
    caption: "Thermex Labs v. Cloneworks",
    era: ERA,
    year: YEAR,
    summary:
      "Thermex claims a specific rubber-curing press: a mold that reads its own temperature and reopens on a computed cure — a real improvement to how the machine physically works. Cloneworks copied the press whole.",
    works: {
      original: { title: "The Self-Curing Press", kind: "form", caption: "A temperature-fed molding machine", year: 2238 },
      accused: { title: "Cloneworks CurePress", kind: "form", caption: "An element-for-element copy", year: 2241 },
    },
    factorChips: infringing(),
    registration: reg("Thermex Labs Inc.", "US 12,241,401", 2238),
    claim: { text: "Thermex's press improves the machine itself, not a business method — a concrete inventive device — and Cloneworks' press reads on every claim element." },
    ...counter,
  },
  {
    id: "L23-S22",
    caption: "Sensadyne v. Mimic Devices",
    era: ERA,
    year: YEAR,
    summary:
      "Sensadyne patented a novel micro-fabricated pressure sensor — a specific diaphragm-and-cavity structure that survives extreme heat. Mimic shipped the identical structure under a new label.",
    works: {
      original: { title: "The HeatCore Sensor", kind: "form", caption: "A high-temperature MEMS sensor", year: 2238 },
      accused: { title: "Mimic PS-9", kind: "form", caption: "The same structure, relabeled", year: 2241 },
    },
    factorChips: infringing(),
    registration: reg("Sensadyne Corp.", "US 12,241,402", 2238),
    claim: { text: "The sensor is a concrete, inventive article of manufacture — and Mimic's part reproduces each claimed layer of it." },
    ...counter,
  },
  {
    id: "L23-S23",
    caption: "Nanograph v. EchoFab",
    era: ERA,
    year: YEAR,
    summary:
      "Nanograph claims a specific method of etching chip features below the light's wavelength — a genuine technical advance in fabrication. EchoFab runs the exact process step for step.",
    works: {
      original: { title: "The Sub-Wave Etch", kind: "form", caption: "A concrete fabrication process", year: 2238 },
      accused: { title: "EchoFab EtchLine", kind: "form", caption: "The same process, step for step", year: 2241 },
    },
    factorChips: infringing(),
    registration: reg("Nanograph Inc.", "US 12,241,403", 2238),
    claim: { text: "The etch is a real improvement to a physical process, not an idea — and EchoFab's line performs every recited step." },
    ...counter,
  },
  {
    id: "L23-S24",
    caption: "Voltaic Systems v. Copperline",
    era: ERA,
    year: YEAR,
    summary:
      "Voltaic patented a particular power-converter circuit that cuts switching loss with a specific coil-and-diode arrangement. Copperline's board carries the same arrangement, trace for trace.",
    works: {
      original: { title: "The LowLoss Converter", kind: "form", caption: "A concrete power circuit", year: 2238 },
      accused: { title: "Copperline PC-4", kind: "form", caption: "The same circuit, trace for trace", year: 2241 },
    },
    factorChips: infringing(),
    registration: reg("Voltaic Systems Ltd.", "US 12,241,404", 2238),
    claim: { text: "The converter is a tangible inventive machine, and Copperline's board reads on each claimed component." },
    ...counter,
  },
  {
    id: "L23-S25",
    caption: "Cryocell v. FrostFake",
    era: ERA,
    year: YEAR,
    summary:
      "Cryocell claims a specific battery-cooling channel geometry that keeps cells safe at fast charge — a concrete structural improvement. FrostFake copied the channel layout exactly.",
    works: {
      original: { title: "The ChillPack Cell", kind: "form", caption: "A structured cooling channel", year: 2238 },
      accused: { title: "FrostFake pack", kind: "form", caption: "The identical channel layout", year: 2241 },
    },
    factorChips: infringing(),
    registration: reg("Cryocell Inc.", "US 12,241,405", 2238),
    claim: { text: "The cooling geometry is a real physical invention, and FrostFake's pack embodies every claimed channel." },
    ...counter,
  },
  {
    id: "L23-S26",
    caption: "Actuate Robotics v. Servo Snatch",
    era: ERA,
    year: YEAR,
    summary:
      "Actuate patented a specific gearless joint that gives a robot arm its precision — a genuine mechanical advance. Servo Snatch built the identical joint into a rival arm.",
    works: {
      original: { title: "The DirectDrive Joint", kind: "form", caption: "A concrete robotic joint", year: 2238 },
      accused: { title: "Servo Snatch arm", kind: "form", caption: "The same joint, part for part", year: 2241 },
    },
    factorChips: infringing(),
    registration: reg("Actuate Robotics Corp.", "US 12,241,406", 2238),
    claim: { text: "The joint is a concrete inventive mechanism, and Servo Snatch's arm reads on every element of the claim." },
    ...counter,
  },

  // === DEFENSES — outside the claims, or exhausted by first sale → FAIR_USE ===========
  {
    id: "L23-S27",
    caption: "Voltaic Systems v. Reseller Rho",
    era: ERA,
    year: YEAR,
    summary:
      "Reseller Rho bought genuine LowLoss converters straight from Voltaic, then resold them. Voltaic wants a second bite. But the patent right was spent at the authorized first sale.",
    works: {
      original: { title: "The LowLoss Converter", kind: "form", caption: "A patented power circuit", year: 2238 },
      accused: { title: "Rho's resold units", kind: "form", caption: "Genuine boards, bought and resold", year: 2241 },
    },
    factorChips: nonInfringing(),
    registration: reg("Voltaic Systems Ltd.", "US 12,241,404", 2238),
    claim: { text: "Rho bought the converters from Voltaic itself and resold them unchanged. The patentee's first authorized sale exhausted the right — nothing left to enforce." },
    ...defense,
  },
  {
    id: "L23-S28",
    caption: "Thermex Labs v. Refurb Row",
    era: ERA,
    year: YEAR,
    summary:
      "Refurb Row buys used Thermex presses, cleans and resells them. Thermex cries infringement — but a lawful purchaser may use and resell the article it bought.",
    works: {
      original: { title: "The Self-Curing Press", kind: "form", caption: "A patented molding machine", year: 2238 },
      accused: { title: "Refurbished presses", kind: "form", caption: "Genuine units, cleaned and resold", year: 2241 },
    },
    factorChips: nonInfringing(),
    registration: reg("Thermex Labs Inc.", "US 12,241,401", 2238),
    claim: { text: "Refurb Row resells genuine Thermex presses it lawfully bought. First sale exhausted the patent — repair-and-resale is no infringement." },
    ...defense,
  },
  {
    id: "L23-S29",
    caption: "Sensadyne v. Divergent Devices",
    era: ERA,
    year: YEAR,
    summary:
      "Sensadyne's claim requires a sealed cavity. Divergent's sensor uses an open, vented design that never closes the cavity — it simply falls outside the claim.",
    works: {
      original: { title: "The HeatCore Sensor", kind: "form", caption: "Claim requires a sealed cavity", year: 2238 },
      accused: { title: "Divergent VenPro", kind: "form", caption: "An open, vented structure", year: 2241 },
    },
    factorChips: nonInfringing(),
    registration: reg("Sensadyne Corp.", "US 12,241,402", 2238),
    claim: { text: "Sensadyne's claim recites a sealed cavity; Divergent's sensor is vented and open. Missing a required element, it does not read on the claim." },
    ...defense,
  },
  {
    id: "L23-S30",
    caption: "Nanograph v. Adjacent Fab",
    era: ERA,
    year: YEAR,
    summary:
      "Nanograph's claim demands a single-pass etch. Adjacent Fab uses a two-pass process that omits the claimed single-pass step. Close in spirit, but outside the claim.",
    works: {
      original: { title: "The Sub-Wave Etch", kind: "form", caption: "Claim recites a single-pass etch", year: 2238 },
      accused: { title: "Adjacent DualEtch", kind: "form", caption: "A distinct two-pass process", year: 2241 },
    },
    factorChips: nonInfringing(),
    registration: reg("Nanograph Inc.", "US 12,241,403", 2238),
    claim: { text: "The claim requires a single-pass etch; Adjacent's process takes two. It lacks a claimed step and does not infringe." },
    ...defense,
  },
  {
    id: "L23-S31",
    caption: "Actuate Robotics v. Fleet Buyer",
    era: ERA,
    year: YEAR,
    summary:
      "A factory bought DirectDrive arms from Actuate and now runs them on its line. Actuate demands a per-use royalty. But the authorized sale already exhausted the patent.",
    works: {
      original: { title: "The DirectDrive Joint", kind: "form", caption: "A patented robotic joint", year: 2238 },
      accused: { title: "The buyer's line", kind: "form", caption: "Genuine arms, put to work", year: 2241 },
    },
    factorChips: nonInfringing(),
    registration: reg("Actuate Robotics Corp.", "US 12,241,406", 2238),
    claim: { text: "The factory bought genuine arms from Actuate. Using what you lawfully purchased is not infringement — the first sale spent the patent right." },
    ...defense,
  },
  {
    id: "L23-S32",
    caption: "Cryocell v. Offset Design",
    era: ERA,
    year: YEAR,
    summary:
      "Cryocell's claim recites channels along the cell's long face. Offset's pack cools from the base with a different structure entirely — it never touches the claimed geometry.",
    works: {
      original: { title: "The ChillPack Cell", kind: "form", caption: "Claim recites side-face channels", year: 2238 },
      accused: { title: "Offset BasePack", kind: "form", caption: "A base-cooled, distinct structure", year: 2241 },
    },
    factorChips: nonInfringing(),
    registration: reg("Cryocell Inc.", "US 12,241,405", 2238),
    claim: { text: "Cryocell's claim covers side-face channels; Offset cools from the base with a wholly different design. Outside the claims — no infringement." },
    ...defense,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ==========================
  // Protectability gate (copyrightable:false) → the §101 eligibility page IS alice-cls.
  {
    id: "L23-S33",
    caption: "MindMath v. Chalkboard Co.",
    era: ERA,
    year: YEAR,
    summary:
      "MindMath's patent claims a pure algorithm for converting between number bases — a mathematical formula and nothing else, with no machine, no application, no inventive concept at all.",
    works: {
      original: { title: "The '533 Formula Patent", kind: "code", caption: "A bare mathematical algorithm", year: 2238 },
      accused: { title: "Chalkboard converter", kind: "code", caption: "A rival's base-conversion tool", year: 2241 },
    },
    factorChips: abstract(),
    ...clean,
    ...AS("patent"),
    copyrightable: false,
    registration: reg("MindMath LLC", "US 12,241,533", 2238),
    claim: { text: "MindMath claims a bare mathematical formula for base conversion — an abstract idea itself, with no inventive application. There is nothing eligible to patent." },
    controllingPrecedentId: "alice-cls",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Validity gate (inPublicDomain:true) → expired term → PAT-TERM. (weighted x2)
  {
    id: "L23-S34",
    caption: "Heritage Motors v. Revival Auto",
    era: ERA,
    year: YEAR,
    summary:
      "Heritage sues over a fuel-injector design whose patent issued generations ago and lapsed long since. An expired patent is free for the world to practice.",
    works: {
      original: { title: "The Injector Patent", kind: "form", caption: "Granted 2018, long expired", year: 2018 },
      accused: { title: "Revival injector", kind: "form", caption: "A modern reproduction", year: 2241 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    inPublicDomain: true,
    registration: reg("Heritage Motors", "US 9,018,001", 2018),
    claim: { text: "Heritage sues on an injector patent that expired ages ago. The invention is in the public domain — anyone may build it." },
    controllingPrecedentId: "PAT-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L23-S35",
    caption: "OldGuard Pharma v. GenRx",
    era: ERA,
    year: YEAR,
    summary:
      "OldGuard's compound patent ran its full term and then some. GenRx makes the generic. A lapsed patent is a public gift — the monopoly is over.",
    works: {
      original: { title: "The Compound Patent", kind: "form", caption: "Granted 2019, term expired", year: 2019 },
      accused: { title: "GenRx generic", kind: "form", caption: "A lawful generic version", year: 2241 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    inPublicDomain: true,
    registration: reg("OldGuard Pharma", "US 9,019,114", 2019),
    claim: { text: "OldGuard's patent expired years ago. The compound has entered the public domain — GenRx's generic is entirely lawful." },
    controllingPrecedentId: "PAT-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Ownership gate (ownershipValid:false) → not the assignee → PAT-OWNERSHIP. (weighted x2)
  {
    id: "L23-S36",
    caption: "Driftwood Labs v. Contour Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Driftwood sues on the SlipGrip patent — but its own records show Driftwood assigned that patent to another firm two years back. It no longer holds title.",
    works: {
      original: { title: "The SlipGrip Patent", kind: "form", caption: "A grip mechanism, already assigned away", year: 2238 },
      accused: { title: "Contour handle", kind: "form", caption: "A rival's competing grip", year: 2241 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    ownershipValid: false,
    registration: reg("Meridian IP (assignee)", "US 12,241,601", 2238),
    claim: { text: "Driftwood sues on the SlipGrip patent, but its own paperwork assigned it to Meridian IP two years ago. It is not the assignee and cannot sue." },
    controllingPrecedentId: "PAT-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L23-S37",
    caption: "Perigee Devices v. Halcyon Tech",
    era: ERA,
    year: YEAR,
    summary:
      "Perigee bought the startup that filed the ClampCore patent — but the assignment to Perigee was never recorded. The chain of title stops two owners short.",
    works: {
      original: { title: "The ClampCore Patent", kind: "form", caption: "An unrecorded assignment", year: 2238 },
      accused: { title: "Halcyon clamp", kind: "form", caption: "A competing device", year: 2241 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    ownershipValid: false,
    registration: reg("Nadir Startup (prior owner)", "US 12,241,602", 2238),
    claim: { text: "Perigee says it bought the startup, but the ClampCore assignment was never recorded to it. With a broken chain of title, it has no standing to sue." },
    controllingPrecedentId: "PAT-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Priority gate (accusedPredatesOriginal:true) → anticipated by prior art → PAT-NOVELTY. (x2)
  {
    id: "L23-S38",
    caption: "LateFile Corp. v. Prior Works",
    era: ERA,
    year: YEAR,
    summary:
      "LateFile's patent claims a ratchet coupling — but Prior Works sold the identical coupling three years before LateFile ever filed. Prior art anticipates; the claim is not novel.",
    works: {
      original: { title: "The '638 Coupling Patent", kind: "form", caption: "Filed 2238", year: 2238 },
      accused: { title: "Prior Works coupling", kind: "form", caption: "On sale since 2235", year: 2235 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    accusedPredatesOriginal: true,
    registration: reg("LateFile Corp.", "US 12,241,638", 2238),
    claim: { text: "Prior Works sold the identical coupling in 2235, three years before LateFile filed in 2238. The prior art anticipates the claim — it is not novel." },
    controllingPrecedentId: "PAT-NOVELTY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L23-S39",
    caption: "Latecomer Labs v. Antecedent Inc.",
    era: ERA,
    year: YEAR,
    summary:
      "Latecomer patented a valve seal — but the same seal appeared in a published catalog years before its filing date. The invention was already in the prior art.",
    works: {
      original: { title: "The '639 Seal Patent", kind: "form", caption: "Filed 2238", year: 2238 },
      accused: { title: "Antecedent seal", kind: "form", caption: "Cataloged since 2234", year: 2234 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    accusedPredatesOriginal: true,
    registration: reg("Latecomer Labs", "US 12,241,639", 2238),
    claim: { text: "Antecedent's seal was published in 2234, well before Latecomer's 2238 filing. The claim is anticipated by prior art and fails for want of novelty." },
    controllingPrecedentId: "PAT-NOVELTY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Venue gate (wrongBodyOfLaw:true) → really copyright/trademark → PAT-VENUE.
  {
    id: "L23-S40",
    caption: "Brandaline v. Similar Marks",
    era: ERA,
    year: YEAR,
    summary:
      "Brandaline is furious that a rival's logo and product name look close enough to 'confuse our customers.' That is a trademark grievance — it has wandered into the wrong division.",
    works: {
      original: { title: "BRANDALINE mark", kind: "logo", caption: "A brand name + wordmark", year: 2232 },
      accused: { title: "Brandalign mark", kind: "logo", caption: "A rival's similar mark", year: 2241 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    wrongBodyOfLaw: true,
    registration: reg("Brandaline Inc.", "—", 2232),
    claim: { text: "Brandaline complains that a rival's name and logo 'confuse our customers.' That is a trademark claim — the Patent Division cannot hear it." },
    controllingPrecedentId: "PAT-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Registration gate (forged grant) → PAT-GRANT. (weighted x2)
  {
    id: "L23-S41",
    caption: "Fauxtent LLC v. Honest Hardware",
    era: ERA,
    year: YEAR,
    summary:
      "Fauxtent waves a grant certificate for its 'gadget' — but the seal is wrong and the number's format never issued from the Office. The grant is forged on its face.",
    works: {
      original: { title: "The Alleged Patent", kind: "form", caption: "A dubious grant certificate", year: 2238 },
      accused: { title: "Honest gadget", kind: "form", caption: "A rival's ordinary device", year: 2241 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    registration: reg("Fauxtent LLC", "US 00-XXXX-000", 2238, false),
    claim: { text: "Fauxtent's grant bears a forged seal and an impossible number format the Office never issued. The certificate is invalid on its face." },
    controllingPrecedentId: "PAT-GRANT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L23-S42",
    caption: "Phantom Patents v. Real Robotics",
    era: ERA,
    year: YEAR,
    summary:
      "Phantom produces a grant dated a year the Patent Office was shuttered for its relocation — a certificate that could never have issued. Forged, plainly.",
    works: {
      original: { title: "The Phantom Grant", kind: "form", caption: "Dated an impossible year", year: 2237 },
      accused: { title: "Real Robotics unit", kind: "form", caption: "A rival's legitimate device", year: 2241 },
    },
    factorChips: infringing(),
    ...clean,
    ...AS("patent"),
    registration: reg("Phantom Patents", "US 0,000,000", 2237, false),
    claim: { text: "Phantom's certificate is dated a year the Office was closed and carries a null number. It could never have issued — the grant is forged." },
    controllingPrecedentId: "PAT-GRANT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — a litigant cites the wrong rule; the engine grades the true one ==
  {
    id: "L23-S43",
    caption: "LedgerLogic v. FairFintech",
    era: ERA,
    year: YEAR,
    summary:
      "LedgerLogic patented 'keeping a running balance and flagging an overdraft' — a teller's ledger, on a computer — and shouts that FairFintech 'copied our claim.' The real problem is upstream.",
    works: {
      original: { title: "The '743 Ledger Patent", kind: "code", caption: "Overdraft-flagging, on a PC", year: 2238 },
      accused: { title: "FairFintech balance", kind: "code", caption: "A banking app's ledger view", year: 2241 },
    },
    factorChips: abstract(),
    claim: {
      text: "LedgerLogic cites the Claim Rule — 'they read on every element!' — but the claim is a bookkeeping idea on a generic computer. Whether it was copied is beside the point; there is no eligible invention to infringe.",
      citedPrecedentId: "PAT-CLAIMS",
      citedCorrectly: false,
    },
    ...onDoctrine,
  },
  {
    id: "L23-S44",
    caption: "Thermex Labs v. Alibi Machines",
    era: ERA,
    year: YEAR,
    summary:
      "Caught copying the Self-Curing Press part for part, Alibi cries 'abstract idea!' and cites the Abstract-Idea Rule. But the press is a concrete machine with a real physical improvement.",
    works: {
      original: { title: "The Self-Curing Press", kind: "form", caption: "A concrete inventive machine", year: 2238 },
      accused: { title: "Alibi CurePress", kind: "form", caption: "An element-for-element copy", year: 2241 },
    },
    factorChips: infringing(),
    claim: {
      text: "Alibi cites the Abstract-Idea Rule to escape, but the press improves the machine itself — plainly eligible, not an idea on a computer. The claim is valid, and Alibi's copy reads on it.",
      citedPrecedentId: "alice-cls",
      citedCorrectly: false,
    },
    ...counter,
  },
  {
    id: "L23-S45",
    caption: "Sensadyne v. Backdate Devices",
    era: ERA,
    year: YEAR,
    summary:
      "Backdate copied the HeatCore Sensor, then cites the Novelty Rule, waving a 'prior' catalog. But its catalog is dated a year AFTER Sensadyne's filing — no prior art at all.",
    works: {
      original: { title: "The HeatCore Sensor", kind: "form", caption: "Filed 2238, a valid claim", year: 2238 },
      accused: { title: "Backdate BD-7", kind: "form", caption: "A copy dressed as prior art", year: 2241 },
    },
    factorChips: infringing(),
    claim: {
      text: "Backdate cites the Novelty Rule and a 'prior' catalog — but that catalog postdates Sensadyne's 2238 filing, so it is not prior art. The claim stands, and Backdate's sensor reads on it.",
      citedPrecedentId: "PAT-NOVELTY",
      citedCorrectly: false,
    },
    ...counter,
  },

  // === ON-DOCTRINE (closer) — one more abstract idea on a generic computer ============
  {
    id: "L23-S46",
    caption: "ProfilePro v. SocialSort",
    era: ERA,
    year: YEAR,
    summary:
      "ProfilePro patented 'grouping people by shared interests.' A matchmaker's index card, recited as 'a computer-implemented affinity-clustering method.' Generic through and through.",
    works: {
      original: { title: "The '946 Grouping Patent", kind: "code", caption: "Interest-clustering, on a server", year: 2238 },
      accused: { title: "SocialSort groups", kind: "code", caption: "A network's suggested-friends feature", year: 2241 },
    },
    factorChips: abstract(),
    registration: reg("ProfilePro Inc.", "US 12,241,946", 2238),
    claim: { text: "ProfilePro insists that 'sorting people by what they like' is 'an inventive machine' the moment a server does the sorting." },
    ...onDoctrine,
  },
];

const boss: Case = {
  id: "L23-BOSS",
  caption: "Alice Corp. v. CLS Bank",
  era: ERA,
  year: YEAR,
  ...AS("patent"),
  summary:
    "A financial-software house holds patents on computerized escrow — a neutral intermediary that holds each side's obligations and settles only when both perform. It says no one had ever automated intermediated settlement before. The challenger says that is just an age-old financial concept, run on an ordinary computer.",
  works: {
    original: { title: "The Escrow Patents", kind: "code", caption: "Intermediated settlement, on a generic computer", year: 2238 },
    accused: { title: "The CLS settlement platform", kind: "form", caption: "A rival's clearing-and-settlement system", year: 2241 },
  },
  factorChips: abstract(),
  decisiveFactorKeys: ["pat.eligible", "pat.generic-computer"],
  ...clean,
  registration: reg("Alice Corporation Pty. Ltd.", "US 12,241,208", 2238),
  claim: {
    text: "Alice insists that 'automating intermediated settlement' is a genuine invention — but escrow is a fundamental economic practice, and reciting a generic computer to carry it out adds no inventive concept. Abstract idea plus 'on a computer' is not eligible.",
  },
  controllingPrecedentId: "alice-cls",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "alice-cls", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
  isBoss: true,
  epilogue: {
    realCase: "Alice Corp. v. CLS Bank International (2014)",
    text: "A unanimous Supreme Court held Alice's escrow patents ineligible under 35 U.S.C. §101: intermediated settlement is an abstract idea, and merely requiring generic computer implementation does not transform it into a patent-eligible invention. The two-step Alice/Mayo framework — is the claim directed to an abstract idea, and if so is there an inventive concept beyond it? — became the gatekeeper for software patents. In its wake, courts invalidated thousands of business-method and software patents that claimed little more than a familiar idea 'on a computer.'",
  },
};

const master: MasterModule = {
  chronoIndex: 17,
  precedent: {
    id: "alice-cls",
    title: "The Abstract-Idea Rule",
    era: ERA,
    baseline: false,
    ...AS("patent"),
    narrows: ["PAT-CLAIMS"],
    plainText:
      "You cannot patent an abstract idea just by adding 'on a computer.' If the claim is a well-known concept run on a generic machine, with no real inventive step, the patent is INVALID — DISMISS.",
    authenticText:
      "Claims directed to an abstract idea are patent-ineligible under 35 U.S.C. §101 unless they contain an inventive concept that transforms the idea into a patent-eligible application. Generic computer implementation of a known concept is not enough (Alice/Mayo two-step).",
    realCase: "Alice Corp. v. CLS Bank International (2014)",
    year: 2014,
    realQuote: "Merely requiring generic computer implementation fails to transform that abstract idea into a patent-eligible invention. — Thomas, J.",
  },
  level: {
    id: "L23",
    title: "The Abstract-Idea Rule",
    era: ERA,
    ...AS("patent"),
    workingPrecedentId: "alice-cls",
    canonizes: "alice-cls",
    synopses,
    boss,
  },
  baselinePrecedents: [
    {
      id: "PAT-CLAIMS",
      title: "The Claim Rule",
      era: ERA,
      baseline: true,
      ...AS("patent"),
      plainText:
        "A patent is a fence, and the claims are its posts. If the accused device includes every element of a valid claim, it is inside the fence — INFRINGES.",
      authenticText:
        "Patent infringement turns on the claims: the accused device or process must embody each and every element of at least one valid claim (literally or under the doctrine of equivalents). Read on every element of a valid claim, the accused article infringes.",
    },
    {
      id: "PAT-TERM",
      title: "The Patent-Term Rule",
      era: ERA,
      baseline: true,
      ...AS("patent"),
      plainText:
        "A patent lasts only so long. Once its term runs out, the invention belongs to everyone — free to build, free to sell. An expired patent cannot be infringed — DISMISS.",
      authenticText:
        "A patent grants a limited-term exclusive right; when the term expires the invention passes into the public domain and may be freely practiced by anyone. A claim asserted on an expired patent fails as a matter of law.",
    },
    {
      id: "PAT-OWNERSHIP",
      title: "The Assignee Rule",
      era: ERA,
      baseline: true,
      ...AS("patent"),
      plainText:
        "Only the owner of a patent can sue on it. If the plaintiff isn't the true assignee — a broken chain of title — it has no standing. DISMISS.",
      authenticText:
        "Standing to enforce a patent lies with the patentee or a valid assignee holding legal title. A plaintiff who cannot show an unbroken chain of title to the patent-in-suit lacks standing, and the claim is dismissed.",
    },
    {
      id: "PAT-NOVELTY",
      title: "The Novelty Rule",
      era: ERA,
      baseline: true,
      ...AS("patent"),
      plainText:
        "You cannot patent what already existed. If prior art predates the filing and shows the same invention, the claim is anticipated — invalid. DISMISS.",
      authenticText:
        "A claimed invention must be novel (35 U.S.C. §102). Where a single item of prior art predating the effective filing date discloses every element of the claim, the claim is anticipated and invalid, and no infringement action lies upon it.",
    },
    {
      id: "PAT-VENUE",
      title: "The Division Rule",
      era: ERA,
      baseline: true,
      ...AS("patent"),
      plainText:
        "This division hears patents and patents only. A gripe about a copied logo or a copyrighted design is a complaint for another desk — DISMISS it here.",
      authenticText:
        "Patent law reaches inventions — devices, processes, compositions of manufacture. A dispute sounding in copyright (expression) or trademark (source confusion) states no patent claim and is dismissed from the Patent Division as the wrong body of law.",
    },
    {
      id: "PAT-GRANT",
      title: "The Grant-Seal Rule",
      era: ERA,
      baseline: true,
      ...AS("patent"),
      plainText:
        "A patent is only as good as its grant. A forged certificate — wrong seal, impossible number, a date the Office was closed — proves nothing. DISMISS.",
      authenticText:
        "Enforcement presupposes a duly issued grant. A patent grant certificate that is forged or invalid on its face — an impossible serial format, a fabricated seal, an issue date on which no grant could have issued — establishes no enforceable right, and the claim is dismissed.",
    },
  ],
};

export default master;
