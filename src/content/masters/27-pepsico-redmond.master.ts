/**
 * Master 27 — The Inevitable-Disclosure Rule (boss: PepsiCo, Inc. v. Redmond, 1995).
 *
 * Regime: TRADE SECRET. Doctrine taught: an executive who carries a rival's strategic
 * secrets in their head cannot be trusted to un-know them. When a departing insider takes
 * a near-identical role at a direct competitor — same duties, same market, same decisions —
 * disclosure of the old employer's secrets is *inevitable*, and the move can be enjoined
 * even though no files were proven taken. INFRINGES.
 *
 * This is the SECOND trade-secret master, so it does NOT ship the regime's baseline grammar
 * (master 24 already canonized TS-MISAPPROP + the six gate pages). It references those ids by
 * string only and canonizes one new page, `pepsico-redmond`.
 *
 * Skeleton (checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline FAIR_USE, flip `pepsico-redmond` → INFRINGES (inevitable use).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (documents actually taken — plain misappropriation).
 *  - DEFENSE           → baseline FAIR_USE, no flip (dissimilar role / screened / only general skill).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded in case-studies/json/18-pepsico-inc-v-redmond.json.
 */

import type { Case, FactorChip, MasterModule } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "1990s" as const;
const YEAR = 2235; // diegetic filing year for this era (docs/CASE_FACTORY.md §4)

// --- Evidence-chip presets (the trade-secret / inevitable-disclosure chips) -----------

const tsChips = (
  secret: boolean,
  value: boolean,
  overlap: boolean,
  badFaith: boolean,
  taken: boolean,
  walled: boolean,
): FactorChip[] => [
  mkChip("ts.secret", "Genuinely kept secret?", "Not generally known", "favors-liability", secret),
  mkChip("ts.value", "Valuable because it's secret?", "Independent economic value", "favors-liability", value),
  mkChip("ts.overlap", "New job overlaps the old one?", "Overlapping responsibilities", "favors-liability", overlap),
  mkChip("ts.badfaith", "Signs of bad faith?", "Bad faith / concealment", "favors-liability", badFaith),
  mkChip("ts.taken", "Files actually carried out?", "Documents taken", "favors-liability", taken),
  mkChip("ts.walled", "Screened off / only general skill?", "Screened / general skill", "favors-defense", walled),
];

/** Executive steeped in a rival's secrets, same role at a direct competitor — inevitable use. */
const inevitable = tsChips(true, true, true, true, false, false);
/** Documents actually downloaded/emailed out — plain misappropriation, no inevitability needed. */
const tookFiles = tsChips(true, true, true, true, true, false);
/** A dissimilar role, a walled-off assignment, or only general skill — a complete defense. */
const walledOff = tsChips(true, true, false, false, false, true);
/** Public / readily-ascertainable "strategy" — no secret at all. */
const publicInfo = tsChips(false, false, false, false, false, true);
/** A once-real secret the plaintiff has since disclosed to the public. */
const leakedSecret = tsChips(false, true, true, false, false, false);

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) ----------

/** Inevitable disclosure: baseline FAIR_USE, flips to INFRINGES once the rule is in force. */
const doctrine = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: inevitable,
  decisiveFactorKeys: ["ts.overlap"],
  controllingPrecedentId: "pepsico-redmond",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "pepsico-redmond", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Documents actually taken — plain misappropriation, no flip needed. */
const plainMisapprop = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: tookFiles,
  decisiveFactorKeys: ["ts.taken"],
  controllingPrecedentId: "TS-MISAPPROP",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Dissimilar role / walled off / only general skill — a complete answer. */
