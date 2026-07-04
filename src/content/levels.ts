/**
 * The level spine (DESIGN.md §4, §8, §12).
 *
 * Six doctrines, each a LEVEL: drill the fictional `synopses` against the working
 * rule until mastery, then decide the `boss` — the real landmark case — which
 * canonizes the rule into the permanent rulebook.
 *
 * Synopses are graded with the working rule ACTIVE (permanent + working), so the
 * working rule is decisive: each doctrine synopsis carries a `flips` entry pointing
 * at the level's working precedent. Threshold distractors (public domain, forged
 * seal, wrong venue) grade on their predicate alone and force the player to read,
 * not pattern-match.
 *
 * Level 6 contains the payoff: its satire synopses (and boss) carry an ordered
 * `flips` chain — Campbell would make them FAIR USE, then Rogers narrows that back
 * to INFRINGES. The same facts resolve differently as the rulebook evolves.
 */

import type { Case, Level } from "../engine/types";

/** Clean threshold predicates — a real merits fight, no DISMISS gate. */
const clean = {
  copyrightable: true,
  inPublicDomain: false,
  ownershipValid: true,
  accusedPredatesOriginal: false,
  wrongBodyOfLaw: false,
} as const;

// Factor presets (the four fair-use factors as plain booleans).
const F = {
  infringing: {
    purpose: { commercial: true, transformative: false },
    nature: { creative: true, unpublished: false },
    amount: { substantial: true, heart: true },
    market: { substitutes: true },
  },
  facts: {
    purpose: { commercial: true, transformative: false },
    nature: { creative: false, unpublished: false },
    amount: { substantial: true, heart: false },
    market: { substitutes: true },
  },
  timeShift: {
    purpose: { commercial: false, transformative: false },
    nature: { creative: true, unpublished: false },
    amount: { substantial: true, heart: false },
    market: { substitutes: false },
  },
  heartUnpublished: {
    purpose: { commercial: true, transformative: false },
    nature: { creative: true, unpublished: true },
    amount: { substantial: false, heart: true },
    market: { substitutes: true },
  },
  publishedSnippet: {
    purpose: { commercial: true, transformative: true },
    nature: { creative: true, unpublished: false },
    amount: { substantial: false, heart: false },
    market: { substitutes: false },
  },
  parody: {
    purpose: { commercial: true, transformative: true },
    nature: { creative: true, unpublished: false },
    amount: { substantial: true, heart: true },
    market: { substitutes: false },
  },
} as const;

const reg = (registrant: string, number: string, year: number, valid = true) => ({
  registrant,
  number,
  year,
  valid,
});

