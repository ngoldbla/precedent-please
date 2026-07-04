/**
 * MASTER — The Classroom Rule (boss: Cambridge University Press v. Patton, 2014).
 *
 * Doctrine taught: copying a LIMITED, non-substitutional excerpt for nonprofit
 * teaching can be fair use — but education is not a blank check. It is fact-specific
 * and turns on two questions: how much was taken, and whether the copy replaces a
 * sale the publisher would have made (the licensing market). Small excerpt, no
 * substitution → FAIR USE; whole chapters / the heart of the required text that
 * displaces the purchase → INFRINGES.
 *
 * Self-contained module (docs/CASE_FACTORY.md §5). The glob registry collects it and
 * appends the precedent/level in `chronoIndex` order. Correctness lives entirely in
 * the skeleton (`baselineRuling` + `flips` + `intendedRuling`), which the content-
 * integrity tests re-grade through the real engine; the prose never touches grading.
 */

import { clean, F, reg } from "../authoring";
import type { Case, Factors, MasterModule, Registration } from "../authoring";

type Works = Case["works"];

// ---------------------------------------------------------------------------
// Factor presets for the classroom fight (the four §107 factors as booleans).
// ---------------------------------------------------------------------------

/** A small, non-substitutional teaching excerpt: nonprofit, minor take, no market harm. */
const eduExcerpt: Factors = {
  purpose: { commercial: false, transformative: false },
  nature: { creative: false, unpublished: false },
  amount: { substantial: false, heart: false },
  market: { substitutes: false },
};

/** Wholesale course copying: nonprofit in name, but takes the heart and replaces the sale. */
const eduWholesale: Factors = {
  purpose: { commercial: false, transformative: false },
  nature: { creative: false, unpublished: false },
  amount: { substantial: true, heart: true },
  market: { substitutes: true },
};

/** The two chips that decide a limited-excerpt fair use: small take + no substitution. */
const EXCERPT_KEYS = ["amount.substantial", "market.substitutes"];
/** The two chips that sink wholesale copying: takes the heart + replaces the sale. */
const WHOLESALE_KEYS = ["amount.heart", "market.substitutes"];

/** The single flip every on-doctrine excerpt carries once the Classroom Rule is in force. */
const CLASSROOM_FLIP = [{ precedentId: "cambridge-patton", ruling: "FAIR_USE" as const }];

// ---------------------------------------------------------------------------
// Builders — the skeleton is fixed per case-function so the answer key is correct
// by construction; each call supplies only bespoke prose + exhibits.
// ---------------------------------------------------------------------------

/** On-doctrine: a limited, non-substitutional educational excerpt → FAIR USE. */
function excerpt(
  id: string,
  year: number,
  caption: string,
  summary: string,
  works: Works,
  registration: Registration,
  claimText: string,
  factors: Factors = eduExcerpt,
): Case {
  return {
    id,
    caption,
    era: "2010s",
    year,
    summary,
    works,
    factors,
    ...clean,
    registration,
    claim: { text: claimText },
    controllingPrecedentId: "cambridge-patton",
    baselineRuling: "INFRINGES",
    flips: CLASSROOM_FLIP,
    intendedRuling: "FAIR_USE",
    decisiveFactorKeys: EXCERPT_KEYS,
  };
}

/** Counter-example: whole chapters / the heart of the required text, a market substitute → INFRINGES. */
function wholesale(
  id: string,
  year: number,
  caption: string,
  summary: string,
  works: Works,
  registration: Registration,
  claimText: string,
  factors: Factors = eduWholesale,
): Case {
  return {
    id,
    caption,
    era: "2010s",
    year,
    summary,
    works,
    factors,
    ...clean,
    registration,
    claim: { text: claimText },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
    decisiveFactorKeys: WHOLESALE_KEYS,
  };
}

/** Threshold distractor: a grammar-rule DISMISS before the factors ever matter. */
function dismiss(
  id: string,
  year: number,
  caption: string,
  summary: string,
  works: Works,
  registration: Registration,
  claimText: string,
  controllingPrecedentId: string,
  gate: Partial<Case>,
): Case {
  return {
    id,
    caption,
    era: "2010s",
    year,
    summary,
    works,
    factors: eduWholesale,
    ...clean,
    registration,
    claim: { text: claimText },
    controllingPrecedentId,
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
    ...gate,
  };
}

// ===========================================================================
// PRECEDENT — The Classroom Rule (canonized by beating the boss).
// ===========================================================================

const precedent: MasterModule["precedent"] = {
  id: "cambridge-patton",
  title: "The Classroom Rule",
  era: "2010s",
  baseline: false,
  plainText:
    "Copying a limited, non-substitutional excerpt for nonprofit teaching can be fair use — but education is not a blank check. The more you take, and the more the copy replaces a sale the publisher would have made, the less it is fair. A small excerpt for the classroom that doesn't substitute for the book: FAIR USE.",
  authenticText:
    "Nonprofit educational use weighs in favor of fair use, but no single factor is dispositive and no mechanical percentage decides the question. Each excerpt is analyzed individually across all four factors; the fourth — market effect, including harm to an established licensing market — carries significant weight when the copying supplants the purchase of the work.",
  realCase: "Cambridge University Press v. Patton (2014)",
  year: 2014,
  realQuote:
    "Fair use in the classroom is not a mechanical determination — each instance of copying must be weighed individually under all four factors.",
  narrows: ["R-COPYING"],
};

