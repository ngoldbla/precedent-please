/**
 * Master 16 — The Source-Identifier Line (boss: Jack Daniel's Properties v. VIP Products, 2023).
 *
 * Regime: TRADEMARK. Doctrine taught: a parody is not a free pass. When a mark is used as
 * a *source identifier* — a brand slapped on the defendant's own goods — the ordinary
 * likelihood-of-confusion test applies and the "it's just a joke" expressive shield falls
 * away. If shoppers are likely to think the brand owner stands behind it, it INFRINGES.
 * A genuinely expressive / nominative reference that does NOT brand the goods keeps its
 * shield and stays FAIR_USE.
 *
 * Skeleton (per docs/CASE_FACTORY.md §5, checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline FAIR_USE, flip `jack-daniels` → INFRINGES (parody sold as a brand).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (a plain knockoff — ordinary confusion).
 *  - DEFENSE           → baseline FAIR_USE, no flip (genuine nominative / expressive use).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six trademark DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded only in case-studies/json/08-jack-daniels-properties-v-vip-products.json.
 */

import type { Case, FactorChip, MasterModule } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "2020s" as const;
const YEAR = 2243;

// --- Evidence chips ------------------------------------------------------------------
// One shared builder; each case picks a preset of booleans and overrides what differs
// (docs/CASE_FACTORY.md §3, the cross-IP analogue of the copyright `F` presets).

interface ChipVals {
  sourceUse: boolean;
  similarity: boolean;
  proximity: boolean;
  confusion: boolean;
  strength: boolean;
  nominative: boolean;
}

const makeChips = (v: ChipVals): FactorChip[] => [
  mkChip("tm.source-use", "Used the mark as its own brand?", "Source-identifier use", "favors-liability", v.sourceUse),
  mkChip("tm.similarity", "Marks look or sound alike?", "Similarity of the marks", "favors-liability", v.similarity),
  mkChip("tm.proximity", "Same kind of goods?", "Proximity of the goods", "favors-liability", v.proximity),
  mkChip("tm.confusion", "Shoppers actually confused?", "Evidence of actual confusion", "favors-liability", v.confusion),
  mkChip("tm.strength", "A strong, famous mark?", "Strength of the mark", "favors-liability", v.strength),
  mkChip("tm.nominative", "Just naming or parodying it, not branding?", "Nominative / expressive use", "favors-defense", v.nominative),
];

/** A plain knockoff — everything points to confusion, nothing to expressive use. */
const confusing: ChipVals = { sourceUse: true, similarity: true, proximity: true, confusion: true, strength: true, nominative: false };
/** A parody sold AS A BRAND — expressive AND source-identifying, so the joke does not save it. */
const parodyBrand: ChipVals = { sourceUse: true, similarity: true, proximity: true, confusion: false, strength: true, nominative: true };
/** A genuine reference — names / comments on the mark without branding its own goods. */
const nominative: ChipVals = { sourceUse: false, similarity: true, proximity: false, confusion: false, strength: true, nominative: true };

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) --------

/** Parody used as a source identifier: FAIR_USE under the old parody shield, flips to INFRINGES once the Source-Identifier Line is in force. */
const doctrine = {
  ...clean,
  ...AS("trademark"),
  controllingPrecedentId: "jack-daniels",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "jack-daniels", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  decisiveFactorKeys: ["tm.source-use", "tm.nominative"],
} satisfies Partial<Case>;

/** A plain confusing knockoff — no parody, no expressive use. Ordinary confusion → INFRINGES. */
const meritsConfusing = {
  ...clean,
  ...AS("trademark"),
  controllingPrecedentId: "TM-CONFUSION",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
  decisiveFactorKeys: ["tm.similarity", "tm.confusion"],
} satisfies Partial<Case>;

