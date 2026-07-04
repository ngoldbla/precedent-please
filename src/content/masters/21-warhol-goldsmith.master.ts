/**
 * Master — The Purpose Rule (boss: Andy Warhol Foundation v. Goldsmith, 2023).
 *
 * The FINALE of the Parody / Transformative arc. Campbell (The Parody Rule) made
 * "transformative use" the engine of fair use; Warhol NARROWS it: changing how a
 * work *looks* is not enough. When the copy serves the SAME commercial purpose as
 * the original — here, licensing an image of a musician to magazines — adding new
 * expression does not make the use fair. Same purpose + commercial → the first
 * factor favors the original → INFRINGES.
 *
 * This master uses the same ordered-narrowing chain as the built-in Rogers level
 * (docs/CASE_FACTORY.md §4): a same-purpose appropriation reads FAIR USE the moment
 * Campbell is canonized, then flips back to INFRINGES once Warhol narrows it. The
 * crucial teaching pair is same-purpose appropriation (INFRINGES) vs. a genuine
 * critique that targets the original and serves a distinct purpose (FAIR USE —
 * Warhol does NOT reach it, so only the Campbell flip applies).
 *
 * Self-contained: references existing rules by string id only (never value-imports
 * precedents.ts / levels.ts — see masters/registry.ts).
 */

import type { Flip } from "../../engine/types";
import { type Case, type Factors, type Level, type MasterModule, type Precedent, clean, F, reg } from "../authoring";

// ---------------------------------------------------------------------------
// Grading skeletons shared across the pool (docs/CASE_FACTORY.md §5).
// ---------------------------------------------------------------------------

/**
 * The narrowing chain. Campbell alone would grant fair use to a transformative-
 * looking work; Warhol narrows it back to INFRINGES because the purpose is the same
 * commercial licensing use. Both precedents are active during L21, so the LAST
 * active flip (Warhol) wins → INFRINGES.
 */
const WARHOL_CHAIN: Flip[] = [
  { precedentId: "campbell-acuff", ruling: "FAIR_USE" },
  { precedentId: "warhol-goldsmith", ruling: "INFRINGES" },
];

/** A genuine parody/critique that targets the original: Campbell grants fair use and
 * Warhol does NOT narrow it (no same-purpose competition). Only the Campbell flip. */
const PARODY_ONLY: Flip[] = [{ precedentId: "campbell-acuff", ruling: "FAIR_USE" }];

/**
 * Same commercial purpose. The secondary work IS visually transformative — it changed
 * the look — but it competes for the SAME licensing market, so factor one favors the
 * original. The `transformative` chip is TRUE yet does not decide; commerciality and
 * market substitution do (that IS the Warhol lesson).
 */
const samePurpose: Factors = {
  purpose: { commercial: true, transformative: true },
  nature: { creative: true, unpublished: false },
  amount: { substantial: true, heart: true },
  market: { substitutes: true },
};

/** Decisive chips for a same-purpose case: the commercial purpose + market substitution. */
const SAME_PURPOSE_KEYS = ["purpose.commercial", "market.substitutes"];
/** Decisive chip for a genuine transformative critique. */
const TRANSFORMATIVE_KEYS = ["purpose.transformative"];

// ---------------------------------------------------------------------------
// The Rulebook page this level canonizes.
// ---------------------------------------------------------------------------

const precedent: Precedent = {
  id: "warhol-goldsmith",
  title: "The Purpose Rule",
  era: "2020s",
  baseline: false,
  plainText:
    "Changing how a work looks is not enough. If the new work serves the same commercial purpose as the original — competing for the same licensing market — adding new expression does not make it fair use. Same purpose, commercial use: INFRINGES.",
  authenticText:
    "Under the first fair-use factor, a secondary use that shares substantially the same commercial purpose as the original — here, licensing a stylized image of a musician to magazines — is not 'transformative' merely because it adds new expression, meaning, or message. Where the two uses share the same purpose and the use is commercial, factor one favors the original. This narrows Campbell: transformative meaning is a matter of degree, not a talisman.",
  realCase: "Andy Warhol Foundation v. Goldsmith (2023)",
  year: 2023,
  realQuote:
    "If an original work and a secondary use share the same or highly similar purposes, and the secondary use is commercial, the first factor is likely to weigh against fair use. — Sotomayor, J.",
  narrows: ["campbell-acuff"],
};

// ---------------------------------------------------------------------------
// The drill pool (50) + the boss.
// ---------------------------------------------------------------------------