const defenseWalled = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: walledOff,
  decisiveFactorKeys: ["ts.walled"],
  controllingPrecedentId: "pepsico-redmond",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — same company, one hire enjoined, one cleared =================
  {
    id: "L27-S1",
    caption: "ColaCrest v. Marketer Vane",
    era: ERA,
    year: YEAR,
    summary:
      "Vane ran ColaCrest's entire sports-drink strategy — pricing, launch calendar, the lot — then took the identical VP job at ColaCrest's biggest rival. He says he'll 'just do the work.'",
    works: {
      original: { title: "Sports-Drink Strategy", kind: "form", caption: "ColaCrest's confidential pricing & launch plan", year: 2233 },
      accused: { title: "Vane's new mandate", kind: "form", caption: "The same job, one shelf over", year: 2235 },
    },
    registration: reg("ColaCrest", "NDA-2233-118", 2233),
    claim: { text: "ColaCrest shows Vane holds its whole pricing architecture in his head and will run the rival's identical playbook; he insists a strategist 'just brings his instincts.'" },
    ...doctrine,
  },
  {
    id: "L27-S2",
    caption: "ColaCrest v. Strategist Doss",
    era: ERA,
    year: YEAR,
    summary:
      "Doss also left ColaCrest for the rival — but to run its warehouse logistics, a job she never touched here. Nothing she knows about marketing bears on loading docks.",
    works: {
      original: { title: "ColaCrest Marketing Plans", kind: "form", caption: "Confidential — and irrelevant to her new job", year: 2233 },
      accused: { title: "Doss's logistics role", kind: "form", caption: "Dispatch and freight, not strategy", year: 2235 },
    },
    registration: reg("ColaCrest", "NDA-2233-204", 2233),
    claim: { text: "ColaCrest cries inevitable disclosure, but Doss moved to run freight docks — a role with no overlap to the marketing secrets she once saw. No inevitable use." },
    ...defenseWalled,
  },

  // === ON-DOCTRINE — same duties, same market, at a direct rival → inevitable use ====
  {
    id: "L27-S3",
    caption: "FizzRoyal v. Strategist Mensah",
    era: ERA,
    year: YEAR,
    summary:
      "Mensah authored FizzRoyal's national pricing architecture, then accepted the same title at a head-to-head competitor's soda division within the month.",
    works: {
      original: { title: "Pricing Architecture", kind: "form", caption: "FizzRoyal's confidential pricing model", year: 2233 },
      accused: { title: "Mensah's rival post", kind: "form", caption: "An identical pricing chair at a competitor", year: 2235 },
    },
    registration: reg("FizzRoyal", "NDA-2233-331", 2233),
    claim: { text: "FizzRoyal shows Mensah will set the rival's prices against the very architecture he built here; he says pricing know-how 'is just an economist's judgment.'" },
    ...doctrine,
  },
  {
    id: "L27-S4",
    caption: "CrunchLine v. VP Dettmer",
    era: ERA,
    year: YEAR,
    summary:
      "Dettmer led CrunchLine's snack-brand launches and knew every unreleased campaign. He jumped to run brand strategy at a direct snack rival mid-launch season.",
    works: {
      original: { title: "Unreleased Campaigns", kind: "form", caption: "CrunchLine's confidential launch calendar", year: 2234 },
      accused: { title: "Dettmer's rival brief", kind: "form", caption: "The same launch season, other side", year: 2235 },
    },
    registration: reg("CrunchLine", "NDA-2234-770", 2234),
    claim: { text: "CrunchLine shows Dettmer will time the rival's launches against CrunchLine's unreleased calendar in his head; he says timing 'is a marketer's gut.'" },
    ...doctrine,
  },
  {
    id: "L27-S5",
    caption: "BrightMart v. Merchandiser Poll",
    era: ERA,
    year: YEAR,
    summary:
      "Poll set BrightMart's confidential shelf-placement and margin playbook, then took the same merchandising chair at its nearest big-box competitor.",
    works: {
      original: { title: "Margin Playbook", kind: "book", caption: "BrightMart's confidential merchandising secrets", year: 2233 },
      accused: { title: "Poll's rival aisle", kind: "book", caption: "The same job at a direct competitor", year: 2235 },
    },
    registration: reg("BrightMart", "NDA-2233-889", 2233),
    claim: { text: "BrightMart shows Poll will lay out the rival's shelves off the margin playbook he memorized here; he says merchandising 'is common retail sense.'" },
    ...doctrine,
  },
  {
    id: "L27-S6",
    caption: "VelvetSoda v. Brand Chief Ozturk",
    era: ERA,
    year: YEAR,
    summary:
      "Ozturk knew VelvetSoda's five-year flavor roadmap and ad budget cold. She resigned to become brand chief at a rival cola house competing for the same shelf.",
    works: {
      original: { title: "Flavor Roadmap", kind: "form", caption: "VelvetSoda's confidential five-year plan", year: 2234 },
      accused: { title: "Ozturk's rival chair", kind: "form", caption: "An identical brand-chief role", year: 2235 },
    },
    registration: reg("VelvetSoda", "NDA-2234-140", 2234),
    claim: { text: "VelvetSoda shows Ozturk carries its whole roadmap and budget; steering a rival's identical program, she cannot un-know them. She calls it 'just experience.'" },
    ...doctrine,
  },
  {
    id: "L27-S7",
    caption: "GrainHarbor v. Marketer Ruiz",
    era: ERA,
    year: YEAR,
    summary:
      "Ruiz ran GrainHarbor's cereal-category pricing and promo strategy, then took the mirror-image role at a rival cereal maker chasing the same aisle.",
    works: {
      original: { title: "Promo Strategy", kind: "form", caption: "GrainHarbor's confidential category plan", year: 2233 },
      accused: { title: "Ruiz's rival role", kind: "form", caption: "The same category, a competitor's flag", year: 2235 },
    },
    registration: reg("GrainHarbor", "NDA-2233-451", 2233),
    claim: { text: "GrainHarbor shows Ruiz will price and promote against the plan he authored here; he insists category management 'is a skill anyone builds.'" },
    ...doctrine,
  },
  {
    id: "L27-S8",
    caption: "AquaVista v. VP Salgado",
    era: ERA,
    year: YEAR,
    summary:
      "Salgado held AquaVista's confidential distributor terms and margin ladders. He left to run sales at a competing bottled-water brand fighting the same accounts.",
    works: {
      original: { title: "Distributor Terms", kind: "form", caption: "AquaVista's confidential margin ladders", year: 2234 },
      accused: { title: "Salgado's rival desk", kind: "form", caption: "The same accounts, other letterhead", year: 2235 },
    },
    registration: reg("AquaVista", "NDA-2234-662", 2234),
    claim: { text: "AquaVista shows Salgado will negotiate the same distributors knowing its exact margin floors; he says deal terms 'are a salesman's craft.'" },
    ...doctrine,
  },
  {
    id: "L27-S9",
    caption: "ThriftGrove v. Pricing Lead Bao",
    era: ERA,
    year: YEAR,
    summary:
      "Bao designed ThriftGrove's private-label pricing engine, then accepted the identical pricing lead role at a competing discount grocer.",
    works: {
      original: { title: "Pricing Engine", kind: "form", caption: "ThriftGrove's confidential pricing rules", year: 2233 },
      accused: { title: "Bao's rival engine", kind: "form", caption: "The same job at a direct competitor", year: 2235 },
    },
    registration: reg("ThriftGrove", "NDA-2233-773", 2233),
    claim: { text: "ThriftGrove shows Bao will run the rival's prices off the very rules she wrote here; she says pricing 'is arithmetic anyone knows.'" },
    ...doctrine,
  },
  {
    id: "L27-S10",
    caption: "NovaSnacks v. Strategist Hale",
    era: ERA,
    year: YEAR,
    summary:
      "Hale held NovaSnacks's confidential launch pipeline and media buys. He resigned to run the same strategy shop at a rival chasing identical shelf space.",
    works: {
      original: { title: "Launch Pipeline", kind: "form", caption: "NovaSnacks's confidential product roadmap", year: 2234 },
      accused: { title: "Hale's rival shop", kind: "form", caption: "An identical strategy chair", year: 2235 },
    },
    registration: reg("NovaSnacks", "NDA-2234-118", 2234),
    claim: { text: "NovaSnacks shows Hale will steer the rival's pipeline against the roadmap in his head; he says product strategy 'is just reading the market.'" },
    ...doctrine,
  },
  {
    id: "L27-S11",
    caption: "PureVine v. VP Achterberg",
    era: ERA,
    year: YEAR,
    summary:
      "Achterberg knew PureVine's confidential vineyard-cost model and pricing tiers, then took the same commercial VP seat at a competing label.",
    works: {
      original: { title: "Cost & Pricing Model", kind: "form", caption: "PureVine's confidential margins", year: 2233 },
      accused: { title: "Achterberg's rival seat", kind: "form", caption: "The same commercial role, a competitor", year: 2235 },
    },
    registration: reg("PureVine", "NDA-2233-330", 2233),
    claim: { text: "PureVine shows Achterberg will price the rival's bottles knowing PureVine's exact cost floors; he calls margin work 'ordinary finance.'" },
    ...doctrine,
  },
  {
    id: "L27-S12",
    caption: "GleamCosmetics v. Brand Lead Farr",
    era: ERA,
    year: YEAR,
    summary:
      "Farr ran GleamCosmetics's unreleased product lineup and launch timing, then jumped to lead the exact same category at a rival beauty house.",
    works: {
      original: { title: "Unreleased Lineup", kind: "form", caption: "GleamCosmetics's confidential product slate", year: 2234 },
      accused: { title: "Farr's rival category", kind: "form", caption: "The identical brand-lead role", year: 2235 },
    },
    registration: reg("GleamCosmetics", "NDA-2234-208", 2234),
    claim: { text: "GleamCosmetics shows Farr will schedule the rival's launches against the slate she knows cold; she insists launch timing 'is just industry rhythm.'" },
    ...doctrine,
  },
  {
    id: "L27-S13",
    caption: "RoastRepublic v. VP Coyle",
    era: ERA,
    year: YEAR,
    summary:
      "Coyle held RoastRepublic's confidential bean-sourcing terms and store-rollout map. He left to run the identical expansion role at a competing coffee chain.",
    works: {
      original: { title: "Rollout Map", kind: "form", caption: "RoastRepublic's confidential expansion plan", year: 2233 },
      accused: { title: "Coyle's rival map", kind: "form", caption: "The same expansion job, a competitor", year: 2235 },
    },
    registration: reg("RoastRepublic", "NDA-2233-556", 2233),
    claim: { text: "RoastRepublic shows Coyle will site the rival's stores off the rollout map in his head; he says real estate strategy 'is a common playbook.'" },
    ...doctrine,
  },
  {
    id: "L27-S14",
    caption: "SunnyPantry v. Marketer Devi",
    era: ERA,
    year: YEAR,
    summary:
      "Devi authored SunnyPantry's confidential coupon-economics and household-targeting model, then took the same marketing seat at a rival packaged-food maker.",
    works: {
      original: { title: "Targeting Model", kind: "form", caption: "SunnyPantry's confidential household data model", year: 2234 },
      accused: { title: "Devi's rival seat", kind: "form", caption: "The same job at a competitor", year: 2235 },
    },
    registration: reg("SunnyPantry", "NDA-2234-337", 2234),
    claim: { text: "SunnyPantry shows Devi will target the same shoppers using the model she built here; she says consumer marketing 'is a discipline anyone learns.'" },
    ...doctrine,
  },
  {
    id: "L27-S15",
    caption: "ChillWorks v. Strategist Nord",
    era: ERA,
    year: YEAR,
    summary:
      "Nord knew ChillWorks's confidential ice-cream flavor pipeline and seasonal pricing, then accepted the identical strategist role at a rival creamery.",
    works: {
      original: { title: "Flavor Pipeline", kind: "form", caption: "ChillWorks's confidential seasonal plan", year: 2233 },
      accused: { title: "Nord's rival plan", kind: "form", caption: "The same strategist chair, a competitor", year: 2235 },
    },
    registration: reg("ChillWorks", "NDA-2233-119", 2233),
    claim: { text: "ChillWorks shows Nord will plan the rival's seasons against the pipeline in her head; she says seasonal planning 'is obvious to anyone in dairy.'" },
    ...doctrine,
  },
  {
    id: "L27-S16",
    caption: "MightyMalt v. VP Osei",
    era: ERA,
    year: YEAR,
    summary:
      "Osei held MightyMalt's confidential trade-spend and promotional-calendar secrets, then took the same commercial VP role at a directly competing brewer.",
    works: {
      original: { title: "Trade-Spend Plan", kind: "form", caption: "MightyMalt's confidential promo budget", year: 2234 },
      accused: { title: "Osei's rival budget", kind: "form", caption: "The identical commercial role", year: 2235 },
    },
    registration: reg("MightyMalt", "NDA-2234-773", 2234),
    claim: { text: "MightyMalt shows Osei will deploy the rival's trade spend against the plan he memorized; he says promotional budgeting 'is standard commercial work.'" },
    ...doctrine,
  },
  {
    id: "L27-S17",
    caption: "CandyComet v. Brand Chief Lund",
    era: ERA,
    year: YEAR,
    summary:
      "Lund ran CandyComet's confidential holiday-season strategy and retailer terms, then jumped to the identical brand-chief role at a rival confectioner.",
    works: {
      original: { title: "Holiday Strategy", kind: "form", caption: "CandyComet's confidential seasonal secrets", year: 2233 },
      accused: { title: "Lund's rival season", kind: "form", caption: "The same job at a competitor", year: 2235 },
    },
    registration: reg("CandyComet", "NDA-2233-208", 2233),
    claim: { text: "CandyComet shows Lund will run the rival's holiday push off the strategy in his head; he says seasonal candy marketing 'is common knowledge in the trade.'" },
    ...doctrine,
  },
  {
    id: "L27-S18",
    caption: "FreshFold v. Merchandiser Kwan",
    era: ERA,
    year: YEAR,
    summary:
      "Kwan set FreshFold's confidential category-management and planogram strategy, then took the mirror-image merchandising role at a competing grocer.",
    works: {
      original: { title: "Planogram Strategy", kind: "form", caption: "FreshFold's confidential shelf plans", year: 2234 },
      accused: { title: "Kwan's rival shelves", kind: "form", caption: "The same merchandising chair", year: 2235 },
    },
    registration: reg("FreshFold", "NDA-2234-451", 2234),
    claim: { text: "FreshFold shows Kwan will build the rival's planograms off the strategy she knows cold; she says planogramming 'is a routine retail skill.'" },
    ...doctrine,
  },
  {
    id: "L27-S19",
    caption: "ZephyrTonic v. VP Marsh",
    era: ERA,
    year: YEAR,
    summary:
      "Marsh held ZephyrTonic's confidential energy-drink formula economics and launch plan, then accepted the identical commercial VP role at a rival energy brand.",
    works: {
      original: { title: "Launch Economics", kind: "form", caption: "ZephyrTonic's confidential go-to-market plan", year: 2233 },
      accused: { title: "Marsh's rival launch", kind: "form", caption: "The same commercial role, a competitor", year: 2235 },
    },
    registration: reg("ZephyrTonic", "NDA-2233-661", 2233),
    claim: { text: "ZephyrTonic shows Marsh will launch the rival's line against the economics in his head; he says go-to-market work 'is textbook marketing.'" },
    ...doctrine,
  },
  {
    id: "L27-S20",
    caption: "GoldenCrumb v. Pricing Lead Vex",
    era: ERA,
    year: YEAR,
    summary:
      "Vex designed GoldenCrumb's confidential bakery-pricing tiers and cost model, then took the identical pricing lead post at a competing bakery chain.",
    works: {
      original: { title: "Bakery Pricing Tiers", kind: "form", caption: "GoldenCrumb's confidential pricing model", year: 2234 },
      accused: { title: "Vex's rival tiers", kind: "form", caption: "The same pricing job, a competitor", year: 2235 },
    },
    registration: reg("GoldenCrumb", "NDA-2234-889", 2234),
    claim: { text: "GoldenCrumb shows Vex will price the rival's shelves off the tiers she built here; she says bakery pricing 'is straightforward cost-plus.'" },
    ...doctrine,
  },
  {
    id: "L27-S21",
    caption: "SplashLine v. Strategist Ibarra",
    era: ERA,
    year: YEAR,
    summary:
      "Ibarra knew SplashLine's confidential juice-category roadmap and retailer deals, then accepted the same strategist chair at a directly competing juice maker.",
    works: {
      original: { title: "Category Roadmap", kind: "form", caption: "SplashLine's confidential juice strategy", year: 2233 },
      accused: { title: "Ibarra's rival roadmap", kind: "form", caption: "The identical strategist role", year: 2235 },
    },
    registration: reg("SplashLine", "NDA-2233-451", 2233),
    claim: { text: "SplashLine shows Ibarra will drive the rival's category against the roadmap in his head; he says category strategy 'is a skill you carry, not a secret.'" },
    ...doctrine,
  },

  // === DEFENSE — dissimilar role / screened / only general skill → FAIR MEANS ========
  {
    id: "L27-S22",
    caption: "FizzRoyal v. Engineer Pratt",
    era: ERA,
    year: YEAR,
    summary:
      "Pratt left FizzRoyal for a rival — but to run a bottling-line engineering team, work sealed off from any marketing or pricing decision. He never saw those secrets anyway.",
    works: {
      original: { title: "FizzRoyal Marketing Plans", kind: "form", caption: "Confidential — and outside Pratt's remit", year: 2233 },
      accused: { title: "Pratt's engineering role", kind: "form", caption: "Bottling machinery, not strategy", year: 2235 },
    },
    registration: reg("FizzRoyal", "NDA-2233-331", 2233),
    claim: { text: "FizzRoyal cries inevitable disclosure, but Pratt moved to run bottling-line engineering — no overlap with any pricing secret. Nothing about that job forces disclosure." },
    ...defenseWalled,
  },
  {
    id: "L27-S23",
    caption: "CrunchLine v. Analyst Beye",
    era: ERA,
    year: YEAR,
    summary:
      "Beye left CrunchLine's snack team for a pet-food company in an entirely different category. Whatever general marketing skill she has, there's no rival market to feed it into.",
    works: {
      original: { title: "CrunchLine Snack Secrets", kind: "form", caption: "Confidential — for a market she left", year: 2234 },
      accused: { title: "Beye's pet-food role", kind: "form", caption: "A different category entirely", year: 2235 },
    },
    registration: reg("CrunchLine", "NDA-2234-770", 2234),
    claim: { text: "CrunchLine calls it inevitable, but Beye moved to pet food — a non-competing category. She carries only general skill into a market CrunchLine does not serve." },
    ...defenseWalled,
  },
  {
    id: "L27-S24",
    caption: "BrightMart v. Clerk Otoo",
    era: ERA,
    year: YEAR,
    summary:
      "Otoo stocked shelves at BrightMart and never touched a strategy document. He took a floor-supervisor job at a rival store. There is no secret in his head to disclose.",
    works: {
      original: { title: "BrightMart Merchandising Secrets", kind: "book", caption: "Confidential — never shown to floor staff", year: 2233 },
      accused: { title: "Otoo's supervisor role", kind: "form", caption: "Stocking shelves, one store over", year: 2235 },
    },
    registration: reg("BrightMart", "NDA-2233-889", 2233),
    claim: { text: "BrightMart waves inevitable disclosure at a shelf clerk who never saw a strategy deck. With no confidential knowledge, there is nothing that use could be inevitable." },
    ...defenseWalled,
  },
  {
    id: "L27-S25",
    caption: "GrainHarbor v. Consultant Lim",
    era: ERA,
    year: YEAR,
    summary:
      "Lim joined a rival under a strict ethical wall: a signed segregation protocol keeps her off any cereal-category account she once advised. The screen is documented and audited.",
    works: {
      original: { title: "GrainHarbor Cereal Plans", kind: "form", caption: "Confidential — walled off by protocol", year: 2234 },
      accused: { title: "Lim's screened assignment", kind: "form", caption: "Barred from the overlapping accounts", year: 2235 },
    },
    registration: reg("GrainHarbor", "NDA-2234-451", 2234),
    claim: { text: "GrainHarbor insists disclosure is inevitable, but an audited ethical wall keeps Lim off every overlapping account. A documented screen defeats inevitability." },
    ...defenseWalled,
  },
  {
    id: "L27-S26",
    caption: "AquaVista v. Marketer Reyes",
    era: ERA,
    year: YEAR,
    summary:
      "Reyes left AquaVista's bottled-water team for an industrial-chemicals firm that sells to factories, not shoppers. The markets never meet; nothing overlaps.",
    works: {
      original: { title: "AquaVista Retail Secrets", kind: "form", caption: "Confidential — for consumer water sales", year: 2233 },
      accused: { title: "Reyes's new market", kind: "form", caption: "Industrial chemicals, not retail", year: 2235 },
    },
    registration: reg("AquaVista", "NDA-2233-662", 2233),
    claim: { text: "AquaVista calls it inevitable, but Reyes moved to industrial chemicals — a market that never touches bottled water. With no overlap, use is not inevitable." },
    ...defenseWalled,
  },
  {
    id: "L27-S27",
    caption: "NovaSnacks v. VP Cardoza",
    era: ERA,
    year: YEAR,
    summary:
      "Cardoza took a rival role — but the rival's strategy was set, in writing, a year before she arrived, by a team she never joined. Her own knowledge changes nothing there.",
    works: {
      original: { title: "NovaSnacks Roadmap", kind: "form", caption: "Confidential — but not what the rival runs", year: 2234 },
      accused: { title: "The rival's set plan", kind: "form", caption: "Fixed before Cardoza arrived", year: 2235 },
    },
    registration: reg("NovaSnacks", "NDA-2234-118", 2234),
    claim: { text: "NovaSnacks cries inevitable disclosure, but the rival's plan was locked a year before Cardoza joined a team she has no hand in. Her knowledge cannot be inevitably used." },
    ...defenseWalled,
  },

  // === COUNTER-EXAMPLES — documents actually taken → plain misappropriation → INFRINGES
  {
    id: "L27-S28",
    caption: "ColaCrest v. Director Ames",
    era: ERA,
    year: YEAR,
    summary:
      "Ames emailed ColaCrest's entire strategic marketing deck to his personal account the week he resigned, then walked it into a rival's boardroom.",
    works: {
      original: { title: "Strategic Marketing Deck", kind: "form", caption: "ColaCrest's confidential plan", year: 2233 },
      accused: { title: "The emailed deck", kind: "form", caption: "Carried out to a personal account", year: 2235 },
    },
    registration: reg("ColaCrest", "NDA-2233-118", 2233),
    claim: { text: "ColaCrest produces the outbound email carrying its whole strategy deck. This is no head-full of skill — Ames took the documents. Plain misappropriation." },
    ...plainMisapprop,
  },
  {
    id: "L27-S29",
    caption: "FizzRoyal v. VP Kellen",
    era: ERA,
    year: YEAR,
    summary:
      "Kellen copied FizzRoyal's pricing-architecture spreadsheets to a USB stick on his last Friday, then handed them to a competitor's finance team.",
    works: {
      original: { title: "Pricing Spreadsheets", kind: "form", caption: "FizzRoyal's confidential pricing files", year: 2234 },
      accused: { title: "The copied files", kind: "form", caption: "Pulled to a USB on the way out", year: 2235 },
    },
    registration: reg("FizzRoyal", "NDA-2234-331", 2234),
    claim: { text: "FizzRoyal recovers the USB write log from Kellen's last Friday. The pricing files themselves left the building — acquisition of a secret by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L27-S30",
    caption: "BrightMart v. Merchandiser Sol",
    era: ERA,
    year: YEAR,
    summary:
      "Sol photographed BrightMart's confidential promo calendar page by page on her phone the day she gave notice, then carried the images to a rival.",
    works: {
      original: { title: "Promo Calendar", kind: "photo", caption: "BrightMart's confidential schedule", year: 2233 },
      accused: { title: "The phone photos", kind: "photo", caption: "Every page, shot on the way out", year: 2235 },
    },
    registration: reg("BrightMart", "NDA-2233-889", 2233),
    claim: { text: "BrightMart produces phone photos of every calendar page dated to her notice day. She did not just remember the plan — she copied it. Misappropriation, full stop." },
    ...plainMisapprop,
  },
  {
    id: "L27-S31",
    caption: "GrainHarbor v. Strategist Vou",
    era: ERA,
    year: YEAR,
    summary:
      "Vou synced GrainHarbor's entire brand-plan repository to a personal drive the night before quitting, then joined a rival cereal maker.",
    works: {
      original: { title: "Brand-Plan Repository", kind: "form", caption: "GrainHarbor's confidential archive", year: 2234 },
      accused: { title: "The synced archive", kind: "form", caption: "Cloned to a personal drive", year: 2235 },
    },
    registration: reg("GrainHarbor", "NDA-2234-451", 2234),
    claim: { text: "GrainHarbor's servers logged a full repository sync at 2 a.m. on Vou's last night. The plans went out on a drive, not merely in his memory. Improper means." },
    ...plainMisapprop,
  },
  {
    id: "L27-S32",
    caption: "AquaVista v. VP Redd",
    era: ERA,
    year: YEAR,
    summary:
      "Redd exfiltrated AquaVista's customer-margin database through a hidden bulk export in his final week, then delivered it to a competing bottler.",
    works: {
      original: { title: "Customer-Margin Database", kind: "form", caption: "AquaVista's confidential account data", year: 2233 },
      accused: { title: "The exported database", kind: "form", caption: "Pulled out in a hidden bulk export", year: 2235 },
    },
    registration: reg("AquaVista", "NDA-2233-662", 2233),
    claim: { text: "AquaVista's audit shows a concealed bulk export of its margin database in Redd's final week. He carried the data out — this is theft, not remembered skill." },
    ...plainMisapprop,
  },
  {
    id: "L27-S33",
    caption: "NovaSnacks v. Analyst Pym",
    era: ERA,
    year: YEAR,
    summary:
      "Pym forwarded NovaSnacks's confidential launch playbook to a rival's recruiter during her exit, sweetening the offer with the company's own secrets.",
    works: {
      original: { title: "Launch Playbook", kind: "book", caption: "NovaSnacks's confidential playbook", year: 2234 },
      accused: { title: "The forwarded playbook", kind: "book", caption: "Sent to a rival recruiter", year: 2235 },
    },
    registration: reg("NovaSnacks", "NDA-2234-118", 2234),
    claim: { text: "NovaSnacks shows Pym forwarding its playbook to a rival recruiter as a bargaining chip. Disclosing the secret in breach of her duty is misappropriation outright." },
    ...plainMisapprop,
  },
  {
    id: "L27-S34",
    caption: "PureVine v. Director Koss",
    era: ERA,
    year: YEAR,
    summary:
      "Koss cloned PureVine's confidential pricing and cost models to a laptop the night before quitting, then rebuilt them at a competing label.",
    works: {
      original: { title: "Pricing & Cost Models", kind: "form", caption: "PureVine's confidential margins", year: 2233 },
      accused: { title: "The cloned models", kind: "form", caption: "Copied to a personal laptop", year: 2235 },
    },
    registration: reg("PureVine", "NDA-2233-330", 2233),
    claim: { text: "PureVine shows the models cloned to Koss's laptop the night before he left. The files came with him — not just the know-how. Acquisition by improper means." },
    ...plainMisapprop,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ==========================
  // Not a secret at all (public / readily ascertainable) — TS-SECRECY.
  {
    id: "L27-S35",
    caption: "ColaCrest v. Openly",
    era: ERA,
    year: YEAR,
    summary:
      "ColaCrest sues over its 'secret' expansion strategy — but the very plan is laid out, market by market, in ColaCrest's own published annual report.",
    works: {
      original: { title: "Expansion Strategy", kind: "book", caption: "Printed in a public annual report", year: 2232 },
      accused: { title: "Openly's plan", kind: "book", caption: "The same published strategy", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("ColaCrest", "NDA-2232-118", 2232),
    claim: { text: "ColaCrest calls the plan 'our crown-jewel secret,' but it is spelled out in ColaCrest's own published annual report. Public knowledge is not a trade secret." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L27-S36",
    caption: "GrainHarbor v. Common Table",
    era: ERA,
    year: YEAR,
    summary:
      "GrainHarbor claims a 'secret' pricing method that every marketing textbook teaches and every category manager already uses. General knowledge dressed as a secret.",
    works: {
      original: { title: "Pricing Method", kind: "book", caption: "Taught in every marketing textbook", year: 2231 },
      accused: { title: "Common Table method", kind: "book", caption: "The same well-known approach", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("GrainHarbor", "NDA-2231-451", 2231),
    claim: { text: "GrainHarbor calls a standard pricing method 'our secret,' but it fills every marketing textbook and every manager's head. General industry knowledge is not protectable." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Secrecy since lost (disclosed to the public) — TS-PUBLIC.
  {
    id: "L27-S37",
    caption: "FizzRoyal v. Latecomer Drinks",
    era: ERA,
    year: YEAR,
    summary:
      "FizzRoyal's pricing formula was once a real secret — until FizzRoyal itself printed it in an investor deck two years ago. The cat is out of the bag.",
    works: {
      original: { title: "Pricing Formula", kind: "form", caption: "Disclosed by FizzRoyal in 2233", year: 2233 },
      accused: { title: "Latecomer's formula", kind: "form", caption: "Built from the published deck", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    inPublicDomain: true,
    factorChips: leakedSecret,
    registration: reg("FizzRoyal", "NDA-2232-331", 2232),
    claim: { text: "FizzRoyal sues on a formula it printed in an investor deck two years back. Once disclosed to the public without restriction, a secret is gone for good." },
    controllingPrecedentId: "TS-PUBLIC",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L27-S38",
    caption: "BrightMart v. Afterglow Retail",
    era: ERA,
    year: YEAR,
    summary:
      "BrightMart's promo strategy was confidential — until BrightMart unveiled it, in full, at a public shareholder presentation streamed to anyone who cared to watch.",
    works: {
      original: { title: "Promo Strategy", kind: "form", caption: "Unveiled at a public shareholder day", year: 2233 },
      accused: { title: "Afterglow's plan", kind: "form", caption: "Lifted from the public briefing", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    inPublicDomain: true,
    factorChips: leakedSecret,
    registration: reg("BrightMart", "NDA-2232-889", 2232),
    claim: { text: "BrightMart sues on a strategy it presented in full at a public shareholder day. Disclosed to the world without an obligation of confidence, the secret is extinguished." },
    controllingPrecedentId: "TS-PUBLIC",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Broken chain of ownership — TS-OWNERSHIP.
  {
    id: "L27-S39",
    caption: "AquaVista v. Claimant Group",
    era: ERA,
    year: YEAR,
    summary:
      "AquaVista sues over a marketing-strategy secret — but its own paperwork shows it sold that business, and the strategy with it, to a spinoff three years ago.",
    works: {
      original: { title: "Marketing Strategy", kind: "form", caption: "A secret AquaVista already sold", year: 2232 },
      accused: { title: "Claimant's plan", kind: "form", caption: "The rival's accused strategy", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: tookFiles,
    registration: reg("Cascade Spinoff Co. (assignee)", "NDA-2232-662", 2232),
    claim: { text: "AquaVista sues on a strategy secret its own records show it sold to a spinoff three years ago. It no longer owns the secret. Broken chain of title." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Independent development, earlier — TS-PRIORITY.
  {
    id: "L27-S40",
    caption: "NovaSnacks v. Priorbrand",
    era: ERA,
    year: YEAR,
    summary:
      "NovaSnacks says Priorbrand copied its pricing model — but Priorbrand demonstrably built and deployed that model three years before NovaSnacks's ever existed.",
    works: {
      original: { title: "NovaSnacks model", kind: "form", caption: "Built by NovaSnacks in 2234", year: 2234 },
      accused: { title: "Priorbrand model", kind: "form", caption: "Deployed independently in 2231", year: 2231 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: walledOff,
    registration: reg("NovaSnacks", "NDA-2234-118", 2234),
    claim: { text: "NovaSnacks cries copying, but Priorbrand's model shipped in 2231 — three years before NovaSnacks's. The earlier, independent build took nothing." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L27-S41",
    caption: "PureVine v. Elder Vintners",
    era: ERA,
    year: YEAR,
    summary:
      "PureVine accuses Elder Vintners of lifting its pricing strategy — but Elder's dated, witnessed board minutes show the same strategy in force years earlier.",
    works: {
      original: { title: "PureVine strategy", kind: "book", caption: "Documented by PureVine in 2234", year: 2234 },
      accused: { title: "Elder strategy", kind: "book", caption: "In Elder's minutes since 2230", year: 2230 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: walledOff,
    registration: reg("PureVine", "NDA-2234-330", 2234),
    claim: { text: "PureVine says Elder copied its strategy, but Elder's dated, witnessed board minutes show the same plan years earlier. Independent development — and first." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Wrong division (really a trademark gripe) — TS-VENUE.
  {
    id: "L27-S42",
    caption: "CandyComet v. Rival Sweets",
    era: ERA,
    year: YEAR,
    summary:
      "CandyComet's real complaint is that a rival's wrapper copies its registered logo. A trademark on a candy wrapper is the opposite of a secret — and this is the wrong division.",
    works: {
      original: { title: "CandyComet Logo", kind: "logo", caption: "A publicly registered trademark", year: 2230 },
      accused: { title: "Rival's wrapper", kind: "logo", caption: "Accused of copying the mark", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    wrongBodyOfLaw: true,
    factorChips: tookFiles,
    registration: reg("CandyComet", "—", 2230),
    claim: { text: "CandyComet says the rival copied its registered logo. Confusion over a public trademark is a trademark matter — wrong division for the Trade Secrets desk." },
    controllingPrecedentId: "TS-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Forged confidentiality record — TS-SEAL.
  {
    id: "L27-S43",
    caption: "ZephyrTonic v. Forged NDA",
    era: ERA,
    year: YEAR,
    summary:
      "ZephyrTonic waves an NDA to prove the duty of confidence — but the certificate bears an impossible number format and a seal the registry never issued.",
    works: {
      original: { title: "Launch Secret", kind: "form", caption: "Allegedly under NDA", year: 2233 },
      accused: { title: "Accused launch", kind: "form", caption: "The rival's plan", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    factorChips: tookFiles,
    registration: reg("ZephyrTonic", "NDA-9-XX-000-000", 2233, false),
    claim: { text: "ZephyrTonic's NDA carries an impossible number and a seal the registry never issued. The confidentiality record is forged on its face — nothing supports the duty." },
    controllingPrecedentId: "TS-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L27-S44",
    caption: "SplashLine v. Phantom Seal",
    era: ERA,
    year: YEAR,
    summary:
      "SplashLine's confidentiality certificate is dated to a registry office that did not exist that year, stamped with a seal number the registry has never issued.",
    works: {
      original: { title: "Category Secret", kind: "form", caption: "Allegedly under a signed NDA", year: 2233 },
      accused: { title: "Accused roadmap", kind: "form", caption: "The rival's plan", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    factorChips: tookFiles,
    registration: reg("SplashLine", "NDA-00-ZZ-999-999", 2233, false),
    claim: { text: "SplashLine's certificate names a registry office that did not exist that year and a seal never issued. Facially impossible, the record cannot support the duty of confidence." },
    controllingPrecedentId: "TS-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — litigant cites the wrong rule; the engine grades the true one ==
  {
    id: "L27-S45",
    caption: "GleamCosmetics v. Stylist Roe",
    era: ERA,
    year: YEAR,
    summary:
      "Roe left GleamCosmetics to style hair at a salon — a job with no marketing or pricing overlap. Gleam cites the Inevitable-Disclosure Rule anyway to block the move.",
    works: {
      original: { title: "GleamCosmetics Secrets", kind: "form", caption: "Confidential — and irrelevant to a salon chair", year: 2233 },
      accused: { title: "Roe's salon role", kind: "form", caption: "Styling hair, no strategy involved", year: 2235 },
    },
    ...defenseWalled,
    claim: {
      text: "Gleam cites the Inevitable-Disclosure Rule to enjoin a stylist whose new job never touches its secrets — a dissimilar role with no overlap. Inevitable disclosure does not reach it.",
      citedPrecedentId: "pepsico-redmond",
      citedCorrectly: false,
    },
  },
  {
    id: "L27-S46",
    caption: "RoastRepublic v. Republish Co.",
    era: ERA,
    year: YEAR,
    summary:
      "RoastRepublic cites the Inevitable-Disclosure Rule to block a former manager — but the 'secret' strategy has been public in its own franchise brochure all along.",
    works: {
      original: { title: "Franchise Strategy", kind: "book", caption: "Public in RoastRepublic's own brochure", year: 2232 },
      accused: { title: "Republish plan", kind: "book", caption: "The same published strategy", year: 2235 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("RoastRepublic", "NDA-2232-556", 2232),
    claim: {
      text: "RoastRepublic cites the Inevitable-Disclosure Rule to cry inevitable use — but its strategy has been public in its own franchise brochure all along. There is no secret to disclose.",
      citedPrecedentId: "pepsico-redmond",
      citedCorrectly: false,
    },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
];

const boss: Case = {
  id: "L27-BOSS",
  caption: "PepsiCo v. Redmond",
  era: ERA,
  year: YEAR,
  summary:
    "A senior marketing executive who knew PepsiCo's strategic marketing plans and pricing architecture cold accepted a top job at a direct competitor's sports-drink division. No files were proven taken — but he lied about the job search on his way out. PepsiCo says he cannot possibly do the new job without spending its secrets.",
  works: {
    original: { title: "Strategic Plans & Pricing", kind: "form", caption: "PepsiCo's confidential marketing secrets", year: 2233 },
    accused: { title: "The competitor's division", kind: "form", caption: "An identical senior role at a rival", year: 2235 },
  },
  ...AS("trade-secret"),
  ...clean,
  factorChips: inevitable,
  decisiveFactorKeys: ["ts.overlap"],
  registration: reg("PepsiCo, Inc.", "NDA-2233-001", 2233),
  claim: {
    text: "PepsiCo shows Redmond carries its whole pricing and strategy playbook and will make the very same decisions for a direct rival — while having concealed his job hunt. He says he 'only takes the judgment an executive earns.'",
  },
  controllingPrecedentId: "pepsico-redmond",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "pepsico-redmond", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "PepsiCo, Inc. v. Redmond (7th Cir. 1995)",
    text: "William Redmond, a PepsiCo general manager steeped in its confidential sports-drink strategy and pricing architecture, jumped to Quaker Oats' Gatorade — a direct rival — and misled PepsiCo about the move on his way out. The Seventh Circuit affirmed an injunction blocking the hire under the 'inevitable disclosure' doctrine: he could not perform the new job without inevitably drawing on secrets he could not un-know. The doctrine remains fiercely contested — California rejects it outright as a backdoor non-compete — but Redmond made it a fixture of trade-secret law.",
  },
};

const master: MasterModule = {
  chronoIndex: 21,
  precedent: {
    id: "pepsico-redmond",
    title: "The Inevitable-Disclosure Rule",
    era: ERA,
    baseline: false,
    ...AS("trade-secret"),
    plainText:
      "An executive who holds a rival's strategic secrets cannot simply un-know them. When a departing insider takes a near-identical role at a direct competitor, disclosure of the old employer's secrets is inevitable, and the move can be enjoined — even with no files proven taken. INFRINGES.",
    authenticText:
      "A former employee may be enjoined from a new position where, by the nature of the overlapping responsibilities, they could not perform it without inevitably relying on the former employer's trade secrets. Threatened misappropriation is actionable; a demonstrably dissimilar role, an effective screen, or merely general skill defeats the inference.",
    realCase: "PepsiCo, Inc. v. Redmond (1995)",
    year: 1995,
    realQuote: "He could not help but rely on PepsiCo's trade secrets as he did his new job.",
  },
  level: {
    id: "L27",
    title: "The Inevitable-Disclosure Rule",
    era: ERA,
    ...AS("trade-secret"),
    workingPrecedentId: "pepsico-redmond",
    canonizes: "pepsico-redmond",
    synopses,
    boss,
  },
};

export default master;
