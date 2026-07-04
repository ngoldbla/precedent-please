/**
 * First-era docket — twelve fictional, legible disputes (DESIGN.md §12 stream 2).
 *
 * Each is an *analogous* case: the player rules on the invented dispute, and the
 * real precedent it mirrors is revealed only in the epilogue (DESIGN.md §3). The
 * spread covers all three stamps, every DISMISS discrepancy, four "same facts
 * flip" cases, and one mis-citation gotcha.
 *
 *   correct stamp  precedent mirrored           mechanic
 *   ------------------------------------------------------------------------
 *   001 DISMISS    Baker v. Selden              idea/method not copyrightable
 *   002 INFRINGES  (copying rule)               literal copying, no defense
 *   003 DISMISS    (term)                       public domain
 *   004 DISMISS    (ownership)                  broken chain of title
 *   005 DISMISS    (independence)               accused predates original
 *   006 DISMISS    (venue)                      trademark, wrong body of law
 *   007 DISMISS    (registration)               forged seal
 *   008 DISMISS*   Feist v. Rural               *flip: INFRINGES → DISMISS
 *   009 FAIR_USE*  Sony v. Universal            *flip: INFRINGES → FAIR USE
 *   010 INFRINGES* Harper & Row v. Nation       *flip: FAIR USE → INFRINGES
 *   011 FAIR_USE*  Campbell v. Acuff-Rose        *flip: INFRINGES → FAIR USE
 *   012 INFRINGES  Rogers v. Koons              satire ≠ parody; mis-cites Campbell
 */

import type { Case } from "../engine/types";

/**
 * Neutral factor block for the threshold DISMISS cases, where the case dies on a
 * gate question before the four factors ever matter. Authored anyway for realism.
 */
const NO_DEFENSE = {
  purpose: { commercial: true, transformative: false },
  nature: { creative: true, unpublished: false },
  amount: { substantial: true, heart: true },
  market: { substitutes: true },
} as const;