const synopses: Case[] = [
  // === Teaching pair A — one photo, opposite stamps (same-purpose vs. true critique) ===
  {
    id: "L21-S1",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Portraitist Vale v. PopPrint Studio",
    era: "2020s",
    year: 2241,
    summary:
      "Vale's stark portrait of a synth star ran through PopPrint's silkscreen palette and came out neon. PopPrint licensed the neon version to Vanitas Magazine as a cover — the exact market Vale licenses her portraits into.",
    works: {
      original: { title: "'Synth King' (photo)", kind: "photo", caption: "Vale's registered studio portrait", year: 2229 },
      accused: { title: "'Synth King' (silkscreen)", kind: "photo", caption: "Recolored and licensed as a magazine cover", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Portraitist Vale", "VA-2-229-401", 2229),
    claim: {
      text: "PopPrint says the silkscreen is a new work of art and cites the Parody Rule. But it comments on nothing — it licenses the same portrait to the same magazines Vale sells to.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S2",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Portraitist Vale v. Critic Halloran",
    era: "2020s",
    year: 2241,
    summary:
      "Halloran hung Vale's same portrait defaced and annotated in a ticketed gallery show dissecting how music magazines flatten artists into product — a pointed critique of the photograph itself. Never licensed to any magazine.",
    works: {
      original: { title: "'Synth King' (photo)", kind: "photo", caption: "Vale's registered studio portrait", year: 2229 },
      accused: { title: "'King, Processed' (installation)", kind: "sculpture", caption: "The portrait defaced for a gallery critique", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Portraitist Vale", "VA-2-229-401", 2229),
    claim: {
      text: "Halloran's piece copies Vale's portrait, but to indict the very magazine-portrait machine it came from — a distinct purpose, sold as gallery art, not as a competing cover.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: true,
    },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },

  // === Core same-purpose appropriation (INFRINGES) ===
  {
    id: "L21-S3",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Marsh v. FilterFame",
    era: "2020s",
    year: 2241,
    summary:
      "FilterFame ran Marsh's celebrity headshot through a posterizing filter and licensed the result to Tempo Magazine as editorial art — the same use, the same market, a different coat of paint.",
    works: {
      original: { title: "'Cover Face' (photo)", kind: "photo", caption: "Marsh's licensed celebrity headshot", year: 2231 },
      accused: { title: "'Cover Face' (poster edit)", kind: "photo", caption: "Filtered and licensed for editorial", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Marsh", "VA-2-231-118", 2231),
    claim: { text: "FilterFame calls its filter 'a whole new visual language.' It still licenses Marsh's face to the magazines Marsh sells to." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S4",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Shutterbug Kline v. ChromaSwipe",
    era: "2020s",
    year: 2241,
    summary:
      "ChromaSwipe traced Kline's concert photograph into a hard-edged duotone and licensed it to the same touring act for merch and press — the market Kline shoots for.",
    works: {
      original: { title: "'Stage Light' (photo)", kind: "photo", caption: "Kline's registered live shot", year: 2228 },
      accused: { title: "'Stage Light' (duotone)", kind: "photo", caption: "Traced, recolored, licensed for merch", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Shutterbug Kline", "VA-2-228-903", 2228),
    claim: {
      text: "ChromaSwipe insists a duotone 'transforms everything' and leans on the Parody Rule. It parodies nothing — it undercuts Kline in Kline's own licensing market.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Threshold distractor: public domain (R-TERM) ---
  {
    id: "L21-S5",
    caption: "'Heir' Bexley v. OverPaint Inc.",
    era: "2020s",
    year: 2241,
    summary:
      "A self-described heir sues over a centuries-old botanical engraving OverPaint recolored for a magazine spread. The engraving's term lapsed generations ago.",
    works: {
      original: { title: "'Fern Plate XII' (engraving)", kind: "book", caption: "A public-domain botanical print", year: 1704 },
      accused: { title: "'Fern Plate' (recolored)", kind: "photo", caption: "Recolored for an editorial spread", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    registration: reg("'Estate' of the Plate", "—", 1704),
    claim: { text: "Bexley claims a 'family right' to the old plate. Its copyright expired centuries ago — the engraving is in the public domain and free to use." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S6",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Lensman Ober v. SwatchSwipe",
    era: "2020s",
    year: 2241,
    summary:
      "SwatchSwipe cropped Ober's fashion photograph, flooded it with a single Pantone, and licensed the print to the same fashion house's ad campaign that Ober shoots for.",
    works: {
      original: { title: "'Runway 9' (photo)", kind: "photo", caption: "Ober's licensed fashion image", year: 2230 },
      accused: { title: "'Runway 9' (monochrome)", kind: "photo", caption: "Single-color wash, licensed as an ad", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Lensman Ober", "VA-2-230-556", 2230),
    claim: { text: "SwatchSwipe says a color wash makes it 'unrecognizable.' It sold the same image back into the same advertising market Ober licenses to." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Straight verbatim infringement (R-COPYING) — easy tier, no doctrine subtlety ---
  {
    id: "L21-S7",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Photog Renn v. PosterPilfer",
    era: "2020s",
    year: 2241,
    summary:
      "PosterPilfer scanned Renn's portrait and printed it verbatim on posters for sale. No filter, no crop, no comment — the same image, sold for cash.",
    works: {
      original: { title: "'The Diva' (photo)", kind: "photo", caption: "Renn's registered portrait", year: 2232 },
      accused: { title: "'The Diva' (poster)", kind: "photo", caption: "An exact reproduction sold at stalls", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Photog Renn", "VA-2-232-770", 2232),
    claim: { text: "PosterPilfer reproduced the portrait exactly and sold it. No transformation, no defense — protected expression copied wholesale." },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S8",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Street-Photographer Dow v. GlamGrab Studio",
    era: "2020s",
    year: 2241,
    summary:
      "GlamGrab silkscreened Dow's candid street portrait into four color panels and licensed the grid to Iconophile as a feature spread — the editorial market Dow works in.",
    works: {
      original: { title: "'Corner Icon' (photo)", kind: "photo", caption: "Dow's candid street portrait", year: 2227 },
      accused: { title: "'Corner Icon' (four-up)", kind: "photo", caption: "A silkscreen grid licensed to a magazine", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Street-Photographer Dow", "VA-2-227-334", 2227),
    claim: {
      text: "GlamGrab cites the Parody Rule and calls the grid 'a comment on fame.' It comments on nothing in Dow's photo — it just licenses the same face to the same magazines.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // === Counter-example (FAIR_USE) — genuine critique targeting the original ===
  {
    id: "L21-S9",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Wildlife-Shooter Pell v. Satirist Boon",
    era: "2020s",
    year: 2241,
    summary:
      "Boon built a gallery piece around Pell's famous trophy-hunt photograph, overlaying it with mocking captions to skewer that very image's glorification of the kill — commentary on the photo itself, shown for admission.",
    works: {
      original: { title: "'The Trophy' (photo)", kind: "photo", caption: "Pell's award-winning hunt photo", year: 2230 },
      accused: { title: "'The Trophy, Annotated'", kind: "sculpture", caption: "A gallery satire of the photo itself", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Wildlife-Shooter Pell", "VA-2-230-661", 2230),
    claim: { text: "Boon copies Pell's photo precisely to ridicule its message — a true parody targeting the original, sold as gallery critique, not as a competing print." },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },

  // --- Threshold distractor: forged registration (R-REGISTRATION) ---
  {
    id: "L21-S10",
    caption: "ChromaCorp v. HueHeist",
    era: "2020s",
    year: 2241,
    summary:
      "ChromaCorp waves a registration certificate for its portrait — but the seal is forged and the number's format never existed at the Bureau.",
    works: {
      original: { title: "'Gilded Face' (photo)", kind: "photo", caption: "Portrait allegedly registered 2233", year: 2233 },
      accused: { title: "'Gilded Face' (edit)", kind: "photo", caption: "A recolored re-license", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("ChromaCorp", "VA-9-XX-000-000", 2233, false),
    claim: { text: "ChromaCorp produces a certificate to prove its rights — but the seal is forged and the number's format is impossible. The claim is unsupported." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S11",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Fashion-Lens Cabral v. LicenseLift",
    era: "2020s",
    year: 2241,
    summary:
      "LicenseLift halftoned Cabral's cover shoot into a comic-dot style and re-licensed it to the very magazine group Cabral had shot it for — same use, resold cheaper.",
    works: {
      original: { title: "'Front Row' (photo)", kind: "photo", caption: "Cabral's licensed cover shoot", year: 2229 },
      accused: { title: "'Front Row' (halftone)", kind: "photo", caption: "A dot-screen re-license", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Fashion-Lens Cabral", "VA-2-229-882", 2229),
    claim: { text: "LicenseLift calls the halftone 'a fresh artistic statement.' It undersold Cabral to Cabral's own client for the identical purpose." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S12",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Studio Voss v. CoverCrib Media",
    era: "2020s",
    year: 2241,
    summary:
      "CoverCrib repainted Voss's album-shoot portrait into a flat pop-art panel and licensed it as another label's single artwork — album covers, the exact market Voss shoots for.",
    works: {
      original: { title: "'B-Side' (photo)", kind: "photo", caption: "Voss's licensed album portrait", year: 2231 },
      accused: { title: "'B-Side' (pop panel)", kind: "album", caption: "Repainted, licensed as cover art", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Studio Voss", "VA-2-231-407", 2231),
    claim: {
      text: "CoverCrib invokes the Parody Rule, calling the panel 'transformative.' It parodies nothing and lands in the same album-cover market as Voss.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Threshold distractor: wrong venue (R-VENUE) ---
  {
    id: "L21-S13",
    caption: "GlyphMark v. BrandBorrow",
    era: "2020s",
    year: 2241,
    summary:
      "GlyphMark is furious a rival's studio uses a confusingly similar name and stylized wordmark 'stealing our clients.' The complaint is about brand confusion, not copying of a creative image.",
    works: {
      original: { title: "'GLYPHMARK' (wordmark)", kind: "logo", caption: "Studio brand name + wordmark", year: 2224 },
      accused: { title: "'GLYFMARK' (wordmark)", kind: "logo", caption: "Rival studio's similar brand", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("GlyphMark", "—", 2224),
    claim: { text: "GlyphMark says the rival's name and wordmark 'confuse our clients and steal our brand.' That is a trademark complaint — wrong body of law." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S14",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Portraitist Nyx v. StencilSteal",
    era: "2020s",
    year: 2241,
    summary:
      "StencilSteal cut Nyx's registered portrait into a two-tone stencil and licensed prints to the same publicity market Nyx serves — press kits and covers for the same performer.",
    works: {
      original: { title: "'The Frontwoman' (photo)", kind: "photo", caption: "Nyx's registered publicity portrait", year: 2228 },
      accused: { title: "'The Frontwoman' (stencil)", kind: "photo", caption: "Two-tone stencil licensed for publicity", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Portraitist Nyx", "VA-2-228-215", 2228),
    claim: { text: "StencilSteal says a stencil is 'its own creation.' It licensed Nyx's portrait for the same publicity use, competing directly with Nyx." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // === Counter-example (FAIR_USE) ===
  {
    id: "L21-S15",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Photographer Aldo v. Provocateur Sund",
    era: "2020s",
    year: 2241,
    summary:
      "Sund reworked Aldo's glossy energy-company portrait into a grim gallery diptych that ridicules that photo's corporate flattery — commentary aimed squarely at the image, shown as ticketed art, never licensed for publicity.",
    works: {
      original: { title: "'The Chairman' (photo)", kind: "photo", caption: "Aldo's licensed corporate portrait", year: 2229 },
      accused: { title: "'The Chairman, Undone'", kind: "sculpture", caption: "A gallery diptych mocking the portrait", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Photographer Aldo", "VA-2-229-119", 2229),
    claim: { text: "Sund copies the portrait to skewer its flattery of power — a critique of the original itself, for a distinct purpose, with no competing license." },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L21-S16",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Documentarian Reyes v. ScreenScrape Arts",
    era: "2020s",
    year: 2241,
    summary:
      "ScreenScrape silkscreened Reyes's documentary portrait of an activist and licensed it to the same nonprofit's campaign posters — the exact use Reyes licenses for.",
    works: {
      original: { title: "'The Organizer' (photo)", kind: "photo", caption: "Reyes's licensed documentary portrait", year: 2230 },
      accused: { title: "'The Organizer' (screenprint)", kind: "photo", caption: "Silkscreened for campaign posters", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Documentarian Reyes", "VA-2-230-770", 2230),
    claim: { text: "ScreenScrape calls the print 'a movement icon.' It serves the identical campaign-poster purpose Reyes licenses — same market, competing use." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Threshold distractor: broken ownership (R-OWNERSHIP) ---
  {
    id: "L21-S17",
    caption: "AgencyHoldings v. GalleryGrab",
    era: "2020s",
    year: 2241,
    summary:
      "AgencyHoldings sues over a portrait, but the certificate names the staff photographer — a work-made-for-hire the agency never took assignment of. The chain of title is broken.",
    works: {
      original: { title: "'House Style' (photo)", kind: "photo", caption: "Registered to the staff photographer", year: 2226 },
      accused: { title: "'House Style' (edit)", kind: "photo", caption: "A recolored re-license", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("Photographer on staff", "VA-2-226-508", 2226),
    claim: { text: "AgencyHoldings sues, but the copyright sits with the named photographer and was never assigned to the agency. It does not own the right it asserts." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S18",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photog Sable v. Duotone Devs",
    era: "2020s",
    year: 2241,
    summary:
      "Duotone Devs traced Sable's magazine portrait into a two-color vector and re-licensed it to a rival title for its cover — the same editorial use, resold.",
    works: {
      original: { title: "'The Ingenue' (photo)", kind: "photo", caption: "Sable's licensed magazine portrait", year: 2231 },
      accused: { title: "'The Ingenue' (vector)", kind: "photo", caption: "Two-color trace, licensed as a cover", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photog Sable", "VA-2-231-902", 2231),
    claim: {
      text: "Duotone Devs cites the Parody Rule and calls the vector 'new expression.' It targets nothing — it licenses Sable's portrait to a rival magazine for the same purpose.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S19",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Portraitist Quill v. Halftone House",
    era: "2020s",
    year: 2241,
    summary:
      "Halftone House stippled Quill's registered portrait of a comedian into a newsprint dot pattern and licensed it as press art for the same comedian's tour — Quill's own market.",
    works: {
      original: { title: "'The Headliner' (photo)", kind: "photo", caption: "Quill's registered tour portrait", year: 2227 },
      accused: { title: "'The Headliner' (newsprint)", kind: "photo", caption: "Stippled, licensed as press art", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Portraitist Quill", "VA-2-227-116", 2227),
    claim: { text: "Halftone House says the dots 'reinvent the image.' It reinvents nothing about the market — same portrait, same tour, same purpose." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // === Counter-example (FAIR_USE) ===
  {
    id: "L21-S20",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Photographer Hartt v. Essayist Vega",
    era: "2020s",
    year: 2241,
    summary:
      "Vega built a video essay around Hartt's iconic war photograph, re-staging it in miniature to interrogate how that very image was used as propaganda — a critique of the photo itself, screened as scholarship, no license sold.",
    works: {
      original: { title: "'The Advance' (photo)", kind: "photo", caption: "Hartt's iconic wartime photo", year: 2225 },
      accused: { title: "'The Advance, Re-Staged'", kind: "film", caption: "A critical video essay on the photo", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Photographer Hartt", "VA-2-225-330", 2225),
    claim: { text: "Vega copies Hartt's photo to dissect its use as propaganda — commentary on the original, for scholarship, a wholly distinct purpose from Hartt's licensing." },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },

  // --- Threshold distractor: accused predates original (R-INDEPENDENT) ---
  {
    id: "L21-S21",
    caption: "Latecomer Bex v. InkjetIcon",
    era: "2020s",
    year: 2241,
    summary:
      "Bex accuses InkjetIcon of copying her portrait — but InkjetIcon's print is dated three years before Bex's photo was ever taken. There was nothing to copy.",
    works: {
      original: { title: "'The Muse' (photo)", kind: "photo", caption: "Bex's portrait, shot 2238", year: 2238 },
      accused: { title: "'The Muse' (print)", kind: "photo", caption: "InkjetIcon's print, dated 2235", year: 2235 },
    },
    factors: F.infringing,
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Latecomer Bex", "VA-2-238-221", 2238),
    claim: { text: "Bex says InkjetIcon copied her portrait — but its print predates her photo by three years. Copying is impossible; this is independent creation." },
    controllingPrecedentId: "R-INDEPENDENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S22",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Okonkwo v. SepiaSwipe",
    era: "2020s",
    year: 2241,
    summary:
      "SepiaSwipe toned Okonkwo's editorial portrait into a warm monochrome and licensed it to the same lifestyle magazine as a feature image — same purpose, same buyer.",
    works: {
      original: { title: "'At Home' (photo)", kind: "photo", caption: "Okonkwo's licensed editorial portrait", year: 2232 },
      accused: { title: "'At Home' (sepia)", kind: "photo", caption: "Toned and licensed as a feature", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Okonkwo", "VA-2-232-604", 2232),
    claim: { text: "SepiaSwipe says a tone shift 'changes the whole mood.' Mood aside, it sold the same portrait to the same magazine for the same feature slot." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Straight verbatim infringement (R-COPYING) ---
  {
    id: "L21-S23",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Photographer Ferro v. PrintPoacher",
    era: "2020s",
    year: 2241,
    summary:
      "PrintPoacher lifted Ferro's registered portrait and sold framed reproductions verbatim — no crop, no color, no comment. A clean copy for cash.",
    works: {
      original: { title: "'The Laureate' (photo)", kind: "photo", caption: "Ferro's registered portrait", year: 2233 },
      accused: { title: "'The Laureate' (repro)", kind: "photo", caption: "Verbatim framed reproductions", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Photographer Ferro", "VA-2-233-880", 2233),
    claim: { text: "PrintPoacher reproduced Ferro's portrait exactly and sold it framed. No transformation, no defense — the whole heart of the work, taken." },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S24",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Lund v. NeonNick Studio",
    era: "2020s",
    year: 2241,
    summary:
      "NeonNick flooded Lund's registered portrait with an acid-green screen and licensed the result to the same festival's poster program Lund shoots — a competing license, differently colored.",
    works: {
      original: { title: "'The Closer' (photo)", kind: "photo", caption: "Lund's registered festival portrait", year: 2229 },
      accused: { title: "'The Closer' (neon)", kind: "photo", caption: "Acid-green wash, licensed as a poster", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Lund", "VA-2-229-556", 2229),
    claim: {
      text: "NeonNick cites the Parody Rule, calling the neon 'a bold reinterpretation.' It reinterprets nothing — it competes with Lund in Lund's own festival-poster market.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Threshold distractor: not copyrightable (baker-selden) ---
  {
    id: "L21-S25",
    caption: "Technique Mireles v. MontageMob",
    era: "2020s",
    year: 2241,
    summary:
      "Mireles sues over the lighting technique and three-quarter pose she 'invented,' not any particular image. A method and a pose are ideas, not protected expression.",
    works: {
      original: { title: "'The Mireles Setup' (method)", kind: "form", caption: "A lighting technique + pose recipe", year: 2226 },
      accused: { title: "'Same Setup' (photos)", kind: "photo", caption: "Portraits shot the same way", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    copyrightable: false,
    registration: reg("Technique Mireles", "VA-2-226-000", 2226),
    claim: { text: "Mireles claims ownership of the lighting method and the pose itself. A technique or idea is not protectable — only a specific image would be." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S26",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Chao v. PantoneParasite",
    era: "2020s",
    year: 2241,
    summary:
      "PantoneParasite posterized Chao's registered portrait into flat blocks and licensed it to the same news weekly Chao supplies — an editorial cover, the identical purpose.",
    works: {
      original: { title: "'The Nominee' (photo)", kind: "photo", caption: "Chao's licensed news portrait", year: 2234 },
      accused: { title: "'The Nominee' (blocks)", kind: "photo", caption: "Posterized, licensed as a cover", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Chao", "VA-2-234-118", 2234),
    claim: { text: "PantoneParasite says flat blocks make it 'graphic art.' It licensed the same portrait to the same weekly for the same cover — that is the same purpose." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // === Counter-example (FAIR_USE) ===
  {
    id: "L21-S27",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Photographer Delgado v. Caricaturist Popa",
    era: "2020s",
    year: 2241,
    summary:
      "Popa reworked Delgado's slick campaign portrait into a savage caricature that mocks that photo's airbrushed dishonesty — aimed at the image itself, printed in a satire zine, never sold as a competing portrait.",
    works: {
      original: { title: "'The Candidate' (photo)", kind: "photo", caption: "Delgado's licensed campaign portrait", year: 2233 },
      accused: { title: "'The Candidate' (caricature)", kind: "book", caption: "A satire-zine caricature of the photo", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Photographer Delgado", "VA-2-233-441", 2233),
    claim: { text: "Popa copies the portrait to ridicule its airbrushed spin — a parody targeting the original, for satire, not a competing campaign license." },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L21-S28",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Ruiz v. GicléeGrab",
    era: "2020s",
    year: 2241,
    summary:
      "GicléeGrab high-contrast-inverted Ruiz's registered portrait and sold gallery-grade prints marketed as collectible celebrity art — the collectible-print market Ruiz licenses into.",
    works: {
      original: { title: "'The Legend' (photo)", kind: "photo", caption: "Ruiz's registered celebrity portrait", year: 2228 },
      accused: { title: "'The Legend' (inverted)", kind: "photo", caption: "Inverted, sold as collectible prints", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Ruiz", "VA-2-228-773", 2228),
    claim: { text: "GicléeGrab says inversion 'creates a new object.' The object serves the same collectible-portrait purpose and competes in the same print market as Ruiz." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Threshold distractor: public domain #2 (R-TERM) ---
  {
    id: "L21-S29",
    caption: "'Foundation' Stavros v. ScreenSteal",
    era: "2020s",
    year: 2241,
    summary:
      "A foundation claims rights in a centuries-old portrait painting that ScreenSteal recolored for a spread. The painting's term expired long ago — it belongs to the public.",
    works: {
      original: { title: "'The Merchant' (painting)", kind: "sculpture", caption: "A public-domain portrait painting", year: 1688 },
      accused: { title: "'The Merchant' (recolored)", kind: "photo", caption: "Recolored for an editorial spread", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    registration: reg("Stavros Foundation", "—", 1688),
    claim: { text: "The foundation asserts a right in the old portrait. Its copyright lapsed centuries ago — the painting is public domain and free for anyone to recolor." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S30",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Ng v. VectorVulture",
    era: "2020s",
    year: 2241,
    summary:
      "VectorVulture flattened Ng's registered portrait into a poster-art vector and licensed it to the same streaming service's key art that Ng shot the promo for — same purpose, resold cheaper.",
    works: {
      original: { title: "'The Lead' (photo)", kind: "photo", caption: "Ng's licensed promotional portrait", year: 2235 },
      accused: { title: "'The Lead' (vector)", kind: "photo", caption: "Flattened, licensed as key art", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Ng", "VA-2-235-902", 2235),
    claim: {
      text: "VectorVulture cites the Parody Rule and calls the vector 'poster art in its own right.' It parodies nothing — it undercuts Ng in Ng's own key-art market.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S31",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Oyelaran v. CollageCon",
    era: "2020s",
    year: 2241,
    summary:
      "CollageCon tiled Oyelaran's registered portrait into a repeating grid and licensed the pattern as cover art to the same magazine group — the exact editorial market Oyelaran works in.",
    works: {
      original: { title: "'The Virtuoso' (photo)", kind: "photo", caption: "Oyelaran's licensed editorial portrait", year: 2230 },
      accused: { title: "'The Virtuoso' (grid)", kind: "photo", caption: "Tiled, licensed as cover art", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Oyelaran", "VA-2-230-338", 2230),
    claim: { text: "CollageCon says repetition 'makes a new statement.' The statement is the same portrait, licensed to the same magazines for the same covers." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // === Counter-example (FAIR_USE) ===
  {
    id: "L21-S32",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Photographer Pryce v. Provocateur Sund",
    era: "2020s",
    year: 2241,
    summary:
      "Sund cut Pryce's glamorous luxury-brand portrait into a gallery collage that indicts that image's fantasy of wealth — commentary on the photo itself, exhibited for admission, never licensed as advertising.",
    works: {
      original: { title: "'The Heiress' (photo)", kind: "photo", caption: "Pryce's licensed luxury portrait", year: 2231 },
      accused: { title: "'The Heiress, Cut Up'", kind: "sculpture", caption: "A gallery collage critiquing the image", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Photographer Pryce", "VA-2-231-662", 2231),
    claim: { text: "Sund copies the portrait to attack its fantasy of wealth — a critique aimed at the original, exhibited as art, not sold into Pryce's ad market." },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },

  // --- Threshold distractor: forged registration #2 (R-REGISTRATION) ---
  {
    id: "L21-S33",
    caption: "IconVault v. TintThief",
    era: "2020s",
    year: 2241,
    summary:
      "IconVault brandishes a certificate for its portrait — but the seal is a scan, the number carries a class prefix the Bureau never issued, and it is dated a year the office was shuttered.",
    works: {
      original: { title: "'The Starlet' (photo)", kind: "photo", caption: "Portrait allegedly registered 2232", year: 2232 },
      accused: { title: "'The Starlet' (tinted)", kind: "photo", caption: "A tinted re-license", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("IconVault", "ZZ-0-000-000", 2232, false),
    claim: { text: "IconVault waves a certificate — but the seal is scanned, the class prefix is impossible, and the date is off. The registration is invalid on its face." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S34",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Task v. ScreenSteal",
    era: "2020s",
    year: 2241,
    summary:
      "ScreenSteal silkscreened Task's registered portrait into a four-color repeat and licensed it to the same magazine's anniversary cover — the identical purpose, the identical buyer.",
    works: {
      original: { title: "'The Founder' (photo)", kind: "photo", caption: "Task's licensed magazine portrait", year: 2226 },
      accused: { title: "'The Founder' (repeat)", kind: "photo", caption: "Four-color silkscreen, licensed as a cover", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Task", "VA-2-226-771", 2226),
    claim: { text: "ScreenSteal says the repeat is 'homage, not copying.' Homage or not, it licensed Task's portrait to Task's own magazine for the same cover purpose." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S35",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Ivano v. ColorwayCrooks",
    era: "2020s",
    year: 2241,
    summary:
      "ColorwayCrooks issued Ivano's registered portrait in ten recolored 'editions' and licensed the set to the same fashion house's lookbook Ivano shot — same commercial purpose, ten times over.",
    works: {
      original: { title: "'The Model' (photo)", kind: "photo", caption: "Ivano's licensed fashion portrait", year: 2232 },
      accused: { title: "'The Model' (ten colorways)", kind: "photo", caption: "Recolored editions, licensed for a lookbook", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Ivano", "VA-2-232-119", 2232),
    claim: { text: "ColorwayCrooks says ten palettes make ten new works. Ten palettes, one purpose — the same fashion-lookbook market Ivano already licenses into." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Threshold distractor: wrong venue #2 (R-VENUE) ---
  {
    id: "L21-S36",
    caption: "TradeDress Bergström v. BrandBorrow",
    era: "2020s",
    year: 2241,
    summary:
      "Bergström complains a rival's product packaging copies the shape and color scheme that customers associate with its brand. That is a trade-dress dispute, not a copyright claim over a creative image.",
    works: {
      original: { title: "'The Bottle' (trade dress)", kind: "logo", caption: "Brand's distinctive packaging", year: 2223 },
      accused: { title: "'The Knockoff' (packaging)", kind: "logo", caption: "A rival's similar packaging", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("Bergström Brands", "—", 2223),
    claim: { text: "Bergström says the packaging 'confuses shoppers about the source.' Source confusion over product get-up is trademark/trade-dress — wrong body of law." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === Counter-example (FAIR_USE) ===
  {
    id: "L21-S37",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Photographer Chandra v. Satirist Boon",
    era: "2020s",
    year: 2241,
    summary:
      "Boon rebuilt Chandra's tourism-board sunset portrait as a bleak gallery diorama that mocks that image's manufactured paradise — targeting the photo itself, shown as ticketed art, no license into the tourism market.",
    works: {
      original: { title: "'Paradise' (photo)", kind: "photo", caption: "Chandra's licensed tourism portrait", year: 2229 },
      accused: { title: "'Paradise, Sold Out'", kind: "sculpture", caption: "A gallery diorama mocking the image", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Photographer Chandra", "VA-2-229-770", 2229),
    claim: { text: "Boon copies the sunset shot to skewer its manufactured paradise — a parody of the original, exhibited as art, never sold as tourism promotion." },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L21-S38",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Rood v. SepiaSwipe",
    era: "2020s",
    year: 2241,
    summary:
      "SepiaSwipe antiqued Rood's registered band portrait and licensed the toned version to the same label's reissue campaign Rood shot the originals for — same purpose, resold.",
    works: {
      original: { title: "'The Quartet' (photo)", kind: "photo", caption: "Rood's licensed band portrait", year: 2227 },
      accused: { title: "'The Quartet' (antiqued)", kind: "album", caption: "Toned, licensed for a reissue", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Rood", "VA-2-227-556", 2227),
    claim: {
      text: "SepiaSwipe cites the Parody Rule and calls the antique tone 'a nostalgic reinvention.' It reinvents nothing about the purpose — the same reissue market Rood licenses into.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S39",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Amaru v. GicléeGrab",
    era: "2020s",
    year: 2241,
    summary:
      "GicléeGrab overpainted Amaru's registered dancer portrait in loose strokes and licensed the 'painterly' version to the same ballet company's season posters — Amaru's market exactly.",
    works: {
      original: { title: "'The Principal' (photo)", kind: "photo", caption: "Amaru's licensed dance portrait", year: 2231 },
      accused: { title: "'The Principal' (painterly)", kind: "photo", caption: "Overpainted, licensed as season posters", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Amaru", "VA-2-231-118", 2231),
    claim: { text: "GicléeGrab says brushstrokes make it 'a painting, not a photo.' Medium aside, it serves the same season-poster purpose in the same market as Amaru." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Threshold distractor: broken ownership #2 (R-OWNERSHIP) ---
  {
    id: "L21-S40",
    caption: "Syndicate Voll v. PrintPoacher",
    era: "2020s",
    year: 2241,
    summary:
      "A syndicate sues over a portrait, but the assignment it relies on was never recorded and the certificate still names the freelance photographer. The chain of title never reached the syndicate.",
    works: {
      original: { title: "'The Rookie' (photo)", kind: "photo", caption: "Registered to the freelance photographer", year: 2234 },
      accused: { title: "'The Rookie' (edit)", kind: "photo", caption: "A recolored re-license", year: 2241 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("Freelance photographer", "VA-2-234-903", 2234),
    claim: { text: "The syndicate sues on an unrecorded assignment; the certificate still names the freelancer. It does not own the right it is asserting." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L21-S41",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Solene v. InkjetIcon",
    era: "2020s",
    year: 2241,
    summary:
      "InkjetIcon threshold-processed Solene's registered portrait into stark black-and-white and licensed it to the same newspaper's op-ed section Solene supplies — the identical editorial purpose.",
    works: {
      original: { title: "'The Columnist' (photo)", kind: "photo", caption: "Solene's licensed op-ed portrait", year: 2233 },
      accused: { title: "'The Columnist' (threshold)", kind: "photo", caption: "High-contrast, licensed as op-ed art", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Solene", "VA-2-233-215", 2233),
    claim: { text: "InkjetIcon says stark contrast 'is a statement.' The statement lands in the same op-ed market, for the same purpose, competing with Solene." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // === Counter-example (FAIR_USE) ===
  {
    id: "L21-S42",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Photographer Wray v. Essayist Vega",
    era: "2020s",
    year: 2241,
    summary:
      "Vega embedded Wray's viral disaster photograph in a critical documentary that interrogates how that very image was monetized as tragedy spectacle — commentary on the photo itself, screened as journalism, no competing license.",
    works: {
      original: { title: "'The Aftermath' (photo)", kind: "photo", caption: "Wray's viral news photo", year: 2236 },
      accused: { title: "'Selling The Aftermath'", kind: "film", caption: "A critical documentary on the photo", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Photographer Wray", "VA-2-236-441", 2236),
    claim: { text: "Vega copies Wray's photo to critique its monetization as spectacle — a distinct journalistic purpose, commenting on the original, not reselling it." },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L21-S43",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Bly v. CollageCon",
    era: "2020s",
    year: 2241,
    summary:
      "CollageCon cut Bly's registered athlete portrait into a pop-art panel and licensed it to the same sports magazine's cover — the exact market Bly shoots for.",
    works: {
      original: { title: "'The Champion' (photo)", kind: "photo", caption: "Bly's licensed sports portrait", year: 2230 },
      accused: { title: "'The Champion' (panel)", kind: "photo", caption: "Pop-art panel, licensed as a cover", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Bly", "VA-2-230-662", 2230),
    claim: { text: "CollageCon says the panel is 'a new sports icon.' Icon or not, it licenses Bly's portrait to Bly's own magazine for the same cover purpose." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S44",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Idris v. PantoneParasite",
    era: "2020s",
    year: 2241,
    summary:
      "PantoneParasite gradient-mapped Idris's registered portrait into a sunset palette and licensed it to the same festival lineup poster Idris was hired to shoot — same purpose, resold.",
    works: {
      original: { title: "'The Opener' (photo)", kind: "photo", caption: "Idris's licensed festival portrait", year: 2235 },
      accused: { title: "'The Opener' (gradient)", kind: "photo", caption: "Gradient-mapped, licensed as a lineup poster", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Idris", "VA-2-235-556", 2235),
    claim: { text: "PantoneParasite says the gradient 'reimagines the mood.' It reimagines nothing about the market — the same lineup poster, the same purpose as Idris." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // --- Late same-purpose variety ---
  {
    id: "L21-S45",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Ostrow v. ScreenScrape Arts",
    era: "2020s",
    year: 2241,
    summary:
      "ScreenScrape silkscreened Ostrow's registered portrait of a director into a three-panel set and licensed it to the same film magazine's retrospective feature Ostrow shot for — the identical editorial purpose.",
    works: {
      original: { title: "'The Auteur' (photo)", kind: "photo", caption: "Ostrow's licensed film-magazine portrait", year: 2228 },
      accused: { title: "'The Auteur' (triptych)", kind: "photo", caption: "Silkscreen triptych, licensed for a feature", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Ostrow", "VA-2-228-119", 2228),
    claim: { text: "ScreenScrape says three panels 'tell a new story.' The story is the same portrait, licensed to the same magazine, for the same retrospective purpose." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S46",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Vane-Roy v. VectorVulture",
    era: "2020s",
    year: 2241,
    summary:
      "VectorVulture flattened Vane-Roy's registered chef portrait into flat cel-shaded art and licensed it to the same food magazine's cover slot Vane-Roy was commissioned for — same market, same purpose.",
    works: {
      original: { title: "'The Chef' (photo)", kind: "photo", caption: "Vane-Roy's licensed food-magazine portrait", year: 2232 },
      accused: { title: "'The Chef' (cel-shade)", kind: "photo", caption: "Cel-shaded, licensed as a cover", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Vane-Roy", "VA-2-232-338", 2232),
    claim: { text: "VectorVulture says cel-shading 'is illustration, not photography.' Style aside, it competes with Vane-Roy for the same magazine cover, the same purpose." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },

  // === Counter-example (FAIR_USE) ===
  {
    id: "L21-S47",
    decisiveFactorKeys: TRANSFORMATIVE_KEYS,
    caption: "Photographer Kestrel v. Provocateur Sund",
    era: "2020s",
    year: 2241,
    summary:
      "Sund rebuilt Kestrel's registered supermodel portrait as a distorted gallery sculpture that skewers that image's impossible beauty standard — a critique of the photo itself, admission-only, never licensed for fashion.",
    works: {
      original: { title: "'The Face' (photo)", kind: "photo", caption: "Kestrel's licensed fashion portrait", year: 2230 },
      accused: { title: "'The Face, Warped'", kind: "sculpture", caption: "A gallery sculpture critiquing the image", year: 2241 },
    },
    factors: F.parody,
    ...clean,
    registration: reg("Photographer Kestrel", "VA-2-230-773", 2230),
    claim: { text: "Sund copies the portrait to attack its beauty myth — commentary on the original, exhibited as art, not licensed into Kestrel's fashion market." },
    controllingPrecedentId: "campbell-acuff",
    baselineRuling: "INFRINGES",
    flips: PARODY_ONLY,
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L21-S48",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Halloway v. ColorwayCrooks",
    era: "2020s",
    year: 2241,
    summary:
      "ColorwayCrooks solarized Halloway's registered portrait of a laureate and licensed it to the same prize committee's program cover Halloway had shot — the identical commercial purpose.",
    works: {
      original: { title: "'The Laureate II' (photo)", kind: "photo", caption: "Halloway's licensed prize portrait", year: 2234 },
      accused: { title: "'The Laureate II' (solarized)", kind: "photo", caption: "Solarized, licensed as a program cover", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Halloway", "VA-2-234-556", 2234),
    claim: { text: "ColorwayCrooks says solarizing 'inverts the meaning.' Meaning aside, it licensed the same portrait to the same committee for the same program cover." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S49",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Marlowe v. GlamGrab Studio",
    era: "2020s",
    year: 2241,
    summary:
      "GlamGrab crosshatched Marlowe's registered portrait into a faux-etching and licensed it to the same literary journal's cover Marlowe supplies — same editorial purpose, same buyer.",
    works: {
      original: { title: "'The Novelist' (photo)", kind: "photo", caption: "Marlowe's licensed literary portrait", year: 2229 },
      accused: { title: "'The Novelist' (etching)", kind: "photo", caption: "Faux-etching, licensed as a cover", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Marlowe", "VA-2-229-662", 2229),
    claim: {
      text: "GlamGrab cites the Parody Rule and calls the etching 'a scholarly homage.' It comments on nothing — it competes with Marlowe for the same journal cover.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
  {
    id: "L21-S50",
    decisiveFactorKeys: SAME_PURPOSE_KEYS,
    caption: "Photographer Sato v. PopPrint Studio",
    era: "2020s",
    year: 2241,
    summary:
      "PopPrint silkscreened Sato's registered portrait of a pop icon in candy colors and licensed it to the same fan-magazine group's tribute issue Sato shoots for — the exact commercial purpose.",
    works: {
      original: { title: "'The Idol' (photo)", kind: "photo", caption: "Sato's licensed fan-magazine portrait", year: 2231 },
      accused: { title: "'The Idol' (candy)", kind: "photo", caption: "Candy-color silkscreen, licensed for a tribute issue", year: 2241 },
    },
    factors: samePurpose,
    ...clean,
    registration: reg("Photographer Sato", "VA-2-231-771", 2231),
    claim: { text: "PopPrint says candy colors make it 'iconic pop art.' The market is unchanged — the same fan-magazine tribute Sato licenses into, for the same purpose." },
    controllingPrecedentId: "warhol-goldsmith",
    baselineRuling: "INFRINGES",
    flips: WARHOL_CHAIN,
    intendedRuling: "INFRINGES",
  },
];

// ---------------------------------------------------------------------------
// The boss — the real landmark, with the mis-citation gotcha and real party names.
// ---------------------------------------------------------------------------

const boss: Case = {
  id: "L21-BOSS",
  decisiveFactorKeys: SAME_PURPOSE_KEYS,
  caption: "Goldsmith v. Andy Warhol Foundation",
  era: "2020s",
  year: 2241,
  summary:
    "A rock photographer licensed a studio portrait of a musician to a magazine for a single illustration. Years later a famous artist's foundation licensed his silkscreen of that same portrait to another magazine as a cover — the same use, the same market. The photographer was never paid for it.",
  works: {
    original: { title: "'Prince' (photo)", kind: "photo", caption: "Goldsmith's 1981-style studio portrait", year: 2221 },
    accused: { title: "'Orange Prince' (silkscreen)", kind: "photo", caption: "The portrait silkscreened, licensed as a cover", year: 2224 },
  },
  factors: samePurpose,
  ...clean,
  registration: reg("L. Goldsmith", "VA-2-221-508", 2221),
  claim: {
    text: "The Foundation argues the silkscreen adds a new meaning — flat, iconic, mass-produced — and cites the Parody Rule as transformative fair use. But it licensed the image to a magazine for the very purpose Goldsmith licenses hers: to illustrate an article about the musician.",
    citedPrecedentId: "campbell-acuff",
    citedCorrectly: false,
  },
  controllingPrecedentId: "warhol-goldsmith",
  baselineRuling: "INFRINGES",
  flips: WARHOL_CHAIN,
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "Andy Warhol Foundation v. Goldsmith (2023)",
    text: "Lynn Goldsmith photographed Prince in 1981; Andy Warhol silkscreened her portrait, and decades later his Foundation licensed 'Orange Prince' to a magazine — the same use Goldsmith licenses her photos for. The Supreme Court held 7–2 that sharing that commercial purpose meant the first fair-use factor favored Goldsmith, however much Warhol changed the image. Transformative meaning was no longer a free pass: appropriation art now has to answer for what the copy is *for*.",
  },
};

// ---------------------------------------------------------------------------
// The level + the master module.
// ---------------------------------------------------------------------------

const level: Level = {
  id: "L21",
  title: "The Purpose Rule",
  era: "2020s",
  workingPrecedentId: "warhol-goldsmith",
  canonizes: "warhol-goldsmith",
  synopses,
  boss,
};

const master: MasterModule = {
  chronoIndex: 15,
  precedent,
  level,
};

export default master;