// ===========================================================================
// SYNOPSES — the 50-drill pool (docs/CASE_FACTORY.md §5 mix).
// ===========================================================================

const synopses: Case[] = [
  // -------------------------------------------------------------------------
  // ON-DOCTRINE (27) — limited, non-substitutional teaching excerpts → FAIR USE.
  // -------------------------------------------------------------------------
  excerpt(
    "L15-S1", 2237,
    "Athenaeum Press v. Westmarch University",
    "Westmarch posted one chapter of a thirty-chapter economics textbook to a password-locked course site for a single term. Students still bought the book.",
    {
      original: { title: "Foundations of Markets", kind: "book", caption: "A 30-chapter economics text", year: 2231 },
      accused: { title: "ECON 210 e-reserve", kind: "book", caption: "One chapter, one term, one class", year: 2237 },
    },
    reg("Athenaeum Press", "TX-8-231-004", 2231),
    "Athenaeum calls every download 'theft of our list.' But it is a single chapter, locked to one class, and no student skipped buying the book.",
  ),
  excerpt(
    "L15-S2", 2237,
    "Quillmark Press v. Professor Aldous",
    "Professor Aldous uploaded eight pages of a sociology reader to the class site so students could annotate them before seminar.",
    {
      original: { title: "The Social Weave", kind: "book", caption: "A sociology reader", year: 2230 },
      accused: { title: "SOC 305 handout", kind: "book", caption: "Eight pages, posted for one seminar", year: 2237 },
    },
    reg("Quillmark Press", "TX-8-230-118", 2230),
    "Quillmark insists 'any upload is piracy.' The take is eight pages of a long book, for one seminar's discussion.",
  ),
  excerpt(
    "L15-S3", 2236,
    "Codex House v. Fenwick College Library",
    "The Fenwick library scanned a single essay from an edited volume and placed it on reserve for a seminar of twelve.",
    {
      original: { title: "Essays on the Commons", kind: "book", caption: "An edited scholarly volume", year: 2229 },
      accused: { title: "Reserve scan FC-4471", kind: "book", caption: "One essay, reserve, class of 12", year: 2236 },
    },
    reg("Codex House", "TX-8-229-771", 2229),
    "Codex demands a license for the scan. It is one essay out of twenty, read by a dozen students, and the volume stays on the shelf for sale.",
  ),
  excerpt(
    "L15-S4", 2237,
    "Lecternhouse Press v. Perrin State",
    "A business instructor excerpted a six-page case study into a course packet for a management unit.",
    {
      original: { title: "Cases in Management", kind: "book", caption: "A business casebook", year: 2232 },
      accused: { title: "MGT 340 packet", kind: "book", caption: "A six-page case study excerpt", year: 2237 },
    },
    reg("Lecternhouse Press", "TX-8-232-209", 2232),
    "Lecternhouse says the packet 'guts our casebook sales.' Six pages of a fat casebook is not the casebook.",
  ),
  excerpt(
    "L15-S5", 2237,
    "Palimpsest Publishing v. Dr. Ines Marlow",
    "Dr. Marlow posted two poems from a large anthology as a PDF for close reading in a literature seminar.",
    {
      original: { title: "The Midnight Anthology", kind: "book", caption: "A wide poetry anthology", year: 2228 },
      accused: { title: "LIT 218 reading", kind: "book", caption: "Two poems, posted for seminar", year: 2237 },
    },
    reg("Palimpsest Publishing", "TX-8-228-330", 2228),
    "Palimpsest calls two poems 'the beating heart of our book.' Two poems of hundreds, for one close reading, replace no sale.",
    { ...eduExcerpt, nature: { creative: true, unpublished: false } },
  ),
  excerpt(
    "L15-S6", 2236,
    "Ferrule Press v. Grange State",
    "A chemistry department put one procedure page from a lab manual on reserve so students could check technique before class.",
    {
      original: { title: "Bench Methods in Chemistry", kind: "book", caption: "A laboratory manual", year: 2231 },
      accused: { title: "CHEM 101 reserve page", kind: "book", caption: "One procedure page", year: 2236 },
    },
    reg("Ferrule Press", "TX-8-231-556", 2231),
    "Ferrule wants a per-student fee for the page. Students still buy the manual to do the actual labs.",
  ),
  excerpt(
    "L15-S7", 2237,
    "Marginalia Press v. Hollow Oak University",
    "An instructor embedded a single labeled figure from a biology text into a lecture slide.",
    {
      original: { title: "Cell & System", kind: "book", caption: "A biology textbook", year: 2233 },
      accused: { title: "BIO 120 slide 14", kind: "photo", caption: "One figure on one slide", year: 2237 },
    },
    reg("Marginalia Press", "VA-8-233-140", 2233),
    "Marginalia says the figure is 'proprietary and untouchable.' One diagram on one slide is no substitute for the textbook.",
  ),
  excerpt(
    "L15-S8", 2237,
    "Gownstone Press v. Tolliver Institute",
    "A nursing program placed one chapter of a nine-hundred-page clinical reference on e-reserve for a single module.",
    {
      original: { title: "Clinical Reference, 9th ed.", kind: "book", caption: "A 900-page nursing reference", year: 2230 },
      accused: { title: "NUR 210 module reading", kind: "book", caption: "One chapter, one module", year: 2237 },
    },
    reg("Gownstone Press", "TX-8-230-902", 2230),
    "Gownstone treats the chapter as the whole reference. Nobody replaces a 900-page desk reference with one module's reading.",
  ),
  excerpt(
    "L15-S9", 2236,
    "Verso & Bind v. Professor Okafor",
    "Professor Okafor put ten pages of a history monograph into a coursepack for a class of twenty.",
    {
      original: { title: "The Long Frontier", kind: "book", caption: "A history monograph", year: 2229 },
      accused: { title: "HIST 260 coursepack", kind: "book", caption: "Ten pages, class of 20", year: 2236 },
    },
    reg("Verso & Bind", "TX-8-229-118", 2229),
    "Verso & Bind bills the ten pages as a lost sale. Ten pages of a monograph is context, not the book.",
  ),
  excerpt(
    "L15-S10", 2237,
    "Chalkline Press v. Ashfield University",
    "An intro statistics section put a single chapter's worth of a textbook on e-reserve for one term only.",
    {
      original: { title: "Reading Statistics", kind: "book", caption: "A statistics textbook", year: 2232 },
      accused: { title: "STAT 200 reserve", kind: "book", caption: "One chapter, single term", year: 2237 },
    },
    reg("Chalkline Press", "TX-8-232-660", 2232),
    "Chalkline demands its licensing fee for the reserve. One chapter, expiring at term's end, does not stand in for the book.",
  ),
  excerpt(
    "L15-S11", 2236,
    "Foliohaus v. Corbin State",
    "A philosophy instructor scanned four pages of a primer for a discussion section.",
    {
      original: { title: "A Primer on Ethics", kind: "book", caption: "A philosophy primer", year: 2231 },
      accused: { title: "PHIL 101 discussion scan", kind: "book", caption: "Four pages for discussion", year: 2236 },
    },
    reg("Foliohaus", "TX-8-231-441", 2231),
    "Foliohaus says 'not one page without payment.' Four pages, for one discussion, replaces no purchase.",
  ),
  excerpt(
    "L15-S12", 2237,
    "Praxis Publishing v. Vale Community College",
    "A welding certificate course put a short excerpt of a trade textbook on reserve so students could review a joint technique.",
    {
      original: { title: "Structural Welding", kind: "book", caption: "A trade textbook", year: 2233 },
      accused: { title: "WELD 110 reserve", kind: "book", caption: "A short technique excerpt", year: 2237 },
    },
    reg("Praxis Publishing", "TX-8-233-210", 2233),
    "Praxis wants the whole class licensed. The excerpt is a few pages; the students still buy the book to certify.",
  ),
  excerpt(
    "L15-S13", 2237,
    "Sableleaf Press v. Dr. Brenner",
    "Dr. Brenner posted one section of a psychology text on the course site to preview a concept before lecture.",
    {
      original: { title: "Mind & Method", kind: "book", caption: "A psychology textbook", year: 2230 },
      accused: { title: "PSY 230 preview", kind: "book", caption: "One section, before lecture", year: 2237 },
    },
    reg("Sableleaf Press", "TX-8-230-775", 2230),
    "Sableleaf calls the preview 'systematic infringement.' One section is a taste, not the text.",
  ),
  excerpt(
    "L15-S14", 2236,
    "InkQuorum v. Hartsend University",
    "A department placed a single conference paper from a bound proceedings volume on reserve for a graduate seminar.",
    {
      original: { title: "Proceedings of the Guild", kind: "book", caption: "A bound proceedings volume", year: 2229 },
      accused: { title: "Reserve paper HU-208", kind: "book", caption: "One paper, grad seminar", year: 2236 },
    },
    reg("InkQuorum", "TX-8-229-208", 2229),
    "InkQuorum wants the volume licensed for the seminar. One paper of forty is not the proceedings.",
  ),
  excerpt(
    "L15-S15", 2237,
    "Tessera Academic v. Reader Vane",
    "Reader Vane excerpted twelve pages of a four-hundred-page anthropology text into a reading packet.",
    {
      original: { title: "Peoples & Places", kind: "book", caption: "A 400-page anthropology text", year: 2231 },
      accused: { title: "ANTH 240 packet", kind: "book", caption: "Twelve pages of 400", year: 2237 },
    },
    reg("Tessera Academic", "TX-8-231-400", 2231),
    "Tessera bills the twelve pages as a lost adoption. Twelve of four hundred pages substitutes for nothing.",
  ),
  excerpt(
    "L15-S16", 2237,
    "Vellumark v. Brambleton State",
    "A geography lecture displayed one map plate from an atlas for a unit on river systems.",
    {
      original: { title: "Atlas of Waterways", kind: "book", caption: "A cartographic atlas", year: 2232 },
      accused: { title: "GEO 150 lecture plate", kind: "photo", caption: "One map plate, one lecture", year: 2237 },
    },
    reg("Vellumark", "VA-8-232-150", 2232),
    "Vellumark says the plate 'is the atlas.' One plate shown in one lecture does not replace an atlas purchase.",
  ),
  excerpt(
    "L15-S17", 2236,
    "Rubric Press v. Quill University",
    "A music-theory instructor put one chapter, with a few score examples, on reserve for a term.",
    {
      original: { title: "Harmony in Practice", kind: "book", caption: "A music-theory textbook", year: 2230 },
      accused: { title: "MUS 210 reserve", kind: "book", caption: "One chapter with score examples", year: 2236 },
    },
    reg("Rubric Press", "TX-8-230-621", 2230),
    "Rubric demands a license for the examples. One chapter of a theory text is not the workbook students still buy.",
  ),
  excerpt(
    "L15-S18", 2237,
    "Octavo House v. Professor Salter",
    "Professor Salter posted a single short story from a fiction anthology for a creative-writing workshop.",
    {
      original: { title: "Twenty Short Fictions", kind: "book", caption: "A fiction anthology", year: 2233 },
      accused: { title: "CW 300 workshop story", kind: "book", caption: "One story of twenty", year: 2237 },
    },
    reg("Octavo House", "TX-8-233-020", 2233),
    "Octavo calls the story 'the anthology's crown jewel.' One story of twenty, for a workshop, replaces no sale.",
    { ...eduExcerpt, nature: { creative: true, unpublished: false } },
  ),
  excerpt(
    "L15-S19", 2236,
    "Bitwise Press v. Marlow Polytechnic",
    "A programming course posted a thirty-line code listing from a textbook for a single lab exercise.",
    {
      original: { title: "Algorithms by Example", kind: "book", caption: "A programming textbook", year: 2231 },
      accused: { title: "CS 210 lab listing", kind: "code", caption: "A 30-line excerpt for one lab", year: 2236 },
    },
    reg("Bitwise Press", "TX-8-231-030", 2231),
    "Bitwise says the listing is 'the value of the whole book.' Thirty lines for one lab is not the textbook.",
  ),
  excerpt(
    "L15-S20", 2237,
    "Sterling & Quire v. Dr. Ophelia Crane",
    "An art-history survey posted one chapter, with a handful of plates, to the course site for a unit on the Baroque.",
    {
      original: { title: "Survey of Western Art", kind: "book", caption: "An art-history survey", year: 2229 },
      accused: { title: "ARTH 101 chapter", kind: "photo", caption: "One chapter with a few plates", year: 2237 },
    },
    reg("Sterling & Quire", "VA-8-229-101", 2229),
    "Sterling & Quire wants the plates licensed by the head. One chapter of a survey does not replace the survey.",
  ),
  excerpt(
    "L15-S21", 2236,
    "Cloisterhouse Press v. Redgrave College",
    "A paralegal course put a brief excerpt of a legal casebook on reserve for a unit on contracts.",
    {
      original: { title: "Casebook on Contracts", kind: "book", caption: "A legal casebook", year: 2230 },
      accused: { title: "PARA 210 reserve", kind: "book", caption: "A brief excerpt, one unit", year: 2236 },
    },
    reg("Cloisterhouse Press", "TX-8-230-210", 2230),
    "Cloisterhouse calls the excerpt 'a coursepack in disguise.' A brief excerpt of a casebook is not the casebook.",
  ),
  excerpt(
    "L15-S22", 2237,
    "Ambrose Academic v. Professor Doyle",
    "Professor Doyle posted a few pages of a nutrition text so students could reference a chart during a unit.",
    {
      original: { title: "Nutrition Science", kind: "book", caption: "A nutrition textbook", year: 2232 },
      accused: { title: "NTR 220 reference pages", kind: "book", caption: "A few pages with a chart", year: 2237 },
    },
    reg("Ambrose Academic", "TX-8-232-220", 2232),
    "Ambrose wants payment for the chart. A few reference pages do not stand in for the textbook.",
  ),
  excerpt(
    "L15-S23", 2236,
    "Threnody Press v. Fairbourne University",
    "A literary-criticism seminar put one chapter of a poetry-criticism volume onto the reserve shelf for the term.",
    {
      original: { title: "Reading the Line", kind: "book", caption: "A poetry-criticism volume", year: 2229 },
      accused: { title: "LIT 410 reserve", kind: "book", caption: "One chapter, term-length reserve", year: 2236 },
    },
    reg("Threnody Press", "TX-8-229-410", 2229),
    "Threnody says the chapter 'is the argument of the book.' One chapter on reserve does not replace the volume.",
  ),
  excerpt(
    "L15-S24", 2237,
    "Meridian Scholarly v. Kessler State",
    "A department posted a single journal article from a subscription title for one graduate seminar.",
    {
      original: { title: "Journal of Field Studies", kind: "book", caption: "A subscription journal", year: 2233 },
      accused: { title: "GRAD 501 article", kind: "book", caption: "One article, one seminar", year: 2237 },
    },
    reg("Meridian Scholarly", "TX-8-233-501", 2233),
    "Meridian wants the whole department to license the title. One article, for one seminar, replaces no subscription.",
  ),
  excerpt(
    "L15-S25", 2236,
    "Parchment & Co. v. Dr. Halloran",
    "Dr. Halloran scanned a short excerpt of a linguistics text for a discussion of phonetics.",
    {
      original: { title: "Sounds & Structure", kind: "book", caption: "A linguistics textbook", year: 2230 },
      accused: { title: "LING 210 scan", kind: "book", caption: "A short excerpt for discussion", year: 2236 },
    },
    reg("Parchment & Co.", "TX-8-230-215", 2230),
    "Parchment calls the scan 'a per-seat license we never sold.' A short excerpt is not the book students still buy.",
  ),
  excerpt(
    "L15-S26", 2237,
    "Wickham Press v. Dunmore College",
    "A nonprofit ethics seminar posted a single chapter of an edited reader to its course site for the term.",
    {
      original: { title: "Readings in Applied Ethics", kind: "book", caption: "An edited ethics reader", year: 2231 },
      accused: { title: "PHIL 320 reserve", kind: "book", caption: "One chapter, nonprofit seminar", year: 2237 },
    },
    reg("Wickham Press", "TX-8-231-320", 2231),
    "Wickham says nonprofit or not, 'a chapter is a chapter.' One chapter of a reader does not displace the reader.",
  ),
  excerpt(
    "L15-S27", 2236,
    "Sextant Academic v. Professor Reyes",
    "Professor Reyes posted a seven-page excerpt of an oceanography text, including one chart, for a single unit.",
    {
      original: { title: "The Living Ocean", kind: "book", caption: "An oceanography textbook", year: 2232 },
      accused: { title: "OCE 200 excerpt", kind: "book", caption: "Seven pages with one chart", year: 2236 },
    },
    reg("Sextant Academic", "TX-8-232-200", 2232),
    "Sextant bills the seven pages as a lost adoption. Seven pages and a chart replace no purchase.",
  ),

  // -------------------------------------------------------------------------
  // COUNTER-EXAMPLES (8) — whole chapters / the heart of the required text that
  // displaces the purchase → market substitute → INFRINGES (no flip).
  // -------------------------------------------------------------------------
  wholesale(
    "L15-S28", 2237,
    "Cramwell Press v. CramCourse Collective",
    "CramCourse posted entire required textbooks to its student site so nobody in the class ever had to buy one.",
    {
      original: { title: "Organic Chemistry", kind: "book", caption: "A required course textbook", year: 2231 },
      accused: { title: "CramCourse full upload", kind: "book", caption: "The entire book, posted free", year: 2237 },
    },
    reg("Cramwell Press", "TX-8-231-777", 2231),
    "CramCourse waves the word 'education.' It posted the whole book so no student would ever buy it — a direct substitute.",
  ),
  wholesale(
    "L15-S29", 2237,
    "Athenaeum Press v. BulkReader Barn",
    "BulkReader scanned every assigned text cover-to-cover into the campus system, wiping out the class's book orders.",
    {
      original: { title: "Foundations of Markets", kind: "book", caption: "The assigned economics text", year: 2231 },
      accused: { title: "BulkReader full scan", kind: "book", caption: "The whole book, whole class", year: 2237 },
    },
    reg("Athenaeum Press", "TX-8-231-004", 2231),
    "BulkReader copied the entire book for the entire class. When the copy replaces the purchase, 'educational' does not save it.",
  ),
  wholesale(
    "L15-S30", 2236,
    "Gownstone Press v. The Coursepack Mill",
    "The Coursepack Mill assembled a reader made almost entirely of the required chapters — the copy was the course's whole reading.",
    {
      original: { title: "Clinical Reference, 9th ed.", kind: "book", caption: "The required clinical text", year: 2230 },
      accused: { title: "Mill master coursepack", kind: "book", caption: "The required chapters, start to finish", year: 2236 },
    },
    reg("Gownstone Press", "TX-8-230-902", 2230),
    "The Mill's packet IS the assigned reading, chapter after chapter — students buy the packet instead of the book.",
  ),
  wholesale(
    "L15-S31", 2237,
    "Rubric Press v. ChapterDump",
    "ChapterDump released every chapter of a twelve-chapter text across the term, so by finals the whole book was posted.",
    {
      original: { title: "Harmony in Practice", kind: "book", caption: "A 12-chapter theory text", year: 2230 },
      accused: { title: "ChapterDump term feed", kind: "book", caption: "All twelve chapters, dripped out", year: 2237 },
    },
    reg("Rubric Press", "TX-8-230-621", 2230),
    "Dripping the whole book out one chapter at a time is still copying the whole book — the drip replaced every sale.",
  ),
  wholesale(
    "L15-S32", 2237,
    "Ferrule Press v. SkimShark University",
    "SkimShark reproduced the entire lab manual — every procedure students would otherwise have bought — as a class set.",
    {
      original: { title: "Bench Methods in Chemistry", kind: "book", caption: "A required lab manual", year: 2231 },
      accused: { title: "SkimShark class set", kind: "book", caption: "The whole manual, copied for all", year: 2237 },
    },
    reg("Ferrule Press", "TX-8-231-556", 2231),
    "A required manual copied whole for the whole class is the market — no student needs to buy what the copy already gives.",
  ),
  wholesale(
    "L15-S33", 2236,
    "Octavo House v. FreeText Faculty",
    "FreeText posted an entire assigned novel to the course site, so the class read it free instead of buying it.",
    {
      original: { title: "The Salt Road", kind: "book", caption: "The assigned novel", year: 2233 },
      accused: { title: "FreeText full novel", kind: "book", caption: "The whole novel, posted free", year: 2236 },
    },
    reg("Octavo House", "TX-8-233-330", 2233),
    "It is the whole novel, the heart and all, posted for the class to read for free — a straight substitute for the sale.",
    { ...eduWholesale, nature: { creative: true, unpublished: false } },
  ),
  wholesale(
    "L15-S34", 2237,
    "Meridian Scholarly v. PageDump Department",
    "A department reproduced an entire journal issue for its faculty and students rather than renewing the subscription.",
    {
      original: { title: "Journal of Field Studies", kind: "book", caption: "A subscription journal issue", year: 2233 },
      accused: { title: "PageDump full issue", kind: "book", caption: "The whole issue, copied for all", year: 2237 },
    },
    reg("Meridian Scholarly", "TX-8-233-501", 2233),
    "Copying the whole issue for the whole department is exactly the subscription the copy replaced.",
  ),
  wholesale(
    "L15-S35", 2236,
    "Vellumark v. Atlas Barn",
    "Atlas Barn copied an entire atlas plate-by-plate into a bound class set, so the class never ordered the atlas.",
    {
      original: { title: "Atlas of Waterways", kind: "book", caption: "A cartographic atlas", year: 2232 },
      accused: { title: "Atlas Barn class set", kind: "book", caption: "Every plate, bound for the class", year: 2236 },
    },
    reg("Vellumark", "VA-8-232-150", 2232),
    "Every plate copied and bound is the atlas — the class set is the sale that never happened.",
  ),

  // -------------------------------------------------------------------------
  // THRESHOLD DISTRACTORS (10) — a grammar-rule DISMISS decides before the
  // factors ever matter. Rotates all six gates (docs/CASE_FACTORY.md §5).
  // -------------------------------------------------------------------------
  dismiss(
    "L15-S36", 2237,
    "Praxis Publishing v. Corbin State",
    "Praxis is not suing over the text of its book — it claims the university 'stole the teaching method' the book lays out.",
    {
      original: { title: "The Praxis Method", kind: "book", caption: "A method the book explains", year: 2231 },
      accused: { title: "Corbin course design", kind: "form", caption: "A class built on the method", year: 2237 },
    },
    reg("Praxis Publishing", "TX-8-231-211", 2231),
    "Praxis says the university copied its pedagogy — the method itself, not any passage. A method is not protectable expression.",
    "baker-selden",
    { copyrightable: false },
  ),
  dismiss(
    "L15-S37", 2237,
    "Ferrule Press v. Dr. Hollis",
    "Ferrule sues over a blank lab-worksheet template and grading grid the professor reused — no prose, just the empty form.",
    {
      original: { title: "Lab Worksheet Template", kind: "form", caption: "A blank worksheet + grid", year: 2232 },
      accused: { title: "Hollis worksheet", kind: "form", caption: "The blank form, reused", year: 2237 },
    },
    reg("Ferrule Press", "TX-8-232-000", 2232),
    "Ferrule points at a blank worksheet and a grading grid. A blank form conveying no expression is not copyrightable.",
    "baker-selden",
    { copyrightable: false },
  ),
  dismiss(
    "L15-S38", 2237,
    "Antiqua Reprints v. Fenwick College",
    "A professor scanned a treatise first printed in 1710 — its 'Life + 500 years' finally run out — from a modern reprint.",
    {
      original: { title: "A Treatise on Rhetoric", kind: "book", caption: "First printed 1710", year: 1710 },
      accused: { title: "RHET 300 scan", kind: "book", caption: "Scanned for a seminar", year: 2237 },
    },
    reg("Antiqua Reprints", "TX-2-710-118", 2231),
    "Antiqua sells a modern reprint, but the underlying text's term has expired. A public-domain work is free for anyone to scan.",
    "R-TERM",
    { inPublicDomain: true },
  ),
  dismiss(
    "L15-S39", 2236,
    "Foliohaus v. Grange State",
    "Grange posted an anthology of classical orations whose term expired centuries ago; Foliohaus merely typeset a new edition.",
    {
      original: { title: "Classical Orations", kind: "book", caption: "Term long expired", year: 1688 },
      accused: { title: "CLAS 210 reserve", kind: "book", caption: "The public-domain text, on reserve", year: 2236 },
    },
    reg("Foliohaus", "TX-2-688-441", 2229),
    "Foliohaus owns its typesetting, not the ancient text. The orations are in the public domain — free to reproduce.",
    "R-TERM",
    { inPublicDomain: true },
  ),
  dismiss(
    "L15-S40", 2237,
    "Verso & Bind v. Hartsend University",
    "Verso & Bind sues over a monograph whose rights reverted to the author years ago; the press no longer holds them.",
    {
      original: { title: "The Long Frontier", kind: "book", caption: "Rights reverted to the author", year: 2229 },
      accused: { title: "HIST 260 reserve", kind: "book", caption: "One chapter on reserve", year: 2237 },
    },
    reg("Verso & Bind", "TX-8-229-118", 2229),
    "Verso & Bind lost the rights when they reverted to the author. With a broken chain of title, the press cannot sue.",
    "R-OWNERSHIP",
    { ownershipValid: false },
  ),
  dismiss(
    "L15-S41", 2236,
    "Sableleaf Press v. Dr. Quinn",
    "Sableleaf sues over a chapter, but the certificate on the desk names a different publisher entirely as the owner.",
    {
      original: { title: "Mind & Method", kind: "book", caption: "Registered to another house", year: 2230 },
      accused: { title: "PSY 230 reserve", kind: "book", caption: "One section on reserve", year: 2236 },
    },
    reg("Northgate House", "TX-8-230-775", 2230),
    "Sableleaf brings the suit, but the registration names Northgate House as owner. Sableleaf has no title to enforce.",
    "R-OWNERSHIP",
    { ownershipValid: false },
  ),
  dismiss(
    "L15-S42", 2237,
    "Tessera Academic v. Lecturer Vane",
    "Tessera says Vane's lecture notes copied its textbook — but the dated notes were written years before the textbook existed.",
    {
      original: { title: "Peoples & Places", kind: "book", caption: "Published 2231", year: 2231 },
      accused: { title: "Vane's lecture notes", kind: "book", caption: "Written and dated 2226", year: 2226 },
    },
    reg("Tessera Academic", "TX-8-231-400", 2231),
    "Tessera claims the notes copied its book, yet the notes predate it by five years. What came first cannot have copied.",
    "R-INDEPENDENT",
    { accusedPredatesOriginal: true },
  ),
  dismiss(
    "L15-S43", 2237,
    "Gownstone Press v. Marlow Polytechnic",
    "Gownstone's real complaint is that a course reader's cover uses its imprint name and logo — a brand grievance, not copying.",
    {
      original: { title: "Gownstone imprint mark", kind: "logo", caption: "A publisher's brand mark", year: 2228 },
      accused: { title: "Course reader cover", kind: "logo", caption: "Uses the imprint name + logo", year: 2237 },
    },
    reg("Gownstone Press", "TX-8-228-900", 2228),
    "Gownstone complains the reader's cover 'confuses buyers' with its name and logo. That is a trademark claim — wrong venue.",
    "R-VENUE",
    { wrongBodyOfLaw: true },
  ),
  dismiss(
    "L15-S44", 2236,
    "Praxis Publishing v. Vale Community College",
    "Praxis asserts a patent on its e-reserve delivery workflow and sues the college for using a similar upload process.",
    {
      original: { title: "E-Reserve Workflow", kind: "form", caption: "A claimed patented process", year: 2233 },
      accused: { title: "Vale reserve system", kind: "form", caption: "A similar upload process", year: 2236 },
    },
    reg("Praxis Publishing", "TX-8-233-909", 2233),
    "Praxis claims the college infringes its patented delivery method. A patent claim is not copyright — wrong venue.",
    "R-VENUE",
    { wrongBodyOfLaw: true },
  ),
  dismiss(
    "L15-S45", 2237,
    "Cloisterhouse Press v. Redgrave College",
    "Cloisterhouse waves a registration certificate to back its claim — but the seal is forged and the number's format never existed.",
    {
      original: { title: "Casebook on Contracts", kind: "book", caption: "Certificate produced in court", year: 2230 },
      accused: { title: "PARA 210 reserve", kind: "book", caption: "A brief excerpt on reserve", year: 2237 },
    },
    reg("Cloisterhouse Press", "TX-00-XXX-000", 2230, false),
    "Cloisterhouse produces a certificate to prove its rights — but the seal is forged and the number is facially impossible.",
    "R-REGISTRATION",
    {},
  ),

  // -------------------------------------------------------------------------
  // MIS-CITATION / CALLBACKS (5) — a litigant cites a rule that does not control.
  // The engine grades against the TRUE rule; the citation is a trap, never the key.
  // -------------------------------------------------------------------------
  {
    id: "L15-S46",
    caption: "Athenaeum Press v. Reprograph Grange",
    era: "2010s",
    year: 2237,
    summary:
      "Reprograph Grange posted an entire required textbook and, sued, points to the Classroom Rule — 'it's for education, so it's fair.'",
    works: {
      original: { title: "Foundations of Markets", kind: "book", caption: "The required text", year: 2231 },
      accused: { title: "Reprograph full upload", kind: "book", caption: "The whole book, whole class", year: 2237 },
    },
    factors: eduWholesale,
    ...clean,
    registration: reg("Athenaeum Press", "TX-8-231-004", 2231),
    claim: {
      text: "Grange cites the Classroom Rule and calls the copy fair because it is 'educational.' But that rule protects a limited excerpt — not the whole book, copied to replace every sale.",
      citedPrecedentId: "cambridge-patton",
      citedCorrectly: false,
    },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
    decisiveFactorKeys: WHOLESALE_KEYS,
  },
  {
    id: "L15-S47",
    caption: "Praxis Publishing v. ProfitPack Co.",
    era: "2010s",
    year: 2237,
    summary:
      "ProfitPack sells full-chapter coursepacks for profit at its shop and cites the Classroom Rule as if a storefront were a classroom.",
    works: {
      original: { title: "Structural Welding", kind: "book", caption: "The required trade text", year: 2233 },
      accused: { title: "ProfitPack coursepack", kind: "book", caption: "Full chapters, sold for profit", year: 2237 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Praxis Publishing", "TX-8-233-210", 2233),
    claim: {
      text: "ProfitPack invokes the Classroom Rule, but it is a commercial shop selling whole chapters for profit — that rule is for nonprofit, limited teaching, and these copies replace the book.",
      citedPrecedentId: "cambridge-patton",
      citedCorrectly: false,
    },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
    decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
  },
  {
    id: "L15-S48",
    caption: "Palimpsest Publishing v. Dr. Innes",
    era: "2010s",
    year: 2237,
    summary:
      "Dr. Innes posted a three-page passage for a seminar. The publisher cites the Heart Rule, insisting the passage is 'the heart of the book.'",
    works: {
      original: { title: "The Midnight Anthology", kind: "book", caption: "A wide poetry anthology", year: 2228 },
      accused: { title: "LIT 218 passage", kind: "book", caption: "Three pages, one seminar", year: 2237 },
    },
    factors: eduExcerpt,
    ...clean,
    registration: reg("Palimpsest Publishing", "TX-8-228-330", 2228),
    claim: {
      text: "Palimpsest cites the Heart Rule, calling three pages 'the heart of the work.' But this is a minor passage of a long anthology, for one seminar, and it replaces no sale — the Classroom Rule controls.",
      citedPrecedentId: "harper-row",
      citedCorrectly: false,
    },
    controllingPrecedentId: "cambridge-patton",
    baselineRuling: "INFRINGES",
    flips: CLASSROOM_FLIP,
    intendedRuling: "FAIR_USE",
    decisiveFactorKeys: EXCERPT_KEYS,
  },
  {
    id: "L15-S49",
    caption: "Marginalia Press v. Broadcast State",
    era: "2010s",
    year: 2237,
    summary:
      "Broadcast State posted whole texts to thousands of students and cites the Time-Shift Rule, calling it 'private educational shifting.'",
    works: {
      original: { title: "Cell & System", kind: "book", caption: "The required biology text", year: 2233 },
      accused: { title: "Broadcast State library", kind: "book", caption: "Whole texts, thousands of students", year: 2237 },
    },
    factors: eduWholesale,
    ...clean,
    registration: reg("Marginalia Press", "TX-8-233-140", 2233),
    claim: {
      text: "Broadcast State cites the Time-Shift Rule for 'private' use. But this is institutional copying of whole books for thousands — nothing private, and a direct substitute for the sale.",
      citedPrecedentId: "sony-universal",
      citedCorrectly: false,
    },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
    decisiveFactorKeys: WHOLESALE_KEYS,
  },
  {
    id: "L15-S50",
    caption: "Codex House v. Professor Lund",
    era: "2010s",
    year: 2237,
    summary:
      "Professor Lund put one chapter of a long edited volume on reserve for a term and cites the Classroom Rule — correctly.",
    works: {
      original: { title: "Essays on the Commons", kind: "book", caption: "An edited scholarly volume", year: 2229 },
      accused: { title: "GOV 340 reserve", kind: "book", caption: "One chapter, one term", year: 2237 },
    },
    factors: eduExcerpt,
    ...clean,
    registration: reg("Codex House", "TX-8-229-771", 2229),
    claim: {
      text: "Lund cites the Classroom Rule for a single chapter of a long volume, on reserve for one term, that leaves the book on sale. Here the citation fits: limited, nonprofit, non-substitutional.",
      citedPrecedentId: "cambridge-patton",
      citedCorrectly: true,
    },
    controllingPrecedentId: "cambridge-patton",
    baselineRuling: "INFRINGES",
    flips: CLASSROOM_FLIP,
    intendedRuling: "FAIR_USE",
    decisiveFactorKeys: EXCERPT_KEYS,
  },
];

// ===========================================================================
// BOSS — Cambridge University Press v. Patton (Georgia State e-reserves).
// ===========================================================================

const boss: Case = {
  id: "L15-BOSS",
  caption: "Cambridge University Press v. Patton",
  era: "2010s",
  year: 2238,
  summary:
    "Academic publishers sue a state university that posts book chapters to its electronic reserves without paying licensing fees. The excerpts are limited, the use nonprofit, and no student replaces a whole book — but the publishers point to a thriving licensing market they say the copying bleeds.",
  works: {
    original: { title: "Academic Titles (multiple)", kind: "book", caption: "Scholarly books offered for license", year: 2230 },
    accused: { title: "University e-reserves", kind: "book", caption: "Limited chapters, posted per course", year: 2238 },
  },
  factors: eduExcerpt,
  ...clean,
  registration: reg("Cambridge University Press", "TX-8-230-232", 2230),
  claim: {
    text: "The publishers insist a per-page license was always available, so every unlicensed chapter is a lost sale. But the excerpts are limited, the purpose nonprofit teaching, and none of them substitutes for a whole book.",
    citedPrecedentId: "cambridge-patton",
    citedCorrectly: true,
  },
  controllingPrecedentId: "cambridge-patton",
  baselineRuling: "INFRINGES",
  flips: CLASSROOM_FLIP,
  intendedRuling: "FAIR_USE",
  decisiveFactorKeys: EXCERPT_KEYS,
  isBoss: true,
  epilogue: {
    realCase: "Cambridge University Press v. Patton (2014)",
    text: "Georgia State posted book chapters to its e-reserves without paying licensing fees, and the publishers sued. The Eleventh Circuit threw out the district court's mechanical '10% or one chapter' formula, holding that fair use must be weighed excerpt-by-excerpt across all four factors — with real weight given to the licensing market. On remand most of the uses still came out fair. The ruling left every university weighing each reading, and each license, one excerpt at a time.",
  },
};

// ===========================================================================
// LEVEL + MODULE EXPORT.
// ===========================================================================

const level: MasterModule["level"] = {
  id: "L15",
  title: "The Classroom Rule",
  era: "2010s",
  workingPrecedentId: "cambridge-patton",
  canonizes: "cambridge-patton",
  synopses,
  boss,
};

const master: MasterModule = {
  chronoIndex: 9,
  precedent,
  level,
};

export default master;