/** A genuinely expressive / nominative reference, NOT used to brand the defendant's goods → FAIR_USE. */
const defense = {
  ...clean,
  ...AS("trademark"),
  controllingPrecedentId: "jack-daniels",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
  decisiveFactorKeys: ["tm.source-use", "tm.nominative"],
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — one famous whiskey mark, "Old Hollow", opposite stamps ========
  {
    id: "L22-S1",
    caption: "Old Hollow Distillery v. PupTipple Toys",
    era: ERA,
    year: YEAR,
    summary:
      "PupTipple sells a squeaky dog toy shaped exactly like the Old Hollow bottle — same silhouette, same black-and-amber label — relabeled 'Bad Beagle: 43% Slobber by Vol.' It is a joke. It is also PupTipple's own branded product on the shelf.",
    works: {
      original: { title: "OLD HOLLOW", kind: "logo", caption: "Famous whiskey bottle + label", year: 2238 },
      accused: { title: "Bad Beagle", kind: "sculpture", caption: "A squeaky toy sold as PupTipple's own line", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Old Hollow Distillery", "TM-2238-114", 2238),
    claim: { text: "PupTipple insists the toy is 'pure parody' and 'obviously a joke,' so trademark 'can't touch it' — but it is the brand on its own product." },
    ...doctrine,
  },
  {
    id: "L22-S2",
    caption: "Old Hollow Distillery v. Barrel & Bench",
    era: ERA,
    year: YEAR,
    summary:
      "A spirits reviewer names Old Hollow and shows its bottle in a blind taste-test column, then ranks it dead last. The distillery calls the write-up 'brand theft.' It is a review, not a brand.",
    works: {
      original: { title: "OLD HOLLOW", kind: "logo", caption: "Famous whiskey bottle + label", year: 2238 },
      accused: { title: "Barrel & Bench taste test", kind: "book", caption: "A review naming the brand to critique it", year: 2243 },
    },
    factorChips: makeChips(nominative),
    registration: reg("Old Hollow Distillery", "TM-2238-114", 2238),
    claim: { text: "Old Hollow says any mention of its name and bottle 'trades on our goodwill' — but a reviewer naming a brand to pan it is nominative use, not a source identifier." },
    ...defense,
  },

  // === ON-DOCTRINE — a parody product sold AS ITS OWN BRAND ==========================
  {
    id: "L22-S3",
    caption: "Copperhead Whiskey v. SnoutSniff Co.",
    era: ERA,
    year: YEAR,
    summary:
      "SnoutSniff's 'Copperhound' dog cologne comes in a mini Copperhead bottle with a coiled-puppy crest. Cute — and it is SnoutSniff's own labeled product, not a wink from across the room.",
    works: {
      original: { title: "COPPERHEAD", kind: "logo", caption: "Whiskey mark + snake crest", year: 2237 },
      accused: { title: "Copperhound cologne", kind: "form", caption: "A parody bottle sold as SnoutSniff's line", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Copperhead Whiskey", "TM-2237-208", 2237),
    claim: { text: "SnoutSniff argues 'it's a gag gift, everyone gets the joke,' so infringement 'doesn't apply' — but the gag is the brand of its own product." },
    ...doctrine,
  },
  {
    id: "L22-S4",
    caption: "Ridgeline Bourbon v. GagJar Novelties",
    era: ERA,
    year: YEAR,
    summary:
      "GagJar's 'Ridgeline Rover' squeaky toy copies the Ridgeline crest and mountain silhouette, swapping the tagline to 'Old No. Bone.' Sold under GagJar's own label as a shelf product.",
    works: {
      original: { title: "RIDGELINE", kind: "logo", caption: "Bourbon crest + mountain mark", year: 2236 },
      accused: { title: "Ridgeline Rover", kind: "sculpture", caption: "A parody chew toy, GagJar's own product", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Ridgeline Bourbon", "TM-2236-441", 2236),
    claim: { text: "GagJar says the parody 'speaks for itself' and 'no one thinks Ridgeline makes dog toys' — yet it stamped the joke on goods it sells as its own." },
    ...doctrine,
  },
  {
    id: "L22-S5",
    caption: "Black Gable Distillers v. Prank Pantry",
    era: ERA,
    year: YEAR,
    summary:
      "Prank Pantry's 'Black Labrador' flask-shaped chew toy apes Black Gable's gothic label and gable-roof mark. A joke — and Prank Pantry's own branded product on the rack.",
    works: {
      original: { title: "BLACK GABLE", kind: "logo", caption: "Gothic whiskey label + roof mark", year: 2235 },
      accused: { title: "Black Labrador", kind: "sculpture", caption: "A parody flask toy, Prank Pantry's line", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Black Gable Distillers", "TM-2235-330", 2235),
    claim: { text: "Prank Pantry pleads 'parody is protected speech, full stop' — but the speech is doubling as the brand on its own goods." },
    ...doctrine,
  },
  {
    id: "L22-S6",
    caption: "Ironwood Rye v. Wibble Goods",
    era: ERA,
    year: YEAR,
    summary:
      "Wibble sells 'Ironwoof Rye' dog treats in a tin mimicking Ironwood's hammered-metal label. Funny — and it is Wibble's own product line, marketed under that mark.",
    works: {
      original: { title: "IRONWOOD RYE", kind: "logo", caption: "Hammered-metal whiskey label", year: 2238 },
      accused: { title: "Ironwoof Rye treats", kind: "form", caption: "A parody treat tin, Wibble's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Ironwood Rye", "TM-2238-556", 2238),
    claim: { text: "Wibble insists 'consumers know it's a spoof,' so the mark is 'off-limits' to Ironwood — but the spoof is the source identifier on its own tin." },
    ...doctrine,
  },
  {
    id: "L22-S7",
    caption: "Silvercreek Distillery v. Mutt Merch",
    era: ERA,
    year: YEAR,
    summary:
      "Mutt Merch's 'Silvercreek Fetch' plush copies the Silvercreek ribbon-and-stream mark almost line for line. It is a plush toy — and Mutt Merch's own branded product.",
    works: {
      original: { title: "SILVERCREEK", kind: "logo", caption: "Ribbon + stream whiskey mark", year: 2237 },
      accused: { title: "Silvercreek Fetch", kind: "sculpture", caption: "A parody plush, Mutt Merch's own line", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Silvercreek Distillery", "TM-2237-770", 2237),
    claim: { text: "Mutt Merch says 'it's clearly a comedy plush' and thus 'immune' — but it uses the mark to sell its own goods." },
    ...doctrine,
  },
  {
    id: "L22-S8",
    caption: "Meridian Spirits v. Chuckle Crate",
    era: ERA,
    year: YEAR,
    summary:
      "Chuckle Crate's 'Meridiyawn' sleep-mask box copies the Meridian sunburst label and script. A pun — printed on the box as the product's own brand.",
    works: {
      original: { title: "MERIDIAN", kind: "logo", caption: "Sunburst whiskey label", year: 2236 },
      accused: { title: "Meridiyawn masks", kind: "form", caption: "A parody sleep mask, Chuckle Crate's brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Meridian Spirits", "TM-2236-119", 2236),
    claim: { text: "Chuckle Crate argues 'the whole point is that it's a joke,' so there's 'nothing to confuse' — but the joke is its own product's name." },
    ...doctrine,
  },
  {
    id: "L22-S9",
    caption: "Copperhead Whiskey v. Zesty Zoo",
    era: ERA,
    year: YEAR,
    summary:
      "Zesty Zoo bottles 'Copperhead Hot Sauce' in a shrunk-down whiskey bottle with the snake crest reworked as a chili pepper. Hot — and Zesty Zoo's own branded condiment.",
    works: {
      original: { title: "COPPERHEAD", kind: "logo", caption: "Whiskey mark + snake crest", year: 2237 },
      accused: { title: "Copperhead Hot Sauce", kind: "form", caption: "A parody condiment, Zesty Zoo's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Copperhead Whiskey", "TM-2237-208", 2237),
    claim: { text: "Zesty Zoo says a hot sauce 'obviously isn't whiskey,' so the parody is 'safe' — but it wears the mark as a source identifier on its own bottle." },
    ...doctrine,
  },
  {
    id: "L22-S10",
    caption: "Old Hollow Distillery v. Snark Scents",
    era: ERA,
    year: YEAR,
    summary:
      "Snark Scents pours 'Old Holler' candles into jars dressed in Old Hollow's exact label. A one-letter pun — and the brand on Snark's own candles.",
    works: {
      original: { title: "OLD HOLLOW", kind: "logo", caption: "Famous whiskey label", year: 2238 },
      accused: { title: "Old Holler candle", kind: "form", caption: "A parody candle, Snark's own line", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Old Hollow Distillery", "TM-2238-114", 2238),
    claim: { text: "Snark Scents calls the swap 'satire on drinking culture' and thus 'untouchable' — but the satire is doing brand duty on its own candle." },
    ...doctrine,
  },
  {
    id: "L22-S11",
    caption: "Ridgeline Bourbon v. TeeHee Threads",
    era: ERA,
    year: YEAR,
    summary:
      "TeeHee's 'Ridgeline Rye-ot' shirt line reproduces the Ridgeline crest as its own apparel brand mark on the tag and hangtag — not as a picture on the front, but as the label of the clothing itself.",
    works: {
      original: { title: "RIDGELINE", kind: "logo", caption: "Bourbon crest mark", year: 2236 },
      accused: { title: "Ridgeline Rye-ot", kind: "logo", caption: "A parody apparel brand, TeeHee's own label", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Ridgeline Bourbon", "TM-2236-441", 2236),
    claim: { text: "TeeHee says the shirt is 'expressive fashion commentary' — but it uses the crest as the source-identifying label of its own clothing line." },
    ...doctrine,
  },
  {
    id: "L22-S12",
    caption: "Black Gable Distillers v. Novelty Nook",
    era: ERA,
    year: YEAR,
    summary:
      "Novelty Nook's 'Black Gargle' mouthwash copies Black Gable's gothic bottle and gable mark, tagline 'Aged in Oak, Swished in Oak.' A gag — and the brand on Nook's own mouthwash.",
    works: {
      original: { title: "BLACK GABLE", kind: "logo", caption: "Gothic whiskey label + roof mark", year: 2235 },
      accused: { title: "Black Gargle", kind: "form", caption: "A parody mouthwash, Nook's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Black Gable Distillers", "TM-2235-330", 2235),
    claim: { text: "Novelty Nook argues 'nobody rinses with whiskey, so nobody's confused' — but the mark still brands its own product." },
    ...doctrine,
  },
  {
    id: "L22-S13",
    caption: "Ironwood Rye v. Giggle Goods",
    era: ERA,
    year: YEAR,
    summary:
      "Giggle Goods' 'Ironwood Rye-d' energy drink apes the hammered-metal label with a lightning-bolt twist. A pun on 'ride' — and Giggle's own branded can.",
    works: {
      original: { title: "IRONWOOD RYE", kind: "logo", caption: "Hammered-metal whiskey label", year: 2238 },
      accused: { title: "Ironwood Rye-d", kind: "form", caption: "A parody energy drink, Giggle's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Ironwood Rye", "TM-2238-556", 2238),
    claim: { text: "Giggle Goods insists 'a parody label is speech' and 'beyond the mark's reach' — but it is the identifying brand on Giggle's own can." },
    ...doctrine,
  },
  {
    id: "L22-S14",
    caption: "Silvercreek Distillery v. Prankworks",
    era: ERA,
    year: YEAR,
    summary:
      "Prankworks' 'Silvercreek Squeak' bath toy floats in the tub wearing Silvercreek's ribbon mark and stream motif. A joke — and Prankworks' own branded toy.",
    works: {
      original: { title: "SILVERCREEK", kind: "logo", caption: "Ribbon + stream whiskey mark", year: 2237 },
      accused: { title: "Silvercreek Squeak", kind: "sculpture", caption: "A parody bath toy, Prankworks' own line", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Silvercreek Distillery", "TM-2237-770", 2237),
    claim: { text: "Prankworks says 'it's a rubber duck, come on' — but the mark is the source identifier on its own rubber duck." },
    ...doctrine,
  },
  {
    id: "L22-S15",
    caption: "Meridian Spirits v. JestBox",
    era: ERA,
    year: YEAR,
    summary:
      "JestBox tins of 'Meridian Spearmint' breath mints reproduce the sunburst label, tagline 'Neat, No Chaser.' A pun — and JestBox's own branded mints.",
    works: {
      original: { title: "MERIDIAN", kind: "logo", caption: "Sunburst whiskey label", year: 2236 },
      accused: { title: "Meridian Spearmint", kind: "form", caption: "A parody mint tin, JestBox's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Meridian Spirits", "TM-2236-119", 2236),
    claim: { text: "JestBox argues the mints are 'a knowing spoof' and 'not trading on Meridian' — but the spoof is the brand on its own tin." },
    ...doctrine,
  },
  {
    id: "L22-S16",
    caption: "Copperhead Whiskey v. Yuk Yard",
    era: ERA,
    year: YEAR,
    summary:
      "Yuk Yard's 'Copperhead Cologne' fragrance apes the snake crest and amber bottle, scent notes 'oak, smoke, regret.' A gag fragrance — and Yuk Yard's own branded product.",
    works: {
      original: { title: "COPPERHEAD", kind: "logo", caption: "Whiskey mark + snake crest", year: 2237 },
      accused: { title: "Copperhead Cologne", kind: "form", caption: "A parody fragrance, Yuk Yard's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Copperhead Whiskey", "TM-2237-208", 2237),
    claim: { text: "Yuk Yard says a joke cologne 'can't be mistaken for whiskey' — but it carries the mark as the identifier of its own goods." },
    ...doctrine,
  },
  {
    id: "L22-S17",
    caption: "Old Hollow Distillery v. Whimsy Wares",
    era: ERA,
    year: YEAR,
    summary:
      "Whimsy Wares' 'Old Hollow Hound' pet shampoo copies the Old Hollow label wholesale, tagline 'Small Batch, Big Woof.' A gag — and Whimsy's own branded shampoo.",
    works: {
      original: { title: "OLD HOLLOW", kind: "logo", caption: "Famous whiskey label", year: 2238 },
      accused: { title: "Old Hollow Hound", kind: "form", caption: "A parody pet shampoo, Whimsy's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Old Hollow Distillery", "TM-2238-114", 2238),
    claim: { text: "Whimsy Wares argues 'obvious parody equals obvious defense' — but the label is doing source-identifying work on its own bottle." },
    ...doctrine,
  },
  {
    id: "L22-S18",
    caption: "Ridgeline Bourbon v. Chortle Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Chortle's 'Ridgeline Roast' coffee bags reproduce the Ridgeline crest and mountain, tagline 'Barrel-Aged Beans.' A pun — and Chortle's own branded coffee.",
    works: {
      original: { title: "RIDGELINE", kind: "logo", caption: "Bourbon crest + mountain mark", year: 2236 },
      accused: { title: "Ridgeline Roast", kind: "form", caption: "A parody coffee, Chortle's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Ridgeline Bourbon", "TM-2236-441", 2236),
    claim: { text: "Chortle says coffee and bourbon 'don't compete,' so the parody 'walks free' — but the crest brands its own coffee bag." },
    ...doctrine,
  },
  {
    id: "L22-S19",
    caption: "Black Gable Distillers v. Guffaw Goods",
    era: ERA,
    year: YEAR,
    summary:
      "Guffaw's sock line 'Black Gable' knits the gable-roof mark and gothic script into the cuff as the brand of the socks themselves — the label on the packaging, not a picture.",
    works: {
      original: { title: "BLACK GABLE", kind: "logo", caption: "Gothic whiskey label + roof mark", year: 2235 },
      accused: { title: "Black Gable socks", kind: "logo", caption: "A parody sock brand, Guffaw's own label", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Black Gable Distillers", "TM-2235-330", 2235),
    claim: { text: "Guffaw argues novelty socks are 'pure whimsy,' so the mark is 'fair game' — but it is the source-identifying label of its own product." },
    ...doctrine,
  },
  {
    id: "L22-S20",
    caption: "Ironwood Rye v. Snicker Supply",
    era: ERA,
    year: YEAR,
    summary:
      "Snicker's 'Ironwood Rye' lip balm tubes copy the hammered-metal label, flavor 'smoked oak.' A gag — and Snicker's own branded balm.",
    works: {
      original: { title: "IRONWOOD RYE", kind: "logo", caption: "Hammered-metal whiskey label", year: 2238 },
      accused: { title: "Ironwood Rye balm", kind: "form", caption: "A parody lip balm, Snicker's own brand", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Ironwood Rye", "TM-2238-556", 2238),
    claim: { text: "Snicker Supply says 'lip balm can't be confused for rye,' so it's 'in the clear' — but the mark identifies the source of its own balm." },
    ...doctrine,
  },
  {
    id: "L22-S21",
    caption: "Silvercreek Distillery v. Haha Hardware",
    era: ERA,
    year: YEAR,
    summary:
      "Haha's bobblehead is a tiny Silvercreek bottle with a wobbling cork head, boxed under the Silvercreek ribbon mark. A joke — and Haha's own branded collectible.",
    works: {
      original: { title: "SILVERCREEK", kind: "logo", caption: "Ribbon + stream whiskey mark", year: 2237 },
      accused: { title: "Silvercreek bobblehead", kind: "sculpture", caption: "A parody collectible, Haha's own line", year: 2243 },
    },
    factorChips: makeChips(parodyBrand),
    registration: reg("Silvercreek Distillery", "TM-2237-770", 2237),
    claim: { text: "Haha Hardware says a wobbling bottle 'is plainly a gag' and 'beyond the mark' — but the mark brands its own collectible on the box." },
    ...doctrine,
  },

  // === COUNTER-EXAMPLES — a plain confusing knockoff, no parody → INFRINGES ==========
  {
    id: "L22-S22",
    caption: "Copperhead Whiskey v. Copperhed Spirits",
    era: ERA,
    year: YEAR,
    summary:
      "Copperhed Spirits sells actual whiskey in a near-identical bottle: same snake crest, same amber label, one dropped letter. No joke — just a confusingly similar competitor.",
    works: {
      original: { title: "COPPERHEAD", kind: "logo", caption: "Whiskey mark + snake crest", year: 2237 },
      accused: { title: "COPPERHED", kind: "logo", caption: "A near-identical rival whiskey label", year: 2243 },
    },
    factorChips: makeChips(confusing),
    registration: reg("Copperhead Whiskey", "TM-2237-208", 2237),
    claim: { text: "Copperhed sells real whiskey under a one-letter copy of the mark and the same trade dress. Shoppers reaching for one will grab the other." },
    ...meritsConfusing,
  },
  {
    id: "L22-S23",
    caption: "Old Hollow Distillery v. Olde Hollow Liquors",
    era: ERA,
    year: YEAR,
    summary:
      "Olde Hollow Liquors bottles bourbon in Old Hollow's exact label — black field, amber script, same star. Not a parody; a straight-up look-alike competing on the same shelf.",
    works: {
      original: { title: "OLD HOLLOW", kind: "logo", caption: "Famous whiskey label", year: 2238 },
      accused: { title: "OLDE HOLLOW", kind: "logo", caption: "A confusingly similar rival label", year: 2243 },
    },
    factorChips: makeChips(confusing),
    registration: reg("Old Hollow Distillery", "TM-2238-114", 2238),
    claim: { text: "Olde Hollow sells competing bourbon under a copy of the label with a silent 'e.' Same goods, same look — a textbook likelihood of confusion." },
    ...meritsConfusing,
  },
  {
    id: "L22-S24",
    caption: "Ridgeline Bourbon v. Ridgelyne Distillers",
    era: ERA,
    year: YEAR,
    summary:
      "Ridgelyne Distillers copies the crest, the mountain, and the maroon seal, selling its own bourbon. A rebrand-by-homophone, not a comment on anything.",
    works: {
      original: { title: "RIDGELINE", kind: "logo", caption: "Bourbon crest + mountain mark", year: 2236 },
      accused: { title: "RIDGELYNE", kind: "logo", caption: "A homophone rival bourbon label", year: 2243 },
    },
    factorChips: makeChips(confusing),
    registration: reg("Ridgeline Bourbon", "TM-2236-441", 2236),
    claim: { text: "Ridgelyne pours competing bourbon under a copied crest and a respelled name. Buyers will hear 'Ridgeline' and reach for the wrong bottle." },
    ...meritsConfusing,
  },
  {
    id: "L22-S25",
    caption: "Black Gable Distillers v. Black Gabel Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Black Gabel Co. slaps the gable-roof mark and gothic script on cheap spirit. Not satire — a cut-price impostor riding the trade dress.",
    works: {
      original: { title: "BLACK GABLE", kind: "logo", caption: "Gothic whiskey label + roof mark", year: 2235 },
      accused: { title: "BLACK GABEL", kind: "logo", caption: "A near-identical budget rival label", year: 2243 },
    },
    factorChips: makeChips(confusing),
    registration: reg("Black Gable Distillers", "TM-2235-330", 2235),
    claim: { text: "Black Gabel bottles competing spirit under a copy of the mark and trade dress. Shoppers will mistake the impostor for the original." },
    ...meritsConfusing,
  },
  {
    id: "L22-S26",
    caption: "Ironwood Rye v. Ironwood Reserve",
    era: ERA,
    year: YEAR,
    summary:
      "Ironwood Reserve launches a rye under a near-identical hammered-metal label and the very same name-root. A me-too brand, no wink involved.",
    works: {
      original: { title: "IRONWOOD RYE", kind: "logo", caption: "Hammered-metal whiskey label", year: 2238 },
      accused: { title: "IRONWOOD RESERVE", kind: "logo", caption: "A confusingly similar rival rye label", year: 2243 },
    },
    factorChips: makeChips(confusing),
    registration: reg("Ironwood Rye", "TM-2238-556", 2238),
    claim: { text: "Ironwood Reserve sells competing rye under the same name-root and a copied label. On the same shelf, confusion is all but guaranteed." },
    ...meritsConfusing,
  },
  {
    id: "L22-S27",
    caption: "Silvercreek Distillery v. Silver Creek Spirits",
    era: ERA,
    year: YEAR,
    summary:
      "Silver Creek Spirits sells flasks under the ribbon-and-stream mark with a single added space. A straight look-alike, not a joke.",
    works: {
      original: { title: "SILVERCREEK", kind: "logo", caption: "Ribbon + stream whiskey mark", year: 2237 },
      accused: { title: "SILVER CREEK", kind: "logo", caption: "A near-identical rival spirits mark", year: 2243 },
    },
    factorChips: makeChips(confusing),
    registration: reg("Silvercreek Distillery", "TM-2237-770", 2237),
    claim: { text: "Silver Creek sells competing spirits under the mark with one extra space. Same goods, same look — buyers will conflate the two." },
    ...meritsConfusing,
  },
  {
    id: "L22-S28",
    caption: "Meridian Spirits v. Meridian Vodka Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Meridian Vodka Co. adopts the sunburst mark and 'Meridian' name for its own liquor line. Same category, same mark — a confusion case, plain and simple.",
    works: {
      original: { title: "MERIDIAN", kind: "logo", caption: "Sunburst whiskey label", year: 2236 },
      accused: { title: "MERIDIAN VODKA", kind: "logo", caption: "A confusingly similar rival liquor mark", year: 2243 },
    },
    factorChips: makeChips(confusing),
    registration: reg("Meridian Spirits", "TM-2236-119", 2236),
    claim: { text: "Meridian Vodka sells competing liquor under the same mark and sunburst. Shoppers will assume one house makes both." },
    ...meritsConfusing,
  },

  // === DEFENSE — genuine nominative / expressive use, not a source identifier ========
  {
    id: "L22-S29",
    caption: "Old Hollow Distillery v. SpiritScore Guide",
    era: ERA,
    year: YEAR,
    summary:
      "SpiritScore's comparison chart lists Old Hollow beside three rivals with prices and tasting notes so readers can shop. It names the brand to inform — it does not brand anything.",
    works: {
      original: { title: "OLD HOLLOW", kind: "logo", caption: "Famous whiskey mark", year: 2238 },
      accused: { title: "SpiritScore comparison", kind: "book", caption: "A buyer's chart naming the brand", year: 2243 },
    },
    factorChips: makeChips(nominative),
    registration: reg("Old Hollow Distillery", "TM-2238-114", 2238),
    claim: { text: "Old Hollow says the chart 'exploits our name' — but naming a product to compare it is classic nominative use, not a source identifier." },
    ...defense,
  },
  {
    id: "L22-S30",
    caption: "Copperhead Whiskey v. Thrift & Thistle",
    era: ERA,
    year: YEAR,
    summary:
      "Thrift & Thistle resells genuine, sealed Copperhead bottles secondhand and truthfully advertises 'Copperhead in stock.' Real goods, honestly named.",
    works: {
      original: { title: "COPPERHEAD", kind: "logo", caption: "Whiskey mark + snake crest", year: 2237 },
      accused: { title: "Thrift & Thistle listing", kind: "book", caption: "A resale ad naming genuine bottles", year: 2243 },
    },
    factorChips: makeChips(nominative),
    registration: reg("Copperhead Whiskey", "TM-2237-208", 2237),
    claim: { text: "Copperhead demands the shop stop using its name — but truthfully naming genuine goods you resell is nominative fair use." },
    ...defense,
  },
  {
    id: "L22-S31",
    caption: "Ridgeline Bourbon v. Gallery Verge",
    era: ERA,
    year: YEAR,
    summary:
      "An artist's gallery collage pastes the Ridgeline label into a sprawling piece on consumer excess. The mark is subject matter, not the brand of anything for sale.",
    works: {
      original: { title: "RIDGELINE", kind: "logo", caption: "Bourbon crest mark", year: 2236 },
      accused: { title: "'Consume' collage", kind: "photo", caption: "An artwork quoting the label to comment", year: 2243 },
    },
    factorChips: makeChips(nominative),
    registration: reg("Ridgeline Bourbon", "TM-2236-441", 2236),
    claim: { text: "Ridgeline calls the collage 'unauthorized use of our brand' — but a mark quoted inside an artwork to comment on it is expressive, not source-identifying." },
    ...defense,
  },
  {
    id: "L22-S32",
    caption: "Black Gable Distillers v. FixIt Flasks",
    era: ERA,
    year: YEAR,
    summary:
      "FixIt Flasks offers to clean and refill customers' own Black Gable bottles and says so plainly. It uses the name to describe the service, not to brand a product.",
    works: {
      original: { title: "BLACK GABLE", kind: "logo", caption: "Gothic whiskey label + roof mark", year: 2235 },
      accused: { title: "FixIt refill service", kind: "book", caption: "A service ad naming compatible bottles", year: 2243 },
    },
    factorChips: makeChips(nominative),
    registration: reg("Black Gable Distillers", "TM-2235-330", 2235),
    claim: { text: "Black Gable says the ad 'uses our mark without a license' — but truthfully naming the brand a service works on is nominative, not a source identifier." },
    ...defense,
  },
  {
    id: "L22-S33",
    caption: "Ironwood Rye v. 'Last Call' Film",
    era: ERA,
    year: YEAR,
    summary:
      "A documentary on a fading distillery town shows the Ironwood label in archival footage and titles a chapter after it. The mark tells a story; it brands no product.",
    works: {
      original: { title: "IRONWOOD RYE", kind: "logo", caption: "Hammered-metal whiskey label", year: 2238 },
      accused: { title: "'Last Call' documentary", kind: "film", caption: "A film referencing the brand to narrate", year: 2243 },
    },
    factorChips: makeChips(nominative),
    registration: reg("Ironwood Rye", "TM-2238-556", 2238),
    claim: { text: "Ironwood says the film 'features our mark without permission' — but a documentary naming a brand to tell its history is expressive use, not a source identifier." },
    ...defense,
  },

  // === MIS-CITATION — a litigant cites the wrong rule; the engine grades the true one =
  {
    id: "L22-S34",
    caption: "Old Hollow Distillery v. Blogwood Media",
    era: ERA,
    year: YEAR,
    summary:
      "A satire column headlined 'Old Hollow: Now 200% More Regret' skewers the brand in prose. Old Hollow points to the Source-Identifier Line — but nothing here brands a product.",
    works: {
      original: { title: "OLD HOLLOW", kind: "logo", caption: "Famous whiskey mark", year: 2238 },
      accused: { title: "Blogwood satire column", kind: "book", caption: "A humor piece naming the brand", year: 2243 },
    },
    factorChips: makeChips(nominative),
    registration: reg("Old Hollow Distillery", "TM-2238-114", 2238),
    claim: {
      text: "Old Hollow cites the Source-Identifier Line to condemn the column — but that rule bites only when the mark brands the defendant's goods; a prose parody that sells nothing is nominative FAIR_USE.",
      citedPrecedentId: "jack-daniels",
      citedCorrectly: false,
    },
    ...defense,
  },
  {
    id: "L22-S35",
    caption: "Genero Spirits v. HouseBrand Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Genero claims exclusive rights in the word 'BOURBON' on a bottle and sues a rival for using it. It waves the Confusion Rule — but 'bourbon' is the generic name of the thing itself.",
    works: {
      original: { title: "BOURBON", kind: "logo", caption: "The generic name, claimed as a mark", year: 2240 },
      accused: { title: "HouseBrand Bourbon", kind: "logo", caption: "A rival truthfully labeled 'bourbon'", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    copyrightable: false,
    registration: reg("Genero Spirits", "TM-2240-100", 2240),
    claim: {
      text: "Genero cites the Confusion Rule to monopolize the word 'BOURBON' — but a generic term for the product is unprotectable, so there is no mark to confuse. DISMISS.",
      citedPrecedentId: "TM-CONFUSION",
      citedCorrectly: false,
    },
    controllingPrecedentId: "TM-DISTINCTIVE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L22-S36",
    caption: "Copperhead Whiskey v. Knockoff Kart",
    era: ERA,
    year: YEAR,
    summary:
      "Knockoff Kart sells counterfeit Copperhead in the exact bottle, then cites the Abandonment Rule, insisting Copperhead 'went generic.' The mark is alive, famous, and being copied cold.",
    works: {
      original: { title: "COPPERHEAD", kind: "logo", caption: "Whiskey mark + snake crest", year: 2237 },
      accused: { title: "Kart 'Copperhead'", kind: "logo", caption: "A straight counterfeit label", year: 2243 },
    },
    factorChips: makeChips(confusing),
    registration: reg("Copperhead Whiskey", "TM-2237-208", 2237),
    claim: {
      text: "Knockoff Kart cites the Abandonment Rule to call the mark generic — but Copperhead is in active, famous use, and the Kart is a plain confusing copy. Ordinary confusion controls: INFRINGES.",
      citedPrecedentId: "TM-ABANDONMENT",
      citedCorrectly: false,
    },
    ...meritsConfusing,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ==========================
  // Generic / functional — not a protectable mark (weighted, per the whiskey theme).
  {
    id: "L22-S37",
    caption: "Meridian Spirits v. PlainPour Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Meridian claims the exclusive right to the phrase 'SOUR MASH' on a label and sues a distiller for printing it. But 'sour mash' is the common name of the process — generic, free to all.",
    works: {
      original: { title: "SOUR MASH", kind: "logo", caption: "A generic process term, claimed as a mark", year: 2239 },
      accused: { title: "PlainPour 'Sour Mash'", kind: "logo", caption: "A rival truthfully using the term", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    copyrightable: false,
    registration: reg("Meridian Spirits", "TM-2239-118", 2239),
    claim: { text: "Meridian sues over 'SOUR MASH' — the generic name of a whiskey-making process. A generic term is not a protectable mark. DISMISS." },
    controllingPrecedentId: "TM-DISTINCTIVE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L22-S38",
    caption: "Ridgeline Bourbon v. FormFit Bottles",
    era: ERA,
    year: YEAR,
    summary:
      "Ridgeline asserts a mark in the plain cylindrical bottle shape itself and sues a supplier that sells the same shape. But a purely functional container form carries no trademark rights.",
    works: {
      original: { title: "The plain bottle", kind: "form", caption: "A functional cylinder, claimed as a mark", year: 2239 },
      accused: { title: "FormFit cylinder", kind: "form", caption: "The same off-the-shelf bottle shape", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    copyrightable: false,
    registration: reg("Ridgeline Bourbon", "TM-2239-330", 2239),
    claim: { text: "Ridgeline claims the plain cylindrical bottle as a mark — but a purely functional shape is unprotectable. There is no mark to enforce. DISMISS." },
    controllingPrecedentId: "TM-DISTINCTIVE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Senior user — the rival used the mark first (weighted, per the theme).
  {
    id: "L22-S39",
    caption: "Latecomer Distillery v. Elder Oak Spirits",
    era: ERA,
    year: YEAR,
    summary:
      "Latecomer registered the 'Elder Oak' mark in 2241 and sues Elder Oak Spirits — but Elder Oak has poured under that name in commerce since 2233. The plaintiff is the junior user.",
    works: {
      original: { title: "ELDER OAK (2241)", kind: "logo", caption: "Latecomer's later-adopted mark", year: 2241 },
      accused: { title: "Elder Oak (since 2233)", kind: "logo", caption: "The senior user's earlier mark", year: 2233 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Latecomer Distillery", "TM-2241-448", 2241),
    claim: { text: "Latecomer adopted 'Elder Oak' in 2241; the defendant has used it in commerce since 2233. First to use in commerce prevails — the plaintiff is junior. DISMISS." },
    controllingPrecedentId: "TM-SENIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L22-S40",
    caption: "Newbarrel Rye v. Firstpour Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Newbarrel just filed for 'Firstpour' and sues the long-running Firstpour Co. — which has sold rye under the name since 2234. Filing later does not beat using first.",
    works: {
      original: { title: "FIRSTPOUR (2242)", kind: "logo", caption: "Newbarrel's freshly filed mark", year: 2242 },
      accused: { title: "Firstpour (since 2234)", kind: "logo", caption: "The senior user's established mark", year: 2234 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Newbarrel Rye", "TM-2242-771", 2242),
    claim: { text: "Newbarrel filed for 'Firstpour' in 2242; the defendant has sold under it since 2234. The senior user wins on priority — no claim for the junior. DISMISS." },
    controllingPrecedentId: "TM-SENIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Abandonment / genericide — dropped from use.
  {
    id: "L22-S41",
    caption: "Revival Spirits v. FreshLabel Co.",
    era: ERA,
    year: YEAR,
    summary:
      "Revival sues on the 'Hearthstone' whiskey mark it stopped using decades ago and never resumed. A mark dropped from use, with no intent to return, is abandoned — free for the taking.",
    works: {
      original: { title: "HEARTHSTONE", kind: "logo", caption: "A mark shelved and never revived", year: 2205 },
      accused: { title: "FreshLabel Hearthstone", kind: "logo", caption: "A new user of the lapsed name", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    inPublicDomain: true,
    registration: reg("Revival Spirits", "TM-2205-090", 2205),
    claim: { text: "Revival abandoned 'Hearthstone' decades ago and never resumed use. An abandoned mark confers no rights — anyone may adopt it now. DISMISS." },
    controllingPrecedentId: "TM-ABANDONMENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Broken chain of title — plaintiff no longer owns the mark.
  {
    id: "L22-S42",
    caption: "Copperhead Whiskey v. Loomis",
    era: ERA,
    year: YEAR,
    summary:
      "Copperhead sues on the snake-crest mark — but its own paperwork shows it assigned that mark to another house two years ago. It no longer owns the right it sues on.",
    works: {
      original: { title: "COPPERHEAD crest", kind: "logo", caption: "A mark Copperhead already assigned away", year: 2237 },
      accused: { title: "Loomis 'Copperhead'", kind: "logo", caption: "Loomis' licensed use from the new owner", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    ownershipValid: false,
    registration: reg("Sidewinder Holdings (assignee)", "TM-2241-500", 2241),
    claim: { text: "Copperhead sues on the crest mark, yet its records show it assigned that mark to another house two years back. Broken chain of title — no standing. DISMISS." },
    controllingPrecedentId: "TM-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Wrong division — really a copyright / patent gripe.
  {
    id: "L22-S43",
    caption: "Old Hollow Distillery v. Ripped Reels",
    era: ERA,
    year: YEAR,
    summary:
      "Old Hollow's real complaint is that a rival lifted its thirty-second ad jingle note-for-note. A copied song is a copyright matter — the Trademark Division cannot hear it.",
    works: {
      original: { title: "Old Hollow jingle", kind: "album", caption: "A copied advertising tune", year: 2240 },
      accused: { title: "Ripped Reels spot", kind: "album", caption: "A rival ad reusing the melody", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("Old Hollow Distillery", "—", 2240),
    claim: { text: "Old Hollow says a rival copied its ad jingle note-for-note. A copied musical work is a copyright dispute — wrong division. DISMISS." },
    controllingPrecedentId: "TM-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L22-S44",
    caption: "Ironwood Rye v. Gearworks",
    era: ERA,
    year: YEAR,
    summary:
      "Ironwood's grievance is that a rival copied its patented tamper-proof bottle-capping mechanism. A functional invention is patent territory — not a trademark claim.",
    works: {
      original: { title: "Tamper cap", kind: "form", caption: "A functional capping mechanism", year: 2239 },
      accused: { title: "Gearworks cap", kind: "form", caption: "A rival's like mechanism", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("Ironwood Rye", "—", 2239),
    claim: { text: "Ironwood says a rival copied its bottle-capping mechanism. A functional invention is a patent matter — wrong division. DISMISS." },
    controllingPrecedentId: "TM-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Forged / invalid registration certificate.
  {
    id: "L22-S45",
    caption: "Black Gable Distillers v. Reseller",
    era: ERA,
    year: YEAR,
    summary:
      "Black Gable waves a registration certificate for the gable mark — but the seal is wrong and the serial format never issued from the Registry. Its proof of rights is forged.",
    works: {
      original: { title: "BLACK GABLE mark", kind: "logo", caption: "Allegedly registered 2235", year: 2235 },
      accused: { title: "Reseller 'Gable'", kind: "logo", caption: "An accused use, 2243", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    registration: reg("Black Gable Distillers", "TM-99-XX-000-000", 2235, false),
    claim: { text: "Black Gable's certificate bears a forged seal and an impossible serial format. Its proof of the mark is invalid on its face. DISMISS." },
    controllingPrecedentId: "TM-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L22-S46",
    caption: "Silvercreek Distillery v. GrabBag",
    era: ERA,
    year: YEAR,
    summary:
      "Silvercreek produces a registration dated a year the Registry was shuttered for its move — a certificate that could never have issued, bearing a null number. Forged on its face.",
    works: {
      original: { title: "SILVERCREEK mark", kind: "logo", caption: "Certificate dated an impossible year", year: 2231 },
      accused: { title: "GrabBag 'Silvercreek'", kind: "logo", caption: "An accused use, 2243", year: 2243 },
    },
    factorChips: makeChips(confusing),
    ...AS("trademark"),
    ...clean,
    registration: reg("Silvercreek Distillery", "TM-0-000-000", 2231, false),
    claim: { text: "Silvercreek's certificate is dated a year the Registry was closed and bears a null number. It could never have issued — forged. DISMISS." },
    controllingPrecedentId: "TM-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
];

const boss: Case = {
  id: "L22-BOSS",
  caption: "Jack Daniel's v. VIP Products",
  era: ERA,
  ...AS("trademark"),
  year: YEAR,
  summary:
    "A novelty maker sells a squeaky dog toy shaped like the world's most famous whiskey bottle — same square silhouette, same black-and-white label — relabeled 'Bad Spaniels: The Old No. 2 on Your Tennessee Carpet.' It is a joke. The whiskey house is not laughing. And the toy is sold as the maker's own branded product.",
  works: {
    original: { title: "The Whiskey Bottle", kind: "form", caption: "Famous square bottle + black-and-white trade dress", year: 2241 },
    accused: { title: "Bad Spaniels", kind: "sculpture", caption: "A squeaky dog toy sold as the maker's own product", year: 2243 },
  },
  factorChips: makeChips(parodyBrand),
  ...clean,
  registration: reg("Jack Daniel's Properties, Inc.", "TM-2241-001", 2241),
  claim: {
    text: "The toymaker insists 'Bad Spaniels' is 'pure parody' and demands the speech-protective Rogers threshold — but it uses the bottle's trade dress as the source identifier of its own product, which drops the case back into the ordinary confusion test.",
  },
  controllingPrecedentId: "jack-daniels",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "jack-daniels", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "Jack Daniel's Properties v. VIP Products (2023)",
    text: "A unanimous Supreme Court held that when an accused infringer uses a mark as a designation of source for its own goods — as VIP did with 'Bad Spaniels' — the speech-protective Rogers threshold does not apply, and the ordinary likelihood-of-confusion test governs. Justice Kagan wrote that the humor of a parody 'is not enough' to escape that test, and that the dilution law's fair-use carve-out does not shield a mark used as a source identifier. The ruling narrowed the runway for brand parodies sold as products: the joke can still be told, but not on your own label, on your own shelf, without answering for confusion.",
  },
};

const master: MasterModule = {
  chronoIndex: 16,
  precedent: {
    id: "jack-daniels",
    title: "The Source-Identifier Line",
    era: ERA,
    baseline: false,
    ...AS("trademark"),
    plainText:
      "A parody is not a free pass. When a mark is used as a source identifier — a brand on the defendant's own goods — the ordinary likelihood-of-confusion test applies, and the expressive 'it's just a joke' shield falls away. If shoppers are likely to think the brand owner is behind it, it INFRINGES.",
    authenticText:
      "Where an alleged infringer uses a mark as a designation of source for its own goods or services, the heightened Rogers threshold does not apply; the use is judged under the ordinary likelihood-of-confusion analysis. Trademark parody used as a source identifier is not shielded from that test, and the dilution fair-use exclusion does not reach a mark used to identify source.",
    realCase: "Jack Daniel's Properties v. VIP Products (2023)",
    year: 2023,
    realQuote: "The use of a mark does not count as noncommercial just because it parodies … the mark's owner. — Kagan, J.",
  },
  level: {
    id: "L22",
    title: "The Source-Identifier Line",
    era: ERA,
    ...AS("trademark"),
    workingPrecedentId: "jack-daniels",
    canonizes: "jack-daniels",
    synopses,
    boss,
  },
  baselinePrecedents: [
    {
      id: "TM-CONFUSION",
      title: "The Confusion Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trademark"),
      plainText:
        "The heart of trademark: a valid, protectable mark plus a real likelihood that shoppers will be confused about who stands behind the goods → the brand owner wins. If buyers are likely to think the two come from the same source, it INFRINGES.",
      authenticText:
        "Where the plaintiff holds a valid, protectable mark and the defendant's use is likely to cause confusion, mistake, or deception as to the source, sponsorship, or affiliation of the goods, the use infringes under the ordinary likelihood-of-confusion analysis.",
    },
    {
      id: "TM-DISTINCTIVE",
      title: "The Distinctiveness Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trademark"),
      plainText:
        "A brand has to actually distinguish. The generic word for the product itself, or a purely functional feature, is free for everyone — no one owns it. No mark, DISMISS.",
      authenticText:
        "A generic term — the common name of the goods — and purely functional product features are not protectable as marks. Absent distinctiveness that identifies source, no trademark rights attach and the claim is dismissed.",
    },
    {
      id: "TM-ABANDONMENT",
      title: "The Abandonment Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trademark"),
      plainText:
        "Use it or lose it. A mark the owner stopped using with no intent to resume, or let slide into the everyday word for the thing, is no longer protectable. DISMISS.",
      authenticText:
        "A mark is abandoned when its owner discontinues use with no intent to resume, or when it loses significance as a source identifier through genericide. An abandoned mark confers no enforceable rights.",
    },
    {
      id: "TM-OWNERSHIP",
      title: "The Mark-Ownership Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trademark"),
      plainText:
        "You can only enforce a mark you actually own. A broken chain of title — no valid assignment, the wrong company on the paperwork — leaves no one with standing to sue. DISMISS.",
      authenticText:
        "Standing to enforce a mark requires ownership through use or a valid, recorded assignment. Where the chain of title is broken or the plaintiff is not the owner of record, the infringement claim fails for want of standing.",
    },
    {
      id: "TM-SENIORITY",
      title: "The Senior-User Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trademark"),
      plainText:
        "First to use in commerce wins — not first to file, not first to dream it up. A junior user who came to market later has no claim against the senior user. DISMISS.",
      authenticText:
        "Trademark priority runs to the first party to use the mark in commerce. A junior user who adopted the mark later cannot enforce it against the senior user, whose rights are superior; the junior claim is dismissed.",
    },
    {
      id: "TM-VENUE",
      title: "The Division Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trademark"),
      plainText:
        "This is the Trademark Division. A gripe about copied code, a copied song, or a copied invention belongs down the hall — wrong division. DISMISS.",
      authenticText:
        "This division adjudicates trademark alone. A complaint sounding in copyright or patent — copied expression or a copied functional invention — states no trademark claim and is dismissed for want of the proper body of law.",
    },
    {
      id: "TM-SEAL",
      title: "The Mark-Seal Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trademark"),
      plainText:
        "A registration certificate is only as good as its seal. A forged certificate, or a serial number in a format the Registry never issued, proves nothing. DISMISS.",
      authenticText:
        "A registration certificate that is forged or invalid on its face — an impossible serial format, a counterfeit seal — establishes no rights. The claim resting on it is dismissed.",
    },
  ],
};

export default master;