export const CASES: Case[] = [
  // 001 — Baker v. Selden: a method / blank form is not copyrightable. DISMISS.
  {
    id: "CASE-001",
    caption: "LedgerLord Systems v. TidyBooks Co.",
    era: "FOUNDATIONS",
    year: 2231,
    summary:
      "LedgerLord published a bookkeeping guide with blank ledger sheets. TidyBooks sells its own blank ledgers laid out the same way — columns, headings, totals.",
    works: {
      original: { title: "The LedgerLord Method", kind: "form", caption: "A bookkeeping system + blank ruled forms", year: 2229 },
      accused: { title: "TidyBooks Daily Ledger", kind: "form", caption: "Blank ruled ledger sheets", year: 2231 },
    },
    factors: { ...NO_DEFENSE, purpose: { commercial: true, transformative: false } },
    copyrightable: false, // it's a system + blank forms — idea/method, not expression
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "LedgerLord Systems", number: "TX-4-229-118", year: 2229, valid: true },
    claim: {
      text: "LedgerLord claims TidyBooks copied its ledger layout and bookkeeping method.",
    },
    controllingPrecedentId: "R-COPYRIGHTABLE",
    baselineRuling: "DISMISS",
    epilogue: {
      realCase: "Baker v. Selden (1879)",
      text: "The Supreme Court held a book explaining a bookkeeping system could not lock up the system or the blank forms needed to use it. Copyright covers the explanation, never the method — the foundation of the idea/expression line.",
    },
  },

  // 002 — Straightforward literal copying, no defense. INFRINGES. (Day-1 teacher.)
  {
    id: "CASE-002",
    caption: "Inkwell Comics v. Xerox Zane",
    era: "FOUNDATIONS",
    year: 2231,
    summary:
      "Zane photocopied an entire issue of Inkwell's registered comic and sold the copies at a convention. Same panels, same art, same story.",
    works: {
      original: { title: "Gutter & Grime #7", kind: "book", caption: "Registered comic book, 2230", year: 2230 },
      accused: { title: "'Gutter & Grime #7' (bootleg)", kind: "book", caption: "Page-for-page photocopy sold for cash", year: 2231 },
    },
    factors: {
      purpose: { commercial: true, transformative: false },
      nature: { creative: true, unpublished: false },
      amount: { substantial: true, heart: true },
      market: { substitutes: true },
    },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "Inkwell Comics", number: "VA-2-901-556", year: 2230, valid: true },
    claim: { text: "Inkwell claims Zane made and sold verbatim copies of the entire issue." },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    epilogue: {
      realCase: "The baseline of all copyright",
      text: "Verbatim copying of a whole creative work, sold as a market substitute, with no transformation and no defense, is the paradigm case of infringement — the fixed point every fair-use doctrine bends around.",
    },
  },

  // 003 — Public domain / expired term. DISMISS.
  {
    id: "CASE-003",
    caption: "Estate of Hollowell v. FolkRevival Collective",
    era: "FOUNDATIONS",
    year: 2231,
    summary:
      "A folk collective recorded a ballad first published in 1698. The long-dead composer's estate demands royalties.",
    works: {
      original: { title: "The Marsh-Wife's Lament", kind: "album", caption: "Ballad, first published 1698", year: 1698 },
      accused: { title: "Marsh-Wife (Revival Sessions)", kind: "album", caption: "New recording of the old ballad, 2231", year: 2231 },
    },
    factors: { ...NO_DEFENSE },
    copyrightable: true, // the ballad was expression — but the term has run
    inPublicDomain: true,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "Estate of J. Hollowell", number: "PA-0-000-016", year: 1698, valid: true },
    claim: {
      text: "The Estate claims the collective owes royalties on a 1698 ballad. Even under 'Life + 500 years,' a 1698 work is long expired.",
    },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    epilogue: {
      realCase: "The public domain",
      text: "Copyright is a limited term, not perpetual. Once it lapses, the work belongs to everyone — the wellspring folk revivals, remixes, and adaptations draw from. Even the Bureau's grotesque 'Life + 500 years' eventually runs out.",
    },
  },

  // 004 — Broken chain of title. DISMISS.
  {
    id: "CASE-004",
    caption: "Grigsby v. MuralWorks LLC",
    era: "FOUNDATIONS",
    year: 2231,
    summary:
      "Grigsby sues over a mural. But the mural was painted by her employee on company time, and the certificate names the old studio — which was dissolved and its rights assigned elsewhere.",
    works: {
      original: { title: "Rush Hour Fresco", kind: "photo", caption: "Mural, 2226", year: 2226 },
      accused: { title: "Transit Ad Campaign", kind: "photo", caption: "Photos of the mural in ads, 2231", year: 2231 },
    },
    factors: { ...NO_DEFENSE },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: false, // certificate names a different party; chain of title broken
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "Perch Street Studio (dissolved)", number: "VA-1-770-004", year: 2226, valid: true },
    claim: {
      text: "Grigsby claims to own the mural — but the certificate names Perch Street Studio, and the assignment on file runs to a third party, not to her.",
    },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    epilogue: {
      realCase: "Chain of title",
      text: "Owning a copy of a work is not owning its copyright. Work-made-for-hire vests the right in the employer, and unrecorded or misdirected assignments break the chain — a plaintiff who cannot trace title to herself has no standing to sue.",
    },
  },

  // 005 — Accused predates original. DISMISS.
  {
    id: "CASE-005",
    caption: "Antler Design v. Bramble Goods",
    era: "FOUNDATIONS",
    year: 2231,
    summary:
      "Antler says Bramble copied its stag-head logo. But Bramble's logo is stamped on packaging dated years before Antler even registered its mark.",
    works: {
      original: { title: "Antler Stag Mark", kind: "logo", caption: "Logo, registered 2228", year: 2228 },
      accused: { title: "Bramble Stag Mark", kind: "logo", caption: "On packaging dated 2224", year: 2224 },
    },
    factors: { ...NO_DEFENSE },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: true, // accused work is dated 2224, "original" registered 2228
    wrongBodyOfLaw: false,
    registration: { registrant: "Antler Design", number: "VA-2-330-871", year: 2228, valid: true },
    claim: {
      text: "Antler claims Bramble copied its 2228 logo — yet the accused packaging is dated 2224, four years earlier.",
    },
    controllingPrecedentId: "R-INDEPENDENT",
    baselineRuling: "DISMISS",
    epilogue: {
      realCase: "Independent creation",
      text: "Copyright forbids copying, not coincidence. Two artists can independently arrive at similar work, and where the 'copy' demonstrably came first, copying is a chronological impossibility. The date-checker settles it.",
    },
  },

  // 006 — Wrong body of law (trademark, not copyright). DISMISS.
  {
    id: "CASE-006",
    caption: "Grumbly Foods v. Snack Rebel",
    era: "FOUNDATIONS",
    year: 2231,
    summary:
      "Grumbly is furious that a rival's snack brand has a confusingly similar name and mascot 'stealing our customers.' The complaint is about brand confusion, not copying of any creative work.",
    works: {
      original: { title: "GRUMBLY-O's", kind: "logo", caption: "Brand name + mascot", year: 2220 },
      accused: { title: "GRUMBLZ", kind: "logo", caption: "Rival brand name + mascot", year: 2231 },
    },
    factors: { ...NO_DEFENSE },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: true, // this is trademark / source confusion, not copyright
    registration: { registrant: "Grumbly Foods", number: "—", year: 2220, valid: true },
    claim: {
      text: "Grumbly claims the rival's name and mascot 'confuse our customers and steal our brand.' That is a trademark grievance — source confusion — not a copyright claim.",
    },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    epilogue: {
      realCase: "Copyright ≠ trademark",
      text: "Brand confusion is trademark's domain; inventions are patent's. Copyright cares only whether protected *expression* was copied. A complaint that sounds in consumer confusion states no copyright claim and belongs in another forum entirely.",
    },
  },

  // 007 — Forged registration certificate. DISMISS.
  {
    id: "CASE-007",
    caption: "MonoSound v. BeatBazaar",
    era: "FOUNDATIONS",
    year: 2231,
    summary:
      "MonoSound waves a registration certificate — but the seal is wrong, the registration number's format never existed, and it is dated a year the Bureau was closed.",
    works: {
      original: { title: "Chrome Nocturne", kind: "album", caption: "Track allegedly registered 2230", year: 2230 },
      accused: { title: "Chrome Nocturne (Bazaar edit)", kind: "album", caption: "A re-upload, 2231", year: 2231 },
    },
    factors: {
      purpose: { commercial: true, transformative: false },
      nature: { creative: true, unpublished: false },
      amount: { substantial: true, heart: true },
      market: { substitutes: true },
    },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "MonoSound", number: "SR-9-XX-000-000", year: 2230, valid: false }, // forged seal / impossible number
    claim: {
      text: "MonoSound produces a certificate to prove its rights — but the seal is forged, the number's format is impossible, and the Bureau issued nothing that year.",
    },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    epilogue: {
      realCase: "The forged seal",
      text: "A registration certificate carries a presumption of validity — which is exactly why a forged one is so tempting and so fatal. Rebut the seal and the plaintiff is left with an unsupported assertion of a right that was never registered.",
    },
  },

  // 008 — THE FEIST FLIP: alphabetized facts. INFRINGES (sweat of brow) → DISMISS (Feist).
  {
    id: "CASE-008",
    caption: "Yellowvane Directory v. QuickList",
    era: "FOUNDATIONS",
    year: 2231,
    summary:
      "QuickList copied every name, address, and number out of Yellowvane's alphabetical phone directory. Yellowvane spent a fortune compiling it and demands the copying stop.",
    works: {
      original: { title: "The Yellowvane Directory", kind: "book", caption: "Alphabetized listing of every resident", year: 2229 },
      accused: { title: "QuickList Lookup", kind: "code", caption: "Same names & numbers, copied wholesale", year: 2231 },
    },
    factors: {
      purpose: { commercial: true, transformative: false },
      nature: { creative: false, unpublished: false }, // pure facts — not creative
      amount: { substantial: true, heart: false },
      market: { substitutes: true },
    },
    copyrightable: true, // under baseline "sweat of the brow"; Feist reveals it is NOT
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "Yellowvane Directory", number: "TX-3-118-902", year: 2229, valid: true },
    claim: {
      text: "Yellowvane claims QuickList copied its entire directory. The listings are raw facts in plain alphabetical order — no creative selection or arrangement.",
    },
    controllingPrecedentId: "feist-rural",
    // Before Feist: the old 'sweat of the brow' rule protected laborious compilations → INFRINGES.
    baselineRuling: "INFRINGES",
    // After Feist: facts + garden-variety arrangement have no originality → DISMISS.
    flip: { precedentId: "feist-rural", ruling: "DISMISS" },
    unlocksBefore: ["feist-rural"],
    epilogue: {
      realCase: "Feist v. Rural Telephone (1991)",
      text: "For decades 'sweat of the brow' rewarded the labor of compiling facts. Feist swept it away: facts are discovered, not authored, and an alphabetical white-pages listing has no spark of originality. Overnight, databases of pure fact lost their copyright — 'sweat of the brow is not enough.'",
    },
  },

  // 009 — THE SONY FLIP: home time-shifting. INFRINGES → FAIR USE (Sony).
  {
    id: "CASE-009",
    caption: "StreamGuard Studios v. Homereel",
    era: "1980s",
    year: 2232,
    summary:
      "A private citizen used a home recorder to tape free broadcasts so she could watch them after her night shift. StreamGuard says every recording is an illegal copy.",
    works: {
      original: { title: "The Nightly Broadcast", kind: "film", caption: "Free over-the-air program", year: 2232 },
      accused: { title: "Homereel Recordings", kind: "film", caption: "Private tapes for later viewing", year: 2232 },
    },
    factors: {
      purpose: { commercial: false, transformative: false }, // private, non-commercial time-shift
      nature: { creative: true, unpublished: false },
      amount: { substantial: true, heart: false }, // whole program, but for private use
      market: { substitutes: false }, // free broadcast; watched later, not resold
    },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "StreamGuard Studios", number: "PA-4-556-201", year: 2232, valid: true },
    claim: {
      text: "StreamGuard claims each home recording of its free broadcast is infringement. The use is private, non-commercial, and shifts a free program in time rather than replacing it.",
    },
    controllingPrecedentId: "sony-universal",
    // Before Sony: copying a whole program was infringement → INFRINGES.
    baselineRuling: "INFRINGES",
    // After Sony: private non-commercial time-shifting is fair use → FAIR USE.
    flip: { precedentId: "sony-universal", ruling: "FAIR_USE" },
    unlocksBefore: ["sony-universal"],
    epilogue: {
      realCase: "Sony v. Universal ('Betamax', 1984)",
      text: "The studios tried to kill the home video recorder in court. By one vote the Court held private time-shifting was fair use and a device with substantial noninfringing uses was legal — the ruling that made the VCR, and every recording device after it, possible.",
    },
  },

  // 010 — THE HARPER & ROW FLIP: the heart of an unpublished work. FAIR USE → INFRINGES.
  {
    id: "CASE-010",
    caption: "MemoirHouse v. The Daily Dispatch",
    era: "1980s",
    year: 2232,
    summary:
      "Weeks before a former official's memoir was to be published, a newspaper obtained the manuscript and printed its most explosive 300 words — the confession at its core. The paper calls it news reporting.",
    works: {
      original: { title: "A Reckoning (unpublished manuscript)", kind: "book", caption: "Memoir, not yet published", year: 2232 },
      accused: { title: "Dispatch exclusive", kind: "book", caption: "Prints the manuscript's key confession", year: 2232 },
    },
    factors: {
      purpose: { commercial: true, transformative: false }, // news scoop, but verbatim & to sell papers
      nature: { creative: true, unpublished: true }, // the key fact: still unpublished
      amount: { substantial: false, heart: true }, // small in quantity, but the heart
      market: { substitutes: true }, // scoops the author's right of first publication
    },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "MemoirHouse", number: "TX-5-880-114", year: 2232, valid: true },
    claim: {
      text: "The Dispatch claims news-reporting fair use. But it took the qualitative heart of a still-unpublished work and beat the author to first publication.",
    },
    controllingPrecedentId: "harper-row",
    // Before Harper & Row: a short quote for 'news reporting' reads as fair use → FAIR USE.
    baselineRuling: "FAIR_USE",
    // After Harper & Row: taking the heart of an unpublished work defeats the defense → INFRINGES.
    flip: { precedentId: "harper-row", ruling: "INFRINGES" },
    unlocksBefore: ["harper-row"],
    epilogue: {
      realCase: "Harper & Row v. Nation Enterprises (1985)",
      text: "The Nation scooped President Ford's memoir by printing ~300 words about the Nixon pardon before Time could run its licensed excerpt. The Court held it infringed: the words were the 'heart' of the book, and an author's right to control *first* publication weighs heavily against fair use.",
    },
  },

  // 011 — THE CAMPBELL FLIP: parody that targets the original. INFRINGES → FAIR USE.
  {
    id: "CASE-011",
    caption: "Soggy the Frog Music v. The Ribbit Sisters",
    era: "1990s",
    year: 2233,
    summary:
      "The Ribbit Sisters recorded a raunchy send-up of the wholesome children's anthem 'Soggy the Frog,' twisting its lyrics to mock how saccharine and commercialized the original is. It sold well.",
    works: {
      original: { title: "'Soggy the Frog'", kind: "album", caption: "Beloved wholesome children's anthem", year: 2210 },
      accused: { title: "'Soggy the Frog (Swamp Mix)'", kind: "album", caption: "Raunchy parody mocking the original", year: 2233 },
    },
    factors: {
      purpose: { commercial: true, transformative: true }, // sold for profit, but mocks the original
      nature: { creative: true, unpublished: false },
      amount: { substantial: true, heart: true }, // conjures up the hook — necessary to parody
      market: { substitutes: false }, // a rude parody does not replace the children's song
    },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "Soggy the Frog Music", number: "PA-2-410-777", year: 2210, valid: true },
    claim: {
      text: "Soggy the Frog Music claims the parody copied its melody and hook for profit. The send-up targets and comments on the original, transforming its saccharine message into mockery.",
    },
    controllingPrecedentId: "campbell-acuff",
    // Before Campbell: a commercial song that copies the hook reads as infringement → INFRINGES.
    baselineRuling: "INFRINGES",
    // After Campbell: parody that comments on the original is transformative → FAIR USE.
    flip: { precedentId: "campbell-acuff", ruling: "FAIR_USE" },
    unlocksBefore: ["campbell-acuff"],
    epilogue: {
      realCase: "Campbell v. Acuff-Rose ('Oh, Pretty Woman', 1994)",
      text: "2 Live Crew's raunchy version of Roy Orbison's hit was ruled a potential fair use: parody that comments on the original is transformative, and being commercial is not dispositive. The case gave 'transformative use' its central place in fair-use law.",
    },
  },

  // 012 — SATIRE ≠ PARODY + mis-citation gotcha. INFRINGES (cites Campbell wrongly).
  {
    id: "CASE-012",
    caption: "Rowan (photographer) v. Blyth (sculptor)",
    era: "1990s",
    year: 2233,
    summary:
      "Blyth turned Rowan's tender photograph of a couple holding puppies into a giant sculpture — to comment on consumerism and society, not on Rowan's photo at all. Blyth cites the Parody Rule.",
    works: {
      original: { title: "'Armful of Puppies' (photo)", kind: "photo", caption: "A tender photograph by Rowan", year: 2228 },
      accused: { title: "'Consumer Idyll' (sculpture)", kind: "sculpture", caption: "The photo rebuilt as a sculpture", year: 2233 },
    },
    factors: {
      purpose: { commercial: true, transformative: false }, // comments on society, NOT on the photo → not transformative of it
      nature: { creative: true, unpublished: false },
      amount: { substantial: true, heart: true }, // copies the whole composition
      market: { substitutes: false },
    },
    copyrightable: true,
    inPublicDomain: false,
    ownershipValid: true,
    accusedPredatesOriginal: false,
    wrongBodyOfLaw: false,
    registration: { registrant: "M. Rowan", number: "VA-2-228-640", year: 2228, valid: true },
    claim: {
      text: "Blyth admits copying the photograph but cites the Parody Rule, calling the sculpture a transformative parody. Yet it mocks society at large — not Rowan's photo — so the parody justification for copying is absent.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false, // Campbell is misapplied: this is satire, not parody
    },
    controllingPrecedentId: "rogers-koons",
    // Satire copying that does not target the original is not fair use, before or after the parody rule.
    baselineRuling: "INFRINGES",
    unlocksBefore: ["rogers-koons"],
    epilogue: {
      realCase: "Rogers v. Koons ('String of Puppies', 1992)",
      text: "Jeff Koons had a photo of a couple with puppies turned into a sculpture and claimed parody. The court disagreed: because the work commented on society rather than on the photograph itself, it was satire, not parody — and satire has no special claim to copy the original. Infringement. (Koons would later win Blanch v. Koons on genuinely transformative facts — same artist, opposite result.)",
    },
  },
];

/** Lookup by id. */
export const CASE_BY_ID: Record<string, Case> = Object.fromEntries(CASES.map((c) => [c.id, c]));