export const LEVELS: Level[] = [
  // ===========================================================================
  // LEVEL 1 — The Expression Rule (boss: Baker v. Selden)
  // ===========================================================================
  {
    id: "L1",
    title: "The Expression Rule",
    era: "FOUNDATIONS",
    workingPrecedentId: "baker-selden",
    canonizes: "baker-selden",
    synopses: [
      {
        id: "L1-S1",
        caption: "QuickTax Method v. FormFolks",
        era: "FOUNDATIONS",
        year: 2231,
        summary: "QuickTax sues over a blank tax-prep form and the step-by-step method printed beside it. FormFolks sells blank forms laid out the same way.",
        works: {
          original: { title: "The QuickTax Method", kind: "form", caption: "A tax method + blank forms", year: 2229 },
          accused: { title: "FormFolks Filing Kit", kind: "form", caption: "Blank ruled forms", year: 2231 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("QuickTax Method", "TX-4-229-118", 2229),
        claim: { text: "QuickTax says FormFolks copied its form layout and its whole filing method." },
        controllingPrecedentId: "baker-selden",
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: "baker-selden", ruling: "DISMISS" }],
      },
      {
        id: "L1-S2",
        decisiveFactorKeys: ["amount.substantial", "amount.heart"],
        caption: "Muralist Vane v. Poster Pirate",
        era: "FOUNDATIONS",
        year: 2231,
        summary: "Poster Pirate scanned Vane's registered illustration and sold it verbatim as posters. Same image, no changes.",
        works: {
          original: { title: "Ash & Ember", kind: "photo", caption: "Registered illustration, 2228", year: 2228 },
          accused: { title: "Ash & Ember (poster)", kind: "photo", caption: "Verbatim reproduction sold for cash", year: 2231 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("M. Vane", "VA-2-901-556", 2228),
        claim: { text: "Vane says Poster Pirate reproduced the illustration exactly and sold it." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
      },
      {
        id: "L1-S3",
        caption: "Grumbly Foods v. Snack Rebel",
        era: "FOUNDATIONS",
        year: 2231,
        summary: "Grumbly is furious a rival's snack brand has a confusingly similar name and mascot 'stealing our customers.' The complaint is about brand confusion, not copying of a creative work.",
        works: {
          original: { title: "GRUMBLY-O's", kind: "logo", caption: "Brand name + mascot", year: 2220 },
          accused: { title: "GRUMBLZ", kind: "logo", caption: "Rival brand name + mascot", year: 2231 },
        },
        factors: F.infringing,
        ...clean,
        wrongBodyOfLaw: true,
        registration: reg("Grumbly Foods", "—", 2220),
        claim: { text: "Grumbly says the rival's name and mascot 'confuse our customers and steal our brand.'" },
        controllingPrecedentId: "R-VENUE",
        baselineRuling: "DISMISS",
      },
    ],
    boss: {
      id: "L1-BOSS",
      caption: "Selden's Estate v. Baker",
      era: "FOUNDATIONS",
      year: 2231,
      summary: "The estate of a famous accountant sues a rival publisher. Their treatise explained a bookkeeping system and printed blank ledger forms to use it. The rival's book uses a similar system and similar forms.",
      works: {
        original: { title: "Selden's Condensed Ledger", kind: "book", caption: "A bookkeeping treatise + blank forms", year: 2219 },
        accused: { title: "Baker's Ledger Companion", kind: "book", caption: "A rival book using a like system", year: 2229 },
      },
      factors: F.infringing,
      ...clean,
      registration: reg("Estate of C. Selden", "TX-1-219-004", 2219),
      claim: { text: "The estate insists the rival 'stole the entire system' — the columns, the totals, the whole method of keeping books." },
      controllingPrecedentId: "baker-selden",
      baselineRuling: "INFRINGES",
      flips: [{ precedentId: "baker-selden", ruling: "DISMISS" }],
      isBoss: true,
      epilogue: {
        realCase: "Baker v. Selden (1879)",
        text: "The Supreme Court held a book explaining a bookkeeping system could not lock up the system or the blank forms needed to use it. Copyright covers the explanation, never the method — the foundation of the idea/expression line every later case builds on.",
      },
    },
  },

  // ===========================================================================
  // LEVEL 2 — The Facts Rule (boss: Feist v. Rural)
  // ===========================================================================
  {
    id: "L2",
    title: "The Facts Rule",
    era: "FOUNDATIONS",
    workingPrecedentId: "feist-rural",
    canonizes: "feist-rural",
    synopses: [
      {
        id: "L2-S1",
        caption: "Yellowvane Directory v. QuickList",
        era: "FOUNDATIONS",
        year: 2231,
        summary: "QuickList copied every name, address, and number out of Yellowvane's alphabetical phone directory. Yellowvane spent a fortune compiling it.",
        works: {
          original: { title: "The Yellowvane Directory", kind: "book", caption: "Alphabetized listing of every resident", year: 2229 },
          accused: { title: "QuickList Lookup", kind: "code", caption: "Same names & numbers, copied wholesale", year: 2231 },
        },
        factors: F.facts,
        ...clean,
        registration: reg("Yellowvane Directory", "TX-3-118-902", 2229),
        claim: { text: "Yellowvane says QuickList copied its entire directory. The listings are raw facts in plain alphabetical order." },
        controllingPrecedentId: "feist-rural",
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: "feist-rural", ruling: "DISMISS" }],
      },
      {
        id: "L2-S2",
        decisiveFactorKeys: ["nature.creative"],
        caption: "Curator Bell v. Cheap Anthology Co.",
        era: "FOUNDATIONS",
        year: 2231,
        summary: "Bell hand-picked 40 obscure poems and arranged them into an acclaimed themed anthology. The rival reprinted Bell's exact selection and running order.",
        works: {
          original: { title: "Bell's Midnight Verse", kind: "book", caption: "An original selection & arrangement of poems", year: 2227 },
          accused: { title: "Cheap Midnight Verse", kind: "book", caption: "Bell's exact picks & order, reprinted", year: 2231 },
        },
        factors: { ...F.infringing, nature: { creative: true, unpublished: false } },
        ...clean,
        registration: reg("A. Bell", "TX-3-440-771", 2227),
        claim: { text: "Bell says the rival copied the creative selection and arrangement — which poems, in which order." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
      },
      {
        id: "L2-S3",
        caption: "StatVault v. BoxScore Bot",
        era: "FOUNDATIONS",
        year: 2231,
        summary: "BoxScore Bot scraped StatVault's table of raw game scores and republished the numbers. No commentary, just the facts.",
        works: {
          original: { title: "StatVault Season Tables", kind: "code", caption: "Raw scores in a plain table", year: 2230 },
          accused: { title: "BoxScore Bot", kind: "code", caption: "The same numbers, republished", year: 2231 },
        },
        factors: F.facts,
        ...clean,
        registration: reg("StatVault", "TX-3-990-112", 2230),
        claim: { text: "StatVault says the bot copied its whole stats table. The entries are raw scores anyone can observe." },
        controllingPrecedentId: "feist-rural",
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: "feist-rural", ruling: "DISMISS" }],
      },
    ],
    boss: {
      id: "L2-BOSS",
      caption: "Rural Telephone v. Feist Publications",
      era: "FOUNDATIONS",
      year: 2231,
      summary: "A local phone company sues a regional publisher that copied its white-pages listings into a wider directory. The company argues the sheer labor of compiling every subscriber earns protection.",
      works: {
        original: { title: "Rural White Pages", kind: "book", caption: "Alphabetized subscriber listings", year: 2228 },
        accused: { title: "Feist Area-Wide Directory", kind: "book", caption: "Listings copied into a bigger book", year: 2230 },
      },
      factors: F.facts,
      ...clean,
      registration: reg("Rural Telephone", "TX-2-228-118", 2228),
      claim: { text: "Rural argues its 'sweat of the brow' — years of labor gathering every name — must be worth protecting." },
      controllingPrecedentId: "feist-rural",
      baselineRuling: "INFRINGES",
      flips: [{ precedentId: "feist-rural", ruling: "DISMISS" }],
      isBoss: true,
      epilogue: {
        realCase: "Feist v. Rural Telephone (1991)",
        text: "For decades 'sweat of the brow' rewarded the labor of compiling facts. Feist swept it away: facts are discovered, not authored, and an alphabetical white-pages listing has no spark of originality. Overnight, databases of pure fact lost their copyright — 'sweat of the brow is not enough.'",
      },
    },
  },

  // ===========================================================================
  // LEVEL 3 — The Time-Shift Rule (boss: Sony v. Universal)
  // ===========================================================================
  {
    id: "L3",
    title: "The Time-Shift Rule",
    era: "1980s",
    workingPrecedentId: "sony-universal",
    canonizes: "sony-universal",
    synopses: [
      {
        id: "L3-S1",
        decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
        caption: "StreamGuard Studios v. Homereel",
        era: "1980s",
        year: 2232,
        summary: "A private citizen used a home recorder to tape free broadcasts so she could watch them after her night shift.",
        works: {
          original: { title: "The Nightly Broadcast", kind: "film", caption: "Free over-the-air program", year: 2232 },
          accused: { title: "Homereel Recordings", kind: "film", caption: "Private tapes for later viewing", year: 2232 },
        },
        factors: F.timeShift,
        ...clean,
        registration: reg("StreamGuard Studios", "PA-4-556-201", 2232),
        claim: { text: "StreamGuard says each home recording of its free broadcast is infringement. The use is private, non-commercial, and shifts a free program in time." },
        controllingPrecedentId: "sony-universal",
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: "sony-universal", ruling: "FAIR_USE" }],
      },
      {
        id: "L3-S2",
        decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
        caption: "StreamGuard Studios v. BootlegBarn",
        era: "1980s",
        year: 2232,
        summary: "BootlegBarn recorded the same broadcasts, burned them to discs, and sold the discs at a market stall.",
        works: {
          original: { title: "The Nightly Broadcast", kind: "film", caption: "Free over-the-air program", year: 2232 },
          accused: { title: "BootlegBarn Discs", kind: "film", caption: "Recordings burned to disc and sold", year: 2232 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("StreamGuard Studios", "PA-4-556-201", 2232),
        claim: { text: "StreamGuard says BootlegBarn sold recordings of its programs for profit — a market substitute, not private viewing." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
      },
      {
        id: "L3-S3",
        caption: "MonoSound v. BeatBazaar",
        era: "1980s",
        year: 2232,
        summary: "MonoSound waves a registration certificate — but the seal is wrong, the number's format never existed, and it is dated a year the Bureau was closed.",
        works: {
          original: { title: "Chrome Nocturne", kind: "album", caption: "Track allegedly registered 2230", year: 2230 },
          accused: { title: "Chrome Nocturne (re-upload)", kind: "album", caption: "A re-upload, 2232", year: 2232 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("MonoSound", "SR-9-XX-000-000", 2230, false),
        claim: { text: "MonoSound produces a certificate to prove its rights — but the seal is forged and the number's format is impossible." },
        controllingPrecedentId: "R-REGISTRATION",
        baselineRuling: "DISMISS",
      },
    ],
    boss: {
      id: "L3-BOSS",
      decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
      caption: "Universal City Studios v. Sony",
      era: "1980s",
      year: 2232,
      summary: "The studios sue the maker of a home video recorder, arguing that every owner who tapes a broadcast is a pirate and the device itself should be banned.",
      works: {
        original: { title: "Studio Broadcasts", kind: "film", caption: "Programs aired free to air", year: 2232 },
        accused: { title: "The Betamax Recorder", kind: "film", caption: "A device that tapes broadcasts for later", year: 2232 },
      },
      factors: F.timeShift,
      ...clean,
      registration: reg("Universal City Studios", "PA-4-900-233", 2232),
      claim: { text: "The studios argue the recorder exists to copy their programs and must be stopped — even though owners mostly just watch shows later." },
      controllingPrecedentId: "sony-universal",
      baselineRuling: "INFRINGES",
      flips: [{ precedentId: "sony-universal", ruling: "FAIR_USE" }],
      isBoss: true,
      epilogue: {
        realCase: "Sony v. Universal ('Betamax', 1984)",
        text: "The studios tried to kill the home video recorder in court. By one vote the Court held private time-shifting was fair use and a device with substantial noninfringing uses was legal — the ruling that made the VCR, and every recording device after it, possible.",
      },
    },
  },

  // ===========================================================================
  // LEVEL 4 — The Heart Rule (boss: Harper & Row v. Nation)
  // ===========================================================================
  {
    id: "L4",
    title: "The Heart Rule",
    era: "1980s",
    workingPrecedentId: "harper-row",
    canonizes: "harper-row",
    synopses: [
      {
        id: "L4-S1",
        decisiveFactorKeys: ["amount.heart", "nature.unpublished"],
        caption: "MemoirHouse v. The Daily Dispatch",
        era: "1980s",
        year: 2232,
        summary: "Weeks before a former official's memoir was to be published, a newspaper obtained the manuscript and printed its most explosive 300 words — the confession at its core. The paper calls it news reporting.",
        works: {
          original: { title: "A Reckoning (unpublished)", kind: "book", caption: "Memoir, not yet published", year: 2232 },
          accused: { title: "Dispatch exclusive", kind: "book", caption: "Prints the manuscript's key confession", year: 2232 },
        },
        factors: F.heartUnpublished,
        ...clean,
        registration: reg("MemoirHouse", "TX-5-880-114", 2232),
        claim: { text: "The Dispatch claims news-reporting fair use. But it took the qualitative heart of a still-unpublished work and beat the author to first publication." },
        controllingPrecedentId: "harper-row",
        baselineRuling: "FAIR_USE",
        flips: [{ precedentId: "harper-row", ruling: "INFRINGES" }],
      },
      {
        id: "L4-S2",
        decisiveFactorKeys: ["purpose.transformative", "nature.unpublished"],
        caption: "Senator Cray v. The Civic Review",
        era: "1980s",
        year: 2232,
        summary: "A magazine quoted two routine paragraphs from a speech the senator had already delivered in public, adding pages of its own critique.",
        works: {
          original: { title: "The Cray Address", kind: "book", caption: "A speech already delivered publicly", year: 2231 },
          accused: { title: "Civic Review critique", kind: "book", caption: "Two paragraphs quoted, heavily analyzed", year: 2232 },
        },
        factors: F.publishedSnippet,
        ...clean,
        registration: reg("J. Cray", "TX-5-330-900", 2231),
        claim: { text: "The senator says any quoting infringes. But the speech was already public, the quote is a minor passage, and the magazine adds substantial commentary of its own." },
        baselineRuling: "FAIR_USE",
      },
      {
        id: "L4-S3",
        decisiveFactorKeys: ["amount.heart", "nature.unpublished"],
        caption: "Vellum Press v. Scoop Weekly",
        era: "1980s",
        year: 2232,
        summary: "Scoop Weekly got hold of a novelist's unfinished, unpublished manuscript and ran its climactic final chapter — the twist the whole book builds to — to sell copies.",
        works: {
          original: { title: "The Last Lantern (unpublished)", kind: "book", caption: "Unfinished novel, not yet released", year: 2232 },
          accused: { title: "Scoop Weekly exclusive", kind: "book", caption: "Prints the unpublished final chapter", year: 2232 },
        },
        factors: { ...F.heartUnpublished, amount: { substantial: true, heart: true } },
        ...clean,
        registration: reg("Vellum Press", "TX-5-881-220", 2232),
        claim: { text: "Scoop Weekly claims public interest. But it printed the unpublished heart of the book — the ending — before the author could release it." },
        controllingPrecedentId: "harper-row",
        baselineRuling: "FAIR_USE",
        flips: [{ precedentId: "harper-row", ruling: "INFRINGES" }],
      },
    ],
    boss: {
      id: "L4-BOSS",
      decisiveFactorKeys: ["amount.heart", "nature.unpublished"],
      caption: "Harper & Row v. The Nation",
      era: "1980s",
      year: 2232,
      summary: "A magazine obtained a leaked copy of a former president's unpublished memoir and rushed a story quoting the few hundred words about his most infamous decision — days before the authorized excerpt was due to run.",
      works: {
        original: { title: "A President's Memoir (unpublished)", kind: "book", caption: "Memoir under license, not yet published", year: 2232 },
        accused: { title: "The Nation's scoop", kind: "book", caption: "Quotes the pardon passage first", year: 2232 },
      },
      factors: F.heartUnpublished,
      ...clean,
      registration: reg("Harper & Row", "TX-5-882-001", 2232),
      claim: { text: "The magazine pleads news reporting on a matter of enormous public interest — but it scooped the unpublished heart of the book and killed the licensed excerpt." },
      controllingPrecedentId: "harper-row",
      baselineRuling: "FAIR_USE",
      flips: [{ precedentId: "harper-row", ruling: "INFRINGES" }],
      isBoss: true,
      epilogue: {
        realCase: "Harper & Row v. Nation Enterprises (1985)",
        text: "The Nation scooped President Ford's memoir by printing ~300 words about the Nixon pardon before Time could run its licensed excerpt. The Court held it infringed: the words were the 'heart' of the book, and an author's right to control first publication weighs heavily against fair use.",
      },
    },
  },

  // ===========================================================================
  // LEVEL 5 — The Parody Rule (boss: Campbell v. Acuff-Rose)
  // ===========================================================================
  {
    id: "L5",
    title: "The Parody Rule",
    era: "1990s",
    workingPrecedentId: "campbell-acuff",
    canonizes: "campbell-acuff",
    synopses: [
      {
        id: "L5-S1",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Soggy the Frog Music v. The Ribbit Sisters",
        era: "1990s",
        year: 2233,
        summary: "The Ribbit Sisters recorded a raunchy send-up of the wholesome children's anthem 'Soggy the Frog,' twisting its lyrics to mock how saccharine and commercialized the original is. It sold well.",
        works: {
          original: { title: "'Soggy the Frog'", kind: "album", caption: "Beloved wholesome children's anthem", year: 2210 },
          accused: { title: "'Soggy (Swamp Mix)'", kind: "album", caption: "Raunchy parody mocking the original", year: 2233 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Soggy the Frog Music", "PA-2-410-777", 2210),
        claim: { text: "Soggy the Frog Music says the send-up copied its melody and hook for profit. The parody targets and comments on the original, mocking its saccharine message." },
        controllingPrecedentId: "campbell-acuff",
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: "campbell-acuff", ruling: "FAIR_USE" }],
      },
      {
        id: "L5-S2",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Anthem Records v. Karaoke King",
        era: "1990s",
        year: 2233,
        summary: "Karaoke King re-recorded a hit ballad note-for-note — same tune, same sincere lyrics — to sell as a paid sing-along track. It says nothing about the original; it just reuses it.",
        works: {
          original: { title: "'Endless Sky'", kind: "album", caption: "A sincere hit ballad", year: 2225 },
          accused: { title: "'Endless Sky' (sing-along)", kind: "album", caption: "A straight, paid re-recording", year: 2233 },
        },
        factors: { ...F.infringing, purpose: { commercial: true, transformative: false } },
        ...clean,
        registration: reg("Anthem Records", "PA-2-225-118", 2225),
        claim: { text: "Karaoke King calls it a fair-use 'take' on the song. But it does not comment on or mock the original — it just re-sells the same sincere ballad for profit." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
      },
      {
        id: "L5-S3",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Golden Oldies v. Sneer Collective",
        era: "1990s",
        year: 2233,
        summary: "The Sneer Collective rewrote a nostalgic patriotic standard into a biting parody that ridicules the original's blind flag-waving, quoting its famous chorus to skewer it.",
        works: {
          original: { title: "'Marching Proud'", kind: "album", caption: "A nostalgic patriotic standard", year: 2208 },
          accused: { title: "'Marching Dumb'", kind: "album", caption: "A parody ridiculing the original", year: 2233 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Golden Oldies", "PA-2-208-441", 2208),
        claim: { text: "Golden Oldies says the parody stole its chorus. The send-up quotes that chorus precisely to mock the original's message — commenting on the song itself." },
        controllingPrecedentId: "campbell-acuff",
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: "campbell-acuff", ruling: "FAIR_USE" }],
      },
    ],
    boss: {
      id: "L5-BOSS",
      decisiveFactorKeys: ["purpose.transformative"],
      caption: "Acuff-Rose Music v. Campbell",
      era: "1990s",
      year: 2233,
      summary: "A rap group recorded a crude, funny version of a beloved rock ballad about a pretty woman — flipping its romantic lines into a raucous mockery of the original's wholesomeness. They sold it, and the publisher sued.",
      works: {
        original: { title: "'Oh, Pretty Lady'", kind: "album", caption: "A beloved romantic rock ballad", year: 2211 },
        accused: { title: "'Pretty Lady (Crew Cut)'", kind: "album", caption: "A crude parody flipping its lines", year: 2233 },
      },
      factors: F.parody,
      ...clean,
      registration: reg("Acuff-Rose Music", "PA-2-211-900", 2211),
      claim: { text: "The publisher stresses the parody was sold commercially and copied the song's signature riff — surely that defeats any fair-use claim?" },
      controllingPrecedentId: "campbell-acuff",
      baselineRuling: "INFRINGES",
      flips: [{ precedentId: "campbell-acuff", ruling: "FAIR_USE" }],
      isBoss: true,
      epilogue: {
        realCase: "Campbell v. Acuff-Rose ('Oh, Pretty Woman', 1994)",
        text: "2 Live Crew's raunchy version of Roy Orbison's hit was ruled a potential fair use: parody that comments on the original is transformative, and being commercial is not dispositive. The case gave 'transformative use' its central place in fair-use law.",
      },
    },
  },

  // ===========================================================================
  // LEVEL 6 — The Satire Line (boss: Rogers v. Koons)
  // The payoff: Campbell (now permanent) would grant fair use; Rogers narrows it
  // back to INFRINGES for copying that doesn't target the original.
  // ===========================================================================
  {
    id: "L6",
    title: "The Satire Line",
    era: "1990s",
    workingPrecedentId: "rogers-koons",
    canonizes: "rogers-koons",
    synopses: [
      {
        id: "L6-S1",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Photographer Rowan v. Sculptor Blyth",
        era: "1990s",
        year: 2233,
        summary: "Blyth turned Rowan's tender photograph of a couple holding puppies into a giant sculpture — to comment on consumerism and society at large, not on Rowan's photo. Blyth cites the Parody Rule.",
        works: {
          original: { title: "'Armful of Puppies' (photo)", kind: "photo", caption: "A tender photograph by Rowan", year: 2228 },
          accused: { title: "'Consumer Idyll' (sculpture)", kind: "sculpture", caption: "The photo rebuilt as a sculpture", year: 2233 },
        },
        factors: { ...F.parody, purpose: { commercial: true, transformative: false } },
        ...clean,
        registration: reg("M. Rowan", "VA-2-228-640", 2228),
        claim: {
          text: "Blyth admits copying the photo but cites the Parody Rule, calling the sculpture transformative. Yet it mocks society at large — not Rowan's photo — so the parodic justification for copying is absent.",
          citedPrecedentId: "campbell-acuff",
          citedCorrectly: false,
        },
        controllingPrecedentId: "rogers-koons",
        baselineRuling: "INFRINGES",
        // Campbell alone would flip this to FAIR USE; Rogers narrows it back.
        flips: [
          { precedentId: "campbell-acuff", ruling: "FAIR_USE" },
          { precedentId: "rogers-koons", ruling: "INFRINGES" },
        ],
      },
      {
        id: "L6-S2",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Pop Idol Music v. The Spoofers",
        era: "1990s",
        year: 2233,
        summary: "The Spoofers rewrote a chart-topping pop anthem into a parody that mocks that very song's vanity — quoting its hook to ridicule the original. It clearly targets the song itself.",
        works: {
          original: { title: "'Look At Me'", kind: "album", caption: "A vain chart-topping anthem", year: 2229 },
          accused: { title: "'Look At Me (Please)'", kind: "album", caption: "A parody mocking the original", year: 2233 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Pop Idol Music", "PA-2-229-770", 2229),
        claim: { text: "Pop Idol says the parody stole its hook. But the send-up targets and ridicules this very song — a true parody, not satire of the world." },
        controllingPrecedentId: "campbell-acuff",
        baselineRuling: "INFRINGES",
        // A genuine parody: Campbell grants fair use and Rogers does not narrow it.
        flips: [{ precedentId: "campbell-acuff", ruling: "FAIR_USE" }],
      },
      {
        id: "L6-S3",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Illustrator Fenn v. Adman Cole",
        era: "1990s",
        year: 2233,
        summary: "Cole copied Fenn's famous illustration wholesale into an ad campaign as a wink about mass consumption — using the image to comment on advertising culture, not to say anything about Fenn's illustration.",
        works: {
          original: { title: "'The Gleaners'", kind: "photo", caption: "Fenn's famous illustration", year: 2224 },
          accused: { title: "'Buy More' campaign", kind: "photo", caption: "The illustration reused in ads", year: 2233 },
        },
        factors: { ...F.parody, purpose: { commercial: true, transformative: false } },
        ...clean,
        registration: reg("R. Fenn", "VA-2-224-118", 2224),
        claim: { text: "Cole calls the ad a transformative comment on consumer culture. But it borrows Fenn's image to comment on society, not on the illustration itself — satire, not parody." },
        controllingPrecedentId: "rogers-koons",
        baselineRuling: "INFRINGES",
        flips: [
          { precedentId: "campbell-acuff", ruling: "FAIR_USE" },
          { precedentId: "rogers-koons", ruling: "INFRINGES" },
        ],
      },
    ],
    boss: {
      id: "L6-BOSS",
      decisiveFactorKeys: ["purpose.transformative"],
      caption: "Rogers v. Koons",
      era: "1990s",
      year: 2233,
      summary: "A famous artist had a street photographer's postcard of a couple cradling a litter of puppies remade as a large sculpture for a gallery show about the banality of mass culture. He never asked. Sued, he claims parody.",
      works: {
        original: { title: "'String of Puppies' (photo)", kind: "photo", caption: "A photographer's tender postcard", year: 2226 },
        accused: { title: "'String of Puppies' (sculpture)", kind: "sculpture", caption: "The photo remade as gallery art", year: 2233 },
      },
      factors: { ...F.parody, purpose: { commercial: true, transformative: false } },
      ...clean,
      registration: reg("A. Rogers", "VA-2-226-004", 2226),
      claim: {
        text: "Koons argues his sculpture is a fair-use parody critiquing a materialist society — and cites the Parody Rule. But the critique is of society, not of the photograph he copied.",
        citedPrecedentId: "campbell-acuff",
        citedCorrectly: false,
      },
      controllingPrecedentId: "rogers-koons",
      baselineRuling: "INFRINGES",
      flips: [
        { precedentId: "campbell-acuff", ruling: "FAIR_USE" },
        { precedentId: "rogers-koons", ruling: "INFRINGES" },
      ],
      isBoss: true,
      epilogue: {
        realCase: "Rogers v. Koons ('String of Puppies', 1992)",
        text: "Jeff Koons had a photo of a couple with puppies turned into a sculpture and claimed parody. The court disagreed: because the work commented on society rather than on the photograph itself, it was satire, not parody — and satire has no special claim to copy the original. Infringement. (Koons would later win Blanch v. Koons on genuinely transformative facts — same artist, opposite result.)",
      },
    },
  },
];

/** Every case in the campaign, flattened (synopses then boss, per level). */
export const CASES: Case[] = LEVELS.flatMap((lvl) => [...lvl.synopses, lvl.boss]);

/** Lookup by id. */
export const CASE_BY_ID: Record<string, Case> = Object.fromEntries(CASES.map((c) => [c.id, c]));

/** Lookup a level by id. */
export const LEVEL_BY_ID: Record<string, Level> = Object.fromEntries(LEVELS.map((l) => [l.id, l]));
