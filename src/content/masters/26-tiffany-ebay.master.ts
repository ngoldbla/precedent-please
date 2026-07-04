/**
 * Master 26 — The Marketplace Rule (boss: Tiffany (NJ) Inc. v. eBay Inc., 2010).
 *
 * Regime: TRADEMARK. Doctrine taught: an online marketplace is not on the hook for the
 * counterfeits its third-party sellers list just because it *knows, in general, that
 * fakes get sold there*. Contributory liability turns on SPECIFIC knowledge of PARTICULAR
 * infringing listings that the platform then does nothing about. A marketplace that pulls
 * listings when it is told which ones are fake escapes; a platform that is handed the
 * specific listings and shrugs is liable in its own right.
 *
 * Skeleton (per docs/CASE_FACTORY.md §3a, checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip → baseline INFRINGES, flip `tiffany-ebay` → DISMISS
 *    (a marketplace blamed for third-party fakes on generalized knowledge alone).
 *  - COUNTER-EXAMPLE → baseline INFRINGES, no flip (specific knowledge of particular
 *    listings, ignored → the platform is contributorily liable).
 *  - DEFENSE → baseline FAIR_USE, no flip (a genuine reseller / a platform doing it right).
 *  - THRESHOLD gate → baseline DISMISS, no flip (all six trademark DISMISS gates rotated).
 *  - MIS-CITATION → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * This master OMITS `baselinePrecedents` — the trademark baseline grammar (TM-CONFUSION and the
 * six gate pages) already ships from master 22; here they are referenced by string id only.
 *
 * Grounded only in case-studies/json/07-tiffany-inc-v-ebay-inc.json.
 */

import type { Case, FactorChip, MasterModule } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "2010s" as const;
const YEAR = 2237;

// --- Evidence chips ------------------------------------------------------------------
// One shared builder; each case picks a preset of booleans and overrides what differs
// (docs/CASE_FACTORY.md §3a, the cross-IP analogue of the copyright `F` presets).

interface ChipVals {
  counterfeits: boolean;
  specificNotice: boolean;
  ignored: boolean;
  confusion: boolean;
  takedown: boolean;
  genuine: boolean;
}

const makeChips = (v: ChipVals): FactorChip[] => [
  mkChip("tm.counterfeits", "Fakes actually sold through it?", "Counterfeits present on the platform", "favors-liability", v.counterfeits),
  mkChip("tm.specific-notice", "Told exactly which listings are fake?", "Specific knowledge of particular listings", "favors-liability", v.specificNotice),
  mkChip("tm.willful-blindness", "Ignored the flagged listings?", "Willful blindness to identified fakes", "favors-liability", v.ignored),
  mkChip("tm.confusion", "Buyers took the fakes for the real brand?", "Confusion as to source", "favors-liability", v.confusion),
  mkChip("tm.takedown", "Pulls listings once it is notified?", "Notice-and-takedown response", "favors-defense", v.takedown),
  mkChip("tm.genuine", "Genuine goods, honestly named?", "Genuine goods / nominative naming", "favors-defense", v.genuine),
];

/** Generalized knowledge only: fakes exist on the platform, but it removes what it's told about. */
const generalOnly: ChipVals = { counterfeits: true, specificNotice: false, ignored: false, confusion: true, takedown: true, genuine: false };
/** Specific knowledge, ignored: handed the particular listings and does nothing. */
const willful: ChipVals = { counterfeits: true, specificNotice: true, ignored: true, confusion: true, takedown: false, genuine: false };
/** A clean actor: genuine goods truthfully named, or a platform policing exactly as required. */
const genuineTrade: ChipVals = { counterfeits: false, specificNotice: false, ignored: false, confusion: false, takedown: true, genuine: true };

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) --------

/**
 * A marketplace blamed for third-party fakes on GENERALIZED knowledge alone: INFRINGES under the
 * old "you knew fakes were sold, so you're on the hook" reflex, DISMISS once the Marketplace Rule
 * is in force (no specific knowledge of particular listings → no contributory liability).
 */
const doctrine = {
  ...clean,
  ...AS("trademark"),
  controllingPrecedentId: "tiffany-ebay",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "tiffany-ebay", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
  decisiveFactorKeys: ["tm.specific-notice", "tm.takedown"],
} satisfies Partial<Case>;

/** Specific knowledge of particular listings, ignored: the platform is liable in its own right. */
const meritsWillful = {
  ...clean,
  ...AS("trademark"),
  controllingPrecedentId: "TM-CONFUSION",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
  decisiveFactorKeys: ["tm.specific-notice", "tm.willful-blindness"],
} satisfies Partial<Case>;

/** A genuine reseller / a platform doing everything right → a defense controls: FAIR_USE. */
const defense = {
  ...clean,
  ...AS("trademark"),
  controllingPrecedentId: "TM-CONFUSION",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
  decisiveFactorKeys: ["tm.genuine", "tm.takedown"],
} satisfies Partial<Case>;

/** As `defense`, but the Marketplace Rule itself is what clears a properly-policing platform. */
const defenseByRule = {
  ...clean,
  ...AS("trademark"),
  controllingPrecedentId: "tiffany-ebay",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
  decisiveFactorKeys: ["tm.takedown", "tm.specific-notice"],
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — one fictional marketplace, "BiddrBazaar", opposite stamps ======
  {
    id: "L26-S1",
    caption: "Lumière & Co. v. BiddrBazaar",
    era: ERA,
    year: YEAR,
    summary:
      "The jeweler Lumière proves that fakes of its pieces get hawked on BiddrBazaar and demands the platform be held liable for all of it. But BiddrBazaar removes every listing Lumière actually points to — the brand just never sends the specific ones.",
    works: {
      original: { title: "LUMIÈRE & CO.", kind: "logo", caption: "Famous jeweler's mark", year: 2221 },
      accused: { title: "BiddrBazaar listings", kind: "book", caption: "Third-party listings on the marketplace", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Lumière & Co.", "TM-2221-104", 2221),
    claim: { text: "Lumière argues that because BiddrBazaar 'knows fakes are sold there,' it 'facilitates the whole trade' and must pay — but general awareness is not knowledge of any particular listing the platform ignored." },
    ...doctrine,
  },
  {
    id: "L26-S2",
    caption: "Lumière & Co. v. BiddrBazaar (Second Suit)",
    era: ERA,
    year: YEAR,
    summary:
      "This time Lumière hands BiddrBazaar a dossier of 400 specific listing numbers, all confirmed counterfeit. BiddrBazaar leaves every one live for months and keeps the fees. It had the particular listings and did nothing.",
    works: {
      original: { title: "LUMIÈRE & CO.", kind: "logo", caption: "Famous jeweler's mark", year: 2221 },
      accused: { title: "400 flagged listings", kind: "book", caption: "Specific fakes the platform left up", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Lumière & Co.", "TM-2221-104", 2221),
    claim: { text: "BiddrBazaar was handed 400 confirmed counterfeit listings by number and left them all live for months. Specific knowledge, ignored — that is contributory infringement." },
    ...meritsWillful,
  },

  // === ON-DOCTRINE — a marketplace blamed on generalized knowledge → DISMISS ==========
  {
    id: "L26-S3",
    caption: "Aurelian Watches v. ShelfSwarm",
    era: ERA,
    year: YEAR,
    summary:
      "Aurelian's survey finds that most 'Aurelian' watches on ShelfSwarm are fakes and sues the platform wholesale. ShelfSwarm pulls any listing Aurelian reports within a day — Aurelian simply wants the platform to police the rest itself.",
    works: {
      original: { title: "AURELIAN", kind: "logo", caption: "Luxury watch mark", year: 2219 },
      accused: { title: "ShelfSwarm marketplace", kind: "code", caption: "A third-party selling platform", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Aurelian Watches", "TM-2219-208", 2219),
    claim: { text: "Aurelian says the survey proves ShelfSwarm 'knows,' so it must be liable — but a generalized statistic is not knowledge of the specific listings the platform failed to remove." },
    ...doctrine,
  },
  {
    id: "L26-S4",
    caption: "Marchetti Leather v. TrinketTrove",
    era: ERA,
    year: YEAR,
    summary:
      "Marchetti demands TrinketTrove proactively screen every bag listed under its name. TrinketTrove runs a report-and-remove program and takes down what Marchetti flags — but refuses to become the brand's unpaid full-time inspector.",
    works: {
      original: { title: "MARCHETTI", kind: "logo", caption: "Leather-goods maker's mark", year: 2218 },
      accused: { title: "TrinketTrove listings", kind: "book", caption: "Third-party bag listings", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Marchetti Leather", "TM-2218-441", 2218),
    claim: { text: "Marchetti insists the platform must pre-screen all listings on pain of liability — but the law does not conscript a marketplace to police the whole trade off generalized suspicion." },
    ...doctrine,
  },
  {
    id: "L26-S5",
    caption: "Belvoir Silver v. VendVault",
    era: ERA,
    year: YEAR,
    summary:
      "Belvoir sues VendVault because 'everyone knows' knockoff Belvoir flatware moves there. VendVault removes reported listings and bans repeat forgers, but Belvoir never supplies the particular listings it wants gone.",
    works: {
      original: { title: "BELVOIR", kind: "logo", caption: "Silversmith's hallmark", year: 2220 },
      accused: { title: "VendVault storefronts", kind: "book", caption: "Third-party seller storefronts", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Belvoir Silver", "TM-2220-330", 2220),
    claim: { text: "Belvoir leans on 'everyone knows' — but common knowledge that some fakes exist is exactly the generalized awareness that does not create contributory liability." },
    ...doctrine,
  },
  {
    id: "L26-S6",
    caption: "Solstice Jewels v. HawkHub",
    era: ERA,
    year: YEAR,
    summary:
      "Solstice's letter tells HawkHub that counterfeits 'are rampant' on the site and demands damages for all of them. HawkHub asks for the specific listing IDs; Solstice sends a demand for money instead and sues.",
    works: {
      original: { title: "SOLSTICE", kind: "logo", caption: "Fine-jewelry mark", year: 2217 },
      accused: { title: "HawkHub platform", kind: "code", caption: "An online auction platform", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Solstice Jewels", "TM-2217-556", 2217),
    claim: { text: "Solstice calls the fakes 'rampant' but won't identify a single listing — a demand built on rumor, not on specific listings the platform ignored." },
    ...doctrine,
  },
  {
    id: "L26-S7",
    caption: "Verreaux Crystal v. StallStream",
    era: ERA,
    year: YEAR,
    summary:
      "Verreaux insists StallStream is liable the moment a fake goblet appears anywhere on its feed. StallStream honors every takedown notice within hours; Verreaux argues the mere existence of fakes is enough.",
    works: {
      original: { title: "VERREAUX", kind: "logo", caption: "Crystal house mark", year: 2216 },
      accused: { title: "StallStream feed", kind: "code", caption: "A live-listing marketplace feed", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Verreaux Crystal", "TM-2216-119", 2216),
    claim: { text: "Verreaux says any fake, anywhere, makes the platform liable — but hosting a marketplace where some fakes appear is not contributory infringement without specific, ignored notice." },
    ...doctrine,
  },
  {
    id: "L26-S8",
    caption: "Havelock Pens v. CartCove",
    era: ERA,
    year: YEAR,
    summary:
      "Havelock demands CartCove be enjoined for the counterfeit pens 'that must be there somewhere.' CartCove removes each listing Havelock names — but Havelock supplies only a total count, never the listings themselves.",
    works: {
      original: { title: "HAVELOCK", kind: "logo", caption: "Fountain-pen maker's mark", year: 2215 },
      accused: { title: "CartCove listings", kind: "book", caption: "Third-party pen listings", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Havelock Pens", "TM-2215-770", 2215),
    claim: { text: "Havelock sues over fakes 'that must be there somewhere' — an estimate, not a set of identified listings the platform declined to pull." },
    ...doctrine,
  },
  {
    id: "L26-S9",
    caption: "Cendrine Parfums v. MarketMoot",
    era: ERA,
    year: YEAR,
    summary:
      "Cendrine sues MarketMoot for the diverted and faked bottles across its site. MarketMoot maintains a rights-owner takedown portal and acts on every report; Cendrine wants blanket liability for the category.",
    works: {
      original: { title: "CENDRINE", kind: "logo", caption: "Perfume house mark", year: 2214 },
      accused: { title: "MarketMoot portal", kind: "code", caption: "A marketplace with a takedown portal", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Cendrine Parfums", "TM-2214-882", 2214),
    claim: { text: "Cendrine wants the whole fragrance category on MarketMoot declared the platform's fault — but a working takedown portal answering specific notices defeats contributory liability." },
    ...doctrine,
  },
  {
    id: "L26-S10",
    caption: "Ondine Jewelers v. LotLagoon",
    era: ERA,
    year: YEAR,
    summary:
      "Ondine's expert testifies that fakes 'certainly circulate' on LotLagoon and asks for damages on the lot. LotLagoon removes flagged listings the same day; Ondine offers no flagged listings, only the expert's inference.",
    works: {
      original: { title: "ONDINE", kind: "logo", caption: "Jeweler's mark", year: 2213 },
      accused: { title: "LotLagoon auctions", kind: "book", caption: "Third-party auction lots", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Ondine Jewelers", "TM-2213-114", 2213),
    claim: { text: "Ondine's expert infers fakes 'certainly circulate' — inference about the category, not knowledge of particular listings the platform left standing." },
    ...doctrine,
  },
  {
    id: "L26-S11",
    caption: "Castellane Timepieces v. GavelGrove",
    era: ERA,
    year: YEAR,
    summary:
      "Castellane sues GavelGrove for hosting any 'Castellane' watch it did not itself sell. GavelGrove pulls reported fakes and suspends offenders; Castellane treats the platform as guarantor of every third-party listing.",
    works: {
      original: { title: "CASTELLANE", kind: "logo", caption: "Watchmaker's mark", year: 2212 },
      accused: { title: "GavelGrove auctions", kind: "book", caption: "Third-party watch auctions", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Castellane Timepieces", "TM-2212-208", 2212),
    claim: { text: "Castellane wants the platform to guarantee every listing it did not itself sell — but a marketplace is not the insurer of its sellers absent specific, ignored notice." },
    ...doctrine,
  },
  {
    id: "L26-S12",
    caption: "Thorncrest House v. BarterBarn",
    era: ERA,
    year: YEAR,
    summary:
      "Thorncrest demands BarterBarn pay for the fakes its own advertising 'inevitably attracts.' BarterBarn removes each identified counterfeit; Thorncrest argues that advertising the brand name at all makes the platform complicit.",
    works: {
      original: { title: "THORNCREST", kind: "logo", caption: "Luxury house mark", year: 2211 },
      accused: { title: "BarterBarn ads", kind: "film", caption: "Platform ads naming the brand", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Thorncrest House", "TM-2211-330", 2211),
    claim: { text: "Thorncrest says advertising the brand name at all makes BarterBarn complicit — but truthfully advertising that genuine goods can be found, while honoring notices, is not contributory infringement." },
    ...doctrine,
  },
  {
    id: "L26-S13",
    caption: "Pavonine Silks v. RelistRealm",
    era: ERA,
    year: YEAR,
    summary:
      "Pavonine sues RelistRealm because knockoff scarves 'keep reappearing.' RelistRealm removes each one Pavonine reports the day it is reported; Pavonine wants the platform liable for the reappearances it never flags.",
    works: {
      original: { title: "PAVONINE", kind: "logo", caption: "Silk house mark", year: 2210 },
      accused: { title: "RelistRealm listings", kind: "book", caption: "Third-party scarf listings", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Pavonine Silks", "TM-2210-441", 2210),
    claim: { text: "Pavonine complains that fakes 'keep reappearing,' yet reports only some — the platform cannot be liable for listings it was never specifically told about." },
    ...doctrine,
  },
  {
    id: "L26-S14",
    caption: "Lumière & Co. v. ForageFair",
    era: ERA,
    year: YEAR,
    summary:
      "Lumière argues ForageFair's search box, which suggests 'Lumière,' proves the platform courts counterfeiters. ForageFair removes reported fakes promptly; the suggestion merely reflects that genuine Lumière is also sold there.",
    works: {
      original: { title: "LUMIÈRE & CO.", kind: "logo", caption: "Famous jeweler's mark", year: 2221 },
      accused: { title: "ForageFair search", kind: "code", caption: "A marketplace search feature", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Lumière & Co.", "TM-2221-104", 2221),
    claim: { text: "Lumière says an autocomplete of its name is proof of complicity — but suggesting a brand that is genuinely sold on the platform is not specific knowledge of any infringing listing." },
    ...doctrine,
  },
  {
    id: "L26-S15",
    caption: "Aurelian Watches v. PostPlaza",
    era: ERA,
    year: YEAR,
    summary:
      "Aurelian wants PostPlaza liable because a rival brand's fakes also pass through it. PostPlaza acts on every notice it receives; Aurelian's theory is that a busy marketplace is guilty by its very traffic.",
    works: {
      original: { title: "AURELIAN", kind: "logo", caption: "Luxury watch mark", year: 2219 },
      accused: { title: "PostPlaza platform", kind: "code", caption: "A high-volume marketplace", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Aurelian Watches", "TM-2219-208", 2219),
    claim: { text: "Aurelian's theory is guilt-by-volume — but a marketplace's size is not knowledge of particular listings, and it is not liable for fakes it was never told to remove." },
    ...doctrine,
  },
  {
    id: "L26-S16",
    caption: "Marchetti Leather v. TagTown",
    era: ERA,
    year: YEAR,
    summary:
      "Marchetti sues TagTown for the counterfeits 'a platform this big surely hosts.' TagTown removes reported fakes within hours and offers Marchetti direct portal access, which the brand declines to use.",
    works: {
      original: { title: "MARCHETTI", kind: "logo", caption: "Leather-goods maker's mark", year: 2218 },
      accused: { title: "TagTown storefronts", kind: "book", caption: "Third-party storefronts", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Marchetti Leather", "TM-2218-441", 2218),
    claim: { text: "Marchetti declines the very tools that would identify the fakes, then sues over its own inference — a generalized guess is not the specific notice liability requires." },
    ...doctrine,
  },
  {
    id: "L26-S17",
    caption: "Belvoir Silver v. SwapSquare",
    era: ERA,
    year: YEAR,
    summary:
      "Belvoir demands SwapSquare be liable for every 'Belvoir-style' listing. SwapSquare removes genuine counterfeits when reported, but 'Belvoir-style' sweeps in lawful lookalikes the brand cannot claim.",
    works: {
      original: { title: "BELVOIR", kind: "logo", caption: "Silversmith's hallmark", year: 2220 },
      accused: { title: "SwapSquare listings", kind: "book", caption: "Third-party flatware listings", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Belvoir Silver", "TM-2220-330", 2220),
    claim: { text: "Belvoir sweeps 'Belvoir-style' lookalikes into its demand without naming the counterfeits — generalized, over-broad suspicion, not identified listings the platform ignored." },
    ...doctrine,
  },
  {
    id: "L26-S18",
    caption: "Solstice Jewels v. ClickCloister",
    era: ERA,
    year: YEAR,
    summary:
      "Solstice tells ClickCloister that counterfeits are 'a known problem industry-wide' and sues for it. ClickCloister honors takedown notices the same day; Solstice cites only industry reports, never a ClickCloister listing.",
    works: {
      original: { title: "SOLSTICE", kind: "logo", caption: "Fine-jewelry mark", year: 2217 },
      accused: { title: "ClickCloister platform", kind: "code", caption: "A curated marketplace", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Solstice Jewels", "TM-2217-556", 2217),
    claim: { text: "Solstice cites an industry-wide problem, not a ClickCloister listing — generalized knowledge of the trade is not specific knowledge of a listing this platform ignored." },
    ...doctrine,
  },
  {
    id: "L26-S19",
    caption: "Verreaux Crystal v. HaggleHaven",
    era: ERA,
    year: YEAR,
    summary:
      "Verreaux insists HaggleHaven is liable because fakes 'obviously' fund its fees. HaggleHaven removes reported counterfeits and refunds duped buyers; Verreaux equates earning fees with underwriting the fraud.",
    works: {
      original: { title: "VERREAUX", kind: "logo", caption: "Crystal house mark", year: 2216 },
      accused: { title: "HaggleHaven fees", kind: "form", caption: "The platform's fee structure", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Verreaux Crystal", "TM-2216-119", 2216),
    claim: { text: "Verreaux says earning fees on sales makes the platform an underwriter of fraud — but profiting from a lawful marketplace is not contributory infringement absent specific, ignored notice." },
    ...doctrine,
  },
  {
    id: "L26-S20",
    caption: "Havelock Pens v. DibsDepot",
    era: ERA,
    year: YEAR,
    summary:
      "Havelock demands DibsDepot be liable for the counterfeits its recommendation engine 'might surface.' DibsDepot removes reported fakes promptly; Havelock never identifies a single recommended counterfeit listing.",
    works: {
      original: { title: "HAVELOCK", kind: "logo", caption: "Fountain-pen maker's mark", year: 2215 },
      accused: { title: "DibsDepot recommender", kind: "code", caption: "A listing recommendation engine", year: 2237 },
    },
    factorChips: makeChips(generalOnly),
    registration: reg("Havelock Pens", "TM-2215-770", 2215),
    claim: { text: "Havelock speculates the recommender 'might surface' fakes — a hypothetical, not a particular listing the platform was told about and left up." },
    ...doctrine,
  },

  // === COUNTER-EXAMPLES — specific knowledge, ignored → the platform INFRINGES =========
  {
    id: "L26-S21",
    caption: "Aurelian Watches v. GrifterGate",
    era: ERA,
    year: YEAR,
    summary:
      "Aurelian sends GrifterGate a weekly list of confirmed counterfeit listing IDs. GrifterGate reads them, files them, and leaves every one live because the fees are good. Specific knowledge, deliberately ignored.",
    works: {
      original: { title: "AURELIAN", kind: "logo", caption: "Luxury watch mark", year: 2219 },
      accused: { title: "GrifterGate listings", kind: "book", caption: "Flagged fakes left live for profit", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Aurelian Watches", "TM-2219-208", 2219),
    claim: { text: "GrifterGate receives the exact listing IDs every week and leaves them live for the fees. Specific knowledge it chose to ignore — contributory infringement." },
    ...meritsWillful,
  },
  {
    id: "L26-S22",
    caption: "Marchetti Leather v. FauxFront",
    era: ERA,
    year: YEAR,
    summary:
      "Marchetti's notices name each counterfeit seller and listing on FauxFront. FauxFront acknowledges receipt, then quietly reinstates the sellers under new handles it helps them create. It is steering the fraud, not hosting it.",
    works: {
      original: { title: "MARCHETTI", kind: "logo", caption: "Leather-goods maker's mark", year: 2218 },
      accused: { title: "FauxFront reinstatements", kind: "book", caption: "Banned forgers restored by the platform", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Marchetti Leather", "TM-2218-441", 2218),
    claim: { text: "FauxFront is handed each seller and listing, then helps the banned forgers return under new handles. Knowing, active facilitation — the platform infringes." },
    ...meritsWillful,
  },
  {
    id: "L26-S23",
    caption: "Belvoir Silver v. KnowinglyKart",
    era: ERA,
    year: YEAR,
    summary:
      "Belvoir gives KnowinglyKart signed lab reports proving specific listings are counterfeit. KnowinglyKart's own staff email calls them 'obvious fakes' — and leaves them up. Actual knowledge, in writing, ignored.",
    works: {
      original: { title: "BELVOIR", kind: "logo", caption: "Silversmith's hallmark", year: 2220 },
      accused: { title: "KnowinglyKart listings", kind: "book", caption: "Lab-confirmed fakes left standing", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Belvoir Silver", "TM-2220-330", 2220),
    claim: { text: "KnowinglyKart's own staff call the listings 'obvious fakes' in writing and leave them up. Specific, admitted knowledge, ignored — the platform is liable." },
    ...meritsWillful,
  },
  {
    id: "L26-S24",
    caption: "Solstice Jewels v. BlindBid",
    era: ERA,
    year: YEAR,
    summary:
      "Solstice flags a ring of sellers by ID; BlindBid instructs staff to stop opening the notices so it can claim it 'never knew.' Deliberately contrived ignorance of specific, identified listings.",
    works: {
      original: { title: "SOLSTICE", kind: "logo", caption: "Fine-jewelry mark", year: 2217 },
      accused: { title: "BlindBid inbox", kind: "code", caption: "Unopened notices, by design", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Solstice Jewels", "TM-2217-556", 2217),
    claim: { text: "BlindBid told its staff to stop reading the notices so it could plead ignorance. Willful blindness to specific listings is treated as knowledge — the platform infringes." },
    ...meritsWillful,
  },
  {
    id: "L26-S25",
    caption: "Verreaux Crystal v. ProfitPurl",
    era: ERA,
    year: YEAR,
    summary:
      "ProfitPurl's dashboard flags the counterfeit listings itself and routes the fees to the platform. Managers see the flags, see the fakes, and disable the takedown button to keep the volume up.",
    works: {
      original: { title: "VERREAUX", kind: "logo", caption: "Crystal house mark", year: 2216 },
      accused: { title: "ProfitPurl dashboard", kind: "code", caption: "Self-flagged fakes left live", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Verreaux Crystal", "TM-2216-119", 2216),
    claim: { text: "ProfitPurl's own system identifies the fakes and its managers disable the takedown button to keep the fees flowing. Specific knowledge, deliberately unacted-on — liable." },
    ...meritsWillful,
  },
  {
    id: "L26-S26",
    caption: "Havelock Pens v. ScamStall",
    era: ERA,
    year: YEAR,
    summary:
      "Havelock names each counterfeit Havelock pen listing and ScamStall confirms them, then bumps the same listings to the top of search for a premium placement fee. Knowing promotion of identified fakes.",
    works: {
      original: { title: "HAVELOCK", kind: "logo", caption: "Fountain-pen maker's mark", year: 2215 },
      accused: { title: "ScamStall placements", kind: "code", caption: "Confirmed fakes promoted for a fee", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Havelock Pens", "TM-2215-770", 2215),
    claim: { text: "ScamStall confirms the identified fakes, then sells them premium placement at the top of search. Knowing promotion of specific listings — the platform infringes." },
    ...meritsWillful,
  },

  // === DEFENSE — a genuine reseller / a platform doing it right → FAIR_USE =============
  {
    id: "L26-S27",
    caption: "Lumière & Co. v. Truevault Resale",
    era: ERA,
    year: YEAR,
    summary:
      "Truevault buys authenticated, pre-owned Lumière pieces and resells them, truthfully advertised as 'genuine Lumière, pre-owned.' Real goods, honestly named — the first-sale doctrine protects the resale.",
    works: {
      original: { title: "LUMIÈRE & CO.", kind: "logo", caption: "Famous jeweler's mark", year: 2221 },
      accused: { title: "Truevault listing", kind: "book", caption: "A truthful resale of genuine pieces", year: 2237 },
    },
    factorChips: makeChips(genuineTrade),
    registration: reg("Lumière & Co.", "TM-2221-104", 2221),
    claim: { text: "Lumière says any use of its name to resell is infringement — but truthfully naming genuine, authenticated goods you lawfully resell is nominative fair use." },
    ...defense,
  },
  {
    id: "L26-S28",
    caption: "Aurelian Watches v. Certified Second-Hand",
    era: ERA,
    year: YEAR,
    summary:
      "Certified Second-Hand authenticates every Aurelian watch in-house, publishes the serials, and names the brand only to describe what it genuinely sells. No fakes, honest naming.",
    works: {
      original: { title: "AURELIAN", kind: "logo", caption: "Luxury watch mark", year: 2219 },
      accused: { title: "Certified listing", kind: "book", caption: "Authenticated genuine resale", year: 2237 },
    },
    factorChips: makeChips(genuineTrade),
    registration: reg("Aurelian Watches", "TM-2219-208", 2219),
    claim: { text: "Aurelian objects to any resale under its name — but a reseller of authenticated genuine watches may truthfully name the brand it sells. Nominative fair use." },
    ...defense,
  },
  {
    id: "L26-S29",
    caption: "Marchetti Leather v. GuidePost Reviews",
    era: ERA,
    year: YEAR,
    summary:
      "GuidePost's buyer's guide names Marchetti to compare its bags with rivals on price and quality. It sells nothing; it names the brand to inform readers. Classic nominative reference.",
    works: {
      original: { title: "MARCHETTI", kind: "logo", caption: "Leather-goods maker's mark", year: 2218 },
      accused: { title: "GuidePost guide", kind: "book", caption: "A comparison guide naming the brand", year: 2237 },
    },
    factorChips: makeChips(genuineTrade),
    registration: reg("Marchetti Leather", "TM-2218-441", 2218),
    claim: { text: "Marchetti calls the guide 'unauthorized use of our name' — but naming a brand to compare and inform, selling nothing, is nominative fair use." },
    ...defense,
  },
  {
    id: "L26-S30",
    caption: "Belvoir Silver v. CleanFrame Market",
    era: ERA,
    year: YEAR,
    summary:
      "CleanFrame runs a marketplace, but it authenticates every 'Belvoir' listing before it goes live, removes anything questionable, and has never hosted a confirmed fake. A platform policing exactly as the law asks.",
    works: {
      original: { title: "BELVOIR", kind: "logo", caption: "Silversmith's hallmark", year: 2220 },
      accused: { title: "CleanFrame program", kind: "code", caption: "A pre-vetting authentication program", year: 2237 },
    },
    factorChips: makeChips(genuineTrade),
    registration: reg("Belvoir Silver", "TM-2220-330", 2220),
    claim: { text: "Belvoir sues on principle, but CleanFrame pre-vets listings and hosts no confirmed fakes — a platform doing everything the Marketplace Rule requires is not liable." },
    ...defenseByRule,
  },
  {
    id: "L26-S31",
    caption: "Solstice Jewels v. HonestHold Escrow",
    era: ERA,
    year: YEAR,
    summary:
      "HonestHold is an escrow service that names Solstice only to describe which genuine pieces it will hold in trust for buyers. It never lists goods and removes any transaction a rights owner flags.",
    works: {
      original: { title: "SOLSTICE", kind: "logo", caption: "Fine-jewelry mark", year: 2217 },
      accused: { title: "HonestHold terms", kind: "book", caption: "Escrow terms naming genuine goods", year: 2237 },
    },
    factorChips: makeChips(genuineTrade),
    registration: reg("Solstice Jewels", "TM-2217-556", 2217),
    claim: { text: "Solstice says the escrow's use of its name is infringement — but naming a brand to describe genuine goods held in trust, while honoring flags, is nominative and non-infringing." },
    ...defense,
  },
  {
    id: "L26-S32",
    caption: "Verreaux Crystal v. Vetted Vitrine",
    era: ERA,
    year: YEAR,
    summary:
      "Vetted Vitrine authenticates each Verreaux piece against factory records before listing, publishes provenance, and pulls anything a rights owner questions. It has hosted no counterfeits.",
    works: {
      original: { title: "VERREAUX", kind: "logo", caption: "Crystal house mark", year: 2216 },
      accused: { title: "Vetted Vitrine program", kind: "code", caption: "A provenance-verifying platform", year: 2237 },
    },
    factorChips: makeChips(genuineTrade),
    registration: reg("Verreaux Crystal", "TM-2216-119", 2216),
    claim: { text: "Verreaux presses on, but Vetted Vitrine verifies provenance and hosts no fakes — a marketplace meeting its duty under the Marketplace Rule is in the clear." },
    ...defenseByRule,
  },
  {
    id: "L26-S33",
    caption: "Havelock Pens v. Repair & Restore Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Repair & Restore services customers' own genuine Havelock pens and says so plainly. It names the brand to describe the repair service, not to sell any pen at all.",
    works: {
      original: { title: "HAVELOCK", kind: "logo", caption: "Fountain-pen maker's mark", year: 2215 },
      accused: { title: "Repair & Restore ad", kind: "book", caption: "A service naming compatible pens", year: 2237 },
    },
    factorChips: makeChips(genuineTrade),
    registration: reg("Havelock Pens", "TM-2215-770", 2215),
    claim: { text: "Havelock says naming the brand in a repair ad is infringement — but truthfully naming the brand a service works on is nominative fair use." },
    ...defense,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ===========================
  // Protectability — generic / functional, not a protectable mark.
  {
    id: "L26-S34",
    caption: "Genero Goods v. PlainMarket",
    era: ERA,
    year: YEAR,
    summary:
      "Genero claims the exclusive right to the word 'MARKETPLACE' and sues a platform for using it. But 'marketplace' is the generic name of the thing itself — free to all.",
    works: {
      original: { title: "MARKETPLACE", kind: "logo", caption: "A generic term, claimed as a mark", year: 2234 },
      accused: { title: "PlainMarket use", kind: "logo", caption: "A rival truthfully using the word", year: 2237 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    copyrightable: false,
    registration: reg("Genero Goods", "TM-2234-100", 2234),
    claim: { text: "Genero sues over the generic word 'MARKETPLACE.' A generic term for the thing itself is not a protectable mark. DISMISS." },
    controllingPrecedentId: "TM-DISTINCTIVE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L26-S35",
    caption: "Solstice Jewels v. FormFit Clasp Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Solstice asserts a mark in the plain functional shape of a box clasp and sues a supplier selling the same clasp. But a purely functional fastening mechanism carries no trademark rights.",
    works: {
      original: { title: "The box clasp", kind: "form", caption: "A functional fastener, claimed as a mark", year: 2233 },
      accused: { title: "FormFit clasp", kind: "form", caption: "The same off-the-shelf mechanism", year: 2237 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    copyrightable: false,
    registration: reg("Solstice Jewels", "TM-2233-330", 2233),
    claim: { text: "Solstice claims the plain functional box clasp as a mark — but a purely functional feature is unprotectable. No mark to enforce. DISMISS." },
    controllingPrecedentId: "TM-DISTINCTIVE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Abandonment / genericide — dropped from use.
  {
    id: "L26-S36",
    caption: "Revival House v. FreshList Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Revival sues on the 'Hearthstone' jewelry mark it stopped using decades ago and never resumed. A mark dropped from use, with no intent to return, is abandoned — free for the taking.",
    works: {
      original: { title: "HEARTHSTONE", kind: "logo", caption: "A mark shelved and never revived", year: 2205 },
      accused: { title: "FreshList Hearthstone", kind: "logo", caption: "A new user of the lapsed name", year: 2237 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    inPublicDomain: true,
    registration: reg("Revival House", "TM-2205-090", 2205),
    claim: { text: "Revival abandoned 'Hearthstone' decades ago and never resumed use. An abandoned mark confers no rights — anyone may adopt it now. DISMISS." },
    controllingPrecedentId: "TM-ABANDONMENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Ownership — broken chain of title.
  {
    id: "L26-S37",
    caption: "Aurelian Watches v. Prewitt",
    era: ERA,
    year: YEAR,
    summary:
      "Aurelian sues on the crown-and-gear mark — but its own paperwork shows it assigned that mark to another house two years ago. It no longer owns the right it sues on.",
    works: {
      original: { title: "AURELIAN crown", kind: "logo", caption: "A mark Aurelian already assigned away", year: 2219 },
      accused: { title: "Prewitt 'Aurelian'", kind: "logo", caption: "Prewitt's licensed use from the new owner", year: 2237 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    ownershipValid: false,
    registration: reg("Meridian Holdings (assignee)", "TM-2235-500", 2235),
    claim: { text: "Aurelian sues on the crown mark, yet its records show it assigned that mark to another house two years back. Broken chain of title — no standing. DISMISS." },
    controllingPrecedentId: "TM-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Priority / seniority — the rival used the mark first.
  {
    id: "L26-S38",
    caption: "Latecomer Luxe v. Elder Row Jewelers",
    era: ERA,
    year: YEAR,
    summary:
      "Latecomer registered the 'Elder Row' mark in 2235 and sues Elder Row Jewelers — but Elder Row has sold under that name since 2227. The plaintiff is the junior user.",
    works: {
      original: { title: "ELDER ROW (2235)", kind: "logo", caption: "Latecomer's later-adopted mark", year: 2235 },
      accused: { title: "Elder Row (since 2227)", kind: "logo", caption: "The senior user's earlier mark", year: 2227 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Latecomer Luxe", "TM-2235-448", 2235),
    claim: { text: "Latecomer adopted 'Elder Row' in 2235; the defendant has used it in commerce since 2227. First to use prevails — the plaintiff is junior. DISMISS." },
    controllingPrecedentId: "TM-SENIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L26-S39",
    caption: "Newmark Jewels v. Firstlight Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Newmark just filed for 'Firstlight' and sues the long-running Firstlight Co. — which has sold under the name since 2228. Filing later does not beat using first.",
    works: {
      original: { title: "FIRSTLIGHT (2236)", kind: "logo", caption: "Newmark's freshly filed mark", year: 2236 },
      accused: { title: "Firstlight (since 2228)", kind: "logo", caption: "The senior user's established mark", year: 2228 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Newmark Jewels", "TM-2236-771", 2236),
    claim: { text: "Newmark filed for 'Firstlight' in 2236; the defendant has sold under it since 2228. The senior user wins on priority — no claim for the junior. DISMISS." },
    controllingPrecedentId: "TM-SENIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Venue — really a copyright / patent gripe.
  {
    id: "L26-S40",
    caption: "Lumière & Co. v. Ripped Reels",
    era: ERA,
    year: YEAR,
    summary:
      "Lumière's real complaint is that a rival copied its product-photography catalogue image-for-image. A copied set of photographs is a copyright matter — the Trademark Division cannot hear it.",
    works: {
      original: { title: "Lumière catalogue", kind: "photo", caption: "A copied photographic catalogue", year: 2234 },
      accused: { title: "Ripped Reels catalogue", kind: "photo", caption: "A rival reusing the photographs", year: 2237 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("Lumière & Co.", "—", 2234),
    claim: { text: "Lumière says a rival copied its catalogue photographs image-for-image. Copied photographs are a copyright dispute — wrong division. DISMISS." },
    controllingPrecedentId: "TM-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L26-S41",
    caption: "Aurelian Watches v. Gearworks",
    era: ERA,
    year: YEAR,
    summary:
      "Aurelian's grievance is that a rival copied its patented anti-magnetic escapement mechanism. A functional invention is patent territory — not a trademark claim.",
    works: {
      original: { title: "Escapement", kind: "form", caption: "A functional watch mechanism", year: 2233 },
      accused: { title: "Gearworks escapement", kind: "form", caption: "A rival's like mechanism", year: 2237 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("Aurelian Watches", "—", 2233),
    claim: { text: "Aurelian says a rival copied its escapement mechanism. A functional invention is a patent matter — wrong division. DISMISS." },
    controllingPrecedentId: "TM-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Registration — forged / invalid certificate.
  {
    id: "L26-S42",
    caption: "Belvoir Silver v. Grabbit Resale",
    era: ERA,
    year: YEAR,
    summary:
      "Belvoir waves a registration certificate for the hallmark — but the seal is wrong and the serial format never issued from the Registry. Its proof of rights is forged.",
    works: {
      original: { title: "BELVOIR hallmark", kind: "logo", caption: "Allegedly registered 2220", year: 2220 },
      accused: { title: "Grabbit 'Belvoir'", kind: "logo", caption: "An accused use, 2237", year: 2237 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    registration: reg("Belvoir Silver", "TM-99-XX-000-000", 2220, false),
    claim: { text: "Belvoir's certificate bears a forged seal and an impossible serial format. Its proof of the mark is invalid on its face. DISMISS." },
    controllingPrecedentId: "TM-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L26-S43",
    caption: "Verreaux Crystal v. GrabBag Auctions",
    era: ERA,
    year: YEAR,
    summary:
      "Verreaux produces a registration dated a year the Registry was shuttered for its move — a certificate that could never have issued, bearing a null number. Forged on its face.",
    works: {
      original: { title: "VERREAUX mark", kind: "logo", caption: "Certificate dated an impossible year", year: 2231 },
      accused: { title: "GrabBag 'Verreaux'", kind: "logo", caption: "An accused use, 2237", year: 2237 },
    },
    factorChips: makeChips(willful),
    ...AS("trademark"),
    ...clean,
    registration: reg("Verreaux Crystal", "TM-0-000-000", 2231, false),
    claim: { text: "Verreaux's certificate is dated a year the Registry was closed and bears a null number. It could never have issued — forged. DISMISS." },
    controllingPrecedentId: "TM-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — a litigant cites the wrong rule; the engine grades the true one ==
  {
    id: "L26-S44",
    caption: "Marchetti Leather v. ShruggerShop",
    era: ERA,
    year: YEAR,
    summary:
      "ShruggerShop was handed the exact counterfeit listing IDs and left them live for a year. It waves the Marketplace Rule, insisting a platform 'is never liable for its sellers' — but that rule protects only platforms without specific, ignored knowledge.",
    works: {
      original: { title: "MARCHETTI", kind: "logo", caption: "Leather-goods maker's mark", year: 2218 },
      accused: { title: "ShruggerShop listings", kind: "book", caption: "Identified fakes left live for a year", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Marchetti Leather", "TM-2218-441", 2218),
    claim: {
      text: "ShruggerShop cites the Marketplace Rule to escape — but that rule shields only a platform lacking specific knowledge; here it had the exact listings and ignored them. Contributory infringement controls: INFRINGES.",
      citedPrecedentId: "tiffany-ebay",
      citedCorrectly: false,
    },
    ...meritsWillful,
  },
  {
    id: "L26-S45",
    caption: "Belvoir Silver v. Knockoff Kart",
    era: ERA,
    year: YEAR,
    summary:
      "Knockoff Kart sells counterfeit Belvoir flatware itself, in the exact hallmark, then cites the Abandonment Rule, insisting Belvoir 'went generic.' The mark is alive, famous, and being copied cold.",
    works: {
      original: { title: "BELVOIR", kind: "logo", caption: "Silversmith's hallmark", year: 2220 },
      accused: { title: "Kart 'Belvoir'", kind: "logo", caption: "A straight counterfeit hallmark", year: 2237 },
    },
    factorChips: makeChips(willful),
    registration: reg("Belvoir Silver", "TM-2220-330", 2220),
    claim: {
      text: "Knockoff Kart cites the Abandonment Rule to call the mark generic — but Belvoir is in active, famous use, and the Kart is a plain confusing copy sold by the defendant itself. Ordinary confusion controls: INFRINGES.",
      citedPrecedentId: "TM-ABANDONMENT",
      citedCorrectly: false,
    },
    ...meritsWillful,
  },
];

const boss: Case = {
  id: "L26-BOSS",
  caption: "Tiffany v. eBay",
  era: ERA,
  ...AS("trademark"),
  year: YEAR,
  summary:
    "A famous jeweler proves that most items sold under its name on the world's largest auction platform are counterfeit, and demands the platform be held liable for all of it. But the platform removes every listing the jeweler specifically reports through its notice program — the jeweler wants it to police the rest on its own.",
  works: {
    original: { title: "The Jeweler's Mark", kind: "logo", caption: "A world-famous luxury mark", year: 2214 },
    accused: { title: "The Auction Platform", kind: "code", caption: "A marketplace of third-party sellers", year: 2237 },
  },
  factorChips: makeChips(generalOnly),
  ...clean,
  registration: reg("Tiffany (NJ) Inc.", "TM-2214-001", 2214),
  claim: {
    text: "The jeweler insists that because the platform knows counterfeits are sold there generally, it is on the hook for the whole trade — but the platform acts on every specific listing it is told about, and generalized knowledge is not enough for contributory liability.",
  },
  controllingPrecedentId: "tiffany-ebay",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "tiffany-ebay", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
  isBoss: true,
  epilogue: {
    realCase: "Tiffany (NJ) Inc. v. eBay Inc. (2010)",
    text: "The Second Circuit held that eBay was not liable for contributory trademark infringement even though roughly three-quarters of the 'Tiffany' items on its site were counterfeit. Generalized knowledge that counterfeiting occurs on a marketplace is not enough; contributory liability under Inwood v. Ives requires specific knowledge of particular infringing listings that the platform then fails to act on. Because eBay removed listings through its VeRO notice-and-takedown program whenever Tiffany identified them, the burden of policing the marks stayed with the brand owner, not the platform. The ruling set the template for online-marketplace liability: knowing that fakes exist somewhere on your platform does not make you an infringer — ignoring the specific listings you are handed does.",
  },
};

const master: MasterModule = {
  chronoIndex: 20,
  precedent: {
    id: "tiffany-ebay",
    title: "The Marketplace Rule",
    era: ERA,
    baseline: false,
    ...AS("trademark"),
    plainText:
      "An online marketplace is not liable for the counterfeits its third-party sellers list just because it knows, in general, that fakes are sold there. Contributory liability needs SPECIFIC knowledge of particular infringing listings that the platform then does nothing about. A marketplace that removes listings once it is told which ones are fake is not on the hook; a platform handed the specific listings that shrugs is liable in its own right.",
    authenticText:
      "A service provider is contributorily liable for its third parties' trademark infringement only where it continues to supply its service to sellers it knows or has reason to know are infringing. Generalized knowledge that counterfeit goods are offered on the platform is insufficient; the plaintiff must show specific knowledge of individual infringing listings on which the provider failed to act. Willful blindness to identified listings is treated as such knowledge.",
    realCase: "Tiffany (NJ) Inc. v. eBay Inc. (2010)",
    year: 2010,
    realQuote:
      "For contributory trademark infringement liability to lie, a service provider must have more than a general knowledge or reason to know that its service is being used to sell counterfeit goods. — Sack, J.",
  },
  level: {
    id: "L26",
    title: "The Marketplace Rule",
    era: ERA,
    ...AS("trademark"),
    workingPrecedentId: "tiffany-ebay",
    canonizes: "tiffany-ebay",
    synopses,
    boss,
  },
};

export default master;
