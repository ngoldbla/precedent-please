/**
 * MASTER — The Open-License Rule (boss: Jacobsen v. Katzer, 2008).
 *
 * Doctrine taught: the CONDITIONS of an open-source / open-content license
 * (attribution, notice-retention, source availability, copyleft "share-alike")
 * are conditions on the copyright grant — not mere contract covenants. Strip the
 * conditions and the permission evaporates: you are copying without a license, so
 * it is copyright infringement (with injunctive relief), not a genteel contract
 * breach. "Open" is not "free of obligations."
 *
 * Grading model (docs/CASE_FACTORY.md §5):
 *  - ON-DOCTRINE (defendant broke the license conditions): baseline FAIR_USE — the
 *    naive "it was released open-source, so anything goes" read — flips to INFRINGES
 *    once the Open-License Rule is active.
 *  - COUNTER-EXAMPLE (downstream user who fully COMPLIED): a licensed use, no
 *    infringement — stays FAIR_USE with NO jacobsen flip. Some carry mis-citation
 *    traps (an over-eager author waving the Open-License Rule at someone who obeyed it).
 *  - THRESHOLD distractors rotate the six DISMISS gates so the player must read, not
 *    pattern-match on the word "open."
 *
 * This module is self-contained: it references other rules by string `id` only and
 * never value-imports precedents.ts / levels.ts (would form an init cycle).
 */

import type { Case, Factors, Level, MasterModule, Precedent } from "../authoring";
import { clean, F, reg } from "../authoring";

const ERA = "2000s" as const;
const YEAR = 2236; // diegetic filing year for this era (docs/CASE_FACTORY.md §4)

/**
 * A licensed, fully-compliant downstream use: substantial copying of the open work,
 * but obligations met and no market substitution — permitted, not infringing. The
 * ruling is licence, not fair-use factors; these chips just keep the desk coherent.
 */
const licensed: Factors = {
  purpose: { commercial: true, transformative: false },
  nature: { creative: true, unpublished: false },
  amount: { substantial: true, heart: false },
  market: { substitutes: false },
};

/** A commercial fork that adds real work yet still strips the required conditions. */
const strippedFork: Factors = {
  purpose: { commercial: true, transformative: true },
  nature: { creative: true, unpublished: false },
  amount: { substantial: true, heart: false },
  market: { substitutes: true },
};

// ---------------------------------------------------------------------------
// The Rulebook page this level canonizes.
// ---------------------------------------------------------------------------
const precedent: Precedent = {
  id: "jacobsen-katzer",
  title: "The Open-License Rule",
  era: ERA,
  baseline: false,
  plainText:
    "An open-source or open-content license grants use only on its conditions — keep the attribution, keep the notices and the license text, share the source when required. Strip those conditions and the permission is gone: you are copying without a license. INFRINGES.",
  authenticText:
    "The terms of an open-source license — attribution, retention of copyright notices, source-code availability, copyleft 'share-alike' — are conditions on the scope of the copyright grant, not independent contractual covenants. A licensee who acts outside those conditions acts outside the license and infringes the copyright, exposing itself to injunctive relief rather than mere contract damages. 'Open' is a grant on terms, never a surrender of them.",
  realCase: "Jacobsen v. Katzer (2008)",
  year: 2008,
  realQuote:
    "Open-source license terms such as attribution and source-code availability are conditions of the copyright license — violation is infringement, not mere breach of contract.",
};

// ---------------------------------------------------------------------------
// The drill pool (50) + boss. Answer keys are machine-checked: every case carries
// `intendedRuling`, and the content-integrity test asserts it equals the stamp the
// skeleton (baselineRuling + flips) resolves to under this level's active rulebook.
// ---------------------------------------------------------------------------
const synopses: Case[] = [
  // =========================================================================
  // A. ON-DOCTRINE — conditions BROKEN → the Open-License Rule flips FAIR_USE → INFRINGES
  // =========================================================================
  {
    id: "L11-S1",
    caption: "OpenForge v. StripFork",
    era: ERA,
    year: YEAR,
    summary:
      "OpenForge shipped its engine under a license that says keep the credit line. StripFork sold a paid build with every author name scrubbed — 'it's open source, we can do whatever.'",
    works: {
      original: { title: "OpenForge Engine", kind: "code", caption: "Released under the Credit-Keep License", year: 2231 },
      accused: { title: "StripFork Pro", kind: "code", caption: "Same engine, author names deleted, sold", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("OpenForge Project", "TX-8-231-104", 2231),
    claim: { text: "StripFork admits it copied the engine wholesale and deleted the credits, insisting an open license means 'no strings attached.'" },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S2",
    caption: "Photographer Adair v. CreditVoid",
    era: ERA,
    year: YEAR,
    summary:
      "Adair posted her photos under an attribution-required license. CreditVoid splashed them across a national ad campaign with no credit line anywhere.",
    works: {
      original: { title: "Harbor at Dusk", kind: "photo", caption: "Posted under a credit-required license", year: 2232 },
      accused: { title: "SeaBrand campaign", kind: "photo", caption: "The photos, credit line removed", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("H. Adair", "VA-8-232-551", 2232),
    claim: { text: "CreditVoid says a free-to-use photo carries no obligations — but the one condition of the license was the credit it stripped." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S3",
    caption: "ToneCommons v. AdReel",
    era: ERA,
    year: YEAR,
    summary:
      "A commons musician released a track free for reuse if you name the artist. AdReel dropped it under a car advert and credited no one.",
    works: {
      original: { title: "Slow Circuit", kind: "album", caption: "Open track, attribution required", year: 2233 },
      accused: { title: "AdReel spot", kind: "album", caption: "The track in an ad, artist unnamed", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("ToneCommons", "PA-8-233-219", 2233),
    claim: { text: "AdReel calls the track 'royalty-free.' Free of royalties, yes — not free of the naming condition it ignored." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S4",
    caption: "GlyphOpen v. RelabelWorks",
    era: ERA,
    year: YEAR,
    summary:
      "GlyphOpen released a typeface under an open-font license that must travel with the files. RelabelWorks bundled it into a paid design suite as 'our proprietary face,' license text deleted.",
    works: {
      original: { title: "Meridian Sans", kind: "book", caption: "Open typeface + its license file", year: 2230 },
      accused: { title: "RelabelWorks Suite", kind: "book", caption: "Same glyphs, relicensed proprietary", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("GlyphOpen Foundry", "TX-8-230-770", 2230),
    claim: { text: "RelabelWorks stripped the open-font license and slapped its own on top — reselling a gift as if it had made it." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S5",
    decisiveFactorKeys: ["purpose.commercial"],
    caption: "ShareBack Guild v. LockBox",
    era: ERA,
    year: YEAR,
    summary:
      "The guild's library is copyleft: build on it, publish your source under the same terms. LockBox shipped a derivative in a sealed commercial product and refused to release a single line.",
    works: {
      original: { title: "ShareBack Toolkit", kind: "code", caption: "Copyleft — derivatives must share source", year: 2231 },
      accused: { title: "LockBox Suite", kind: "code", caption: "A closed derivative, source withheld", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("ShareBack Guild", "TX-8-231-337", 2231),
    claim: { text: "LockBox took the copyleft library and locked its derivative shut — the share-alike condition was the whole price of admission." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S6",
    caption: "OpenText Press v. Uncredit Co.",
    era: ERA,
    year: YEAR,
    summary:
      "An open textbook allowed free reuse with author attribution. Uncredit Co. reprinted it as a paid course pack under a new byline — its own.",
    works: {
      original: { title: "Foundations of Optics", kind: "book", caption: "Open textbook, attribution required", year: 2229 },
      accused: { title: "Optics Course Pack", kind: "book", caption: "Reprinted under a false byline, sold", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("OpenText Press", "TX-8-229-118", 2229),
    claim: { text: "Uncredit Co. reused an open book but swapped the author's name for its own — attribution wasn't optional, it was the condition." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S7",
    caption: "KernelWorks v. NoticeNix",
    era: ERA,
    year: YEAR,
    summary:
      "The license required the LICENSE and NOTICE files to ship with any copy. NoticeNix deleted both from its redistribution and told users the code was its own.",
    works: {
      original: { title: "KernelWorks Core", kind: "code", caption: "Open, must ship LICENSE + NOTICE", year: 2232 },
      accused: { title: "NoticeNix Build", kind: "code", caption: "Both files deleted, code rebranded", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("KernelWorks", "TX-8-232-908", 2232),
    claim: { text: "NoticeNix scrubbed the notice files the license said to keep — the permission was conditional on carrying them, and it didn't." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S8",
    caption: "Modeler Sten v. Closedware",
    era: ERA,
    year: YEAR,
    summary:
      "Sten released a 3D printable model under a share-alike commons license. Closedware sold prints and a 'remastered' file under all-rights-reserved, no maker credit.",
    works: {
      original: { title: "Lattice Vase", kind: "sculpture", caption: "Open 3D model, share-alike", year: 2231 },
      accused: { title: "Closedware Vase X", kind: "sculpture", caption: "A closed 'remaster,' credit removed", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("R. Sten", "VA-8-231-442", 2231),
    claim: { text: "Closedware closed a share-alike model and filed off the maker's mark — breaking both the attribution and the share-back condition." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S9",
    caption: "PixelCommons v. ScrubCredit",
    era: ERA,
    year: YEAR,
    summary:
      "An open icon set was free to use if the attribution line stayed. ScrubCredit rebranded the whole set as 'ScrubCredit Originals' and sold licenses to it.",
    works: {
      original: { title: "PixelCommons Icons", kind: "logo", caption: "Open icon set, attribution required", year: 2230 },
      accused: { title: "ScrubCredit Originals", kind: "logo", caption: "The same icons, sold as proprietary", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("PixelCommons", "VA-8-230-661", 2230),
    claim: { text: "ScrubCredit resells an open icon set as its own creation — stripping the attribution the license made a condition of every use." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S10",
    caption: "DataWell v. GreedyGit",
    era: ERA,
    year: YEAR,
    summary:
      "DataWell open-sourced its parser on the condition credits stay in the docs. GreedyGit mirrored the repo, deleted the contributors page, and pitched it to investors as in-house work.",
    works: {
      original: { title: "DataWell Parser", kind: "code", caption: "Open, credits must stay in the docs", year: 2233 },
      accused: { title: "GreedyGit Engine", kind: "code", caption: "Mirror with contributors page deleted", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("DataWell Commons", "TX-8-233-500", 2233),
    claim: { text: "GreedyGit copied the open repo and erased everyone who wrote it — the license permitted the copy only if the credit survived." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S11",
    caption: "AtlasOpen v. DocuStrip",
    era: ERA,
    year: YEAR,
    summary:
      "Open documentary footage came with one string: credit AtlasOpen in the titles. DocuStrip cut the footage into a paid feature and left the credit off entirely.",
    works: {
      original: { title: "Northern Ice (footage)", kind: "film", caption: "Open clips, on-screen credit required", year: 2232 },
      accused: { title: "DocuStrip Feature", kind: "film", caption: "The clips reused, credit omitted", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("AtlasOpen", "PA-8-232-140", 2232),
    claim: { text: "DocuStrip used the open footage and skipped the credit — the single condition attached to the grant it relied on." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S12",
    caption: "Coder Ilse v. Rebrand Rassler",
    era: ERA,
    year: YEAR,
    summary:
      "Rassler forked Ilse's open utility, changed the copyright headers to read 'by Rassler,' and published it — same code, new author, no mention of Ilse.",
    works: {
      original: { title: "Ilse's Diff Tool", kind: "code", caption: "Open, copyright headers must remain", year: 2231 },
      accused: { title: "Rassler Diff", kind: "code", caption: "Headers rewritten to name Rassler", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("I. Ilse", "TX-8-231-712", 2231),
    claim: { text: "Rassler kept the code but rewrote the authorship notices to name himself — the license required those notices to stay intact." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S13",
    caption: "BrushOpen v. PayWall Fork",
    era: ERA,
    year: YEAR,
    summary:
      "An open art pack was share-alike: build on it, keep the derivative open too. PayWall Fork wrapped it in a subscription and released nothing back.",
    works: {
      original: { title: "BrushOpen Set", kind: "photo", caption: "Open textures, share-alike required", year: 2230 },
      accused: { title: "PayWall Texture Vault", kind: "photo", caption: "Behind a paywall, nothing shared back", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("BrushOpen", "VA-8-230-903", 2230),
    claim: { text: "PayWall Fork built on a share-alike pack and released nothing back — the share-alike condition was the price the license set." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S14",
    caption: "VoxLibre v. SilentSample",
    era: ERA,
    year: YEAR,
    summary:
      "VoxLibre's vocal library was free to sample with a credit. SilentSample built a hit around the samples and credited no one, calling the source 'public.'",
    works: {
      original: { title: "VoxLibre Pack", kind: "album", caption: "Open samples, attribution required", year: 2233 },
      accused: { title: "SilentSample Single", kind: "album", caption: "Built on the samples, no credit given", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("VoxLibre", "SR-8-233-221", 2233),
    claim: { text: "SilentSample calls the vocals 'public' — but the license opened them only to those who credited VoxLibre, which it didn't." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S15",
    caption: "LibreLoom v. HeaderScrub",
    era: ERA,
    year: YEAR,
    summary:
      "LibreLoom's framework carried a copyright header in every file, required to stay by the license. HeaderScrub ran a script that deleted all of them before selling the fork.",
    works: {
      original: { title: "LibreLoom Framework", kind: "code", caption: "Open, per-file headers must remain", year: 2232 },
      accused: { title: "HeaderScrub Framework", kind: "code", caption: "Every header stripped, then sold", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("LibreLoom", "TX-8-232-604", 2232),
    claim: { text: "HeaderScrub automated the deletion of every copyright header — precisely the notices the open license conditioned its grant upon." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S16",
    caption: "TemplateCommons v. WhiteLabel Barn",
    era: ERA,
    year: YEAR,
    summary:
      "An open document template asked only that the small 'built with TemplateCommons' line stay. WhiteLabel Barn removed it and resold the templates in bulk.",
    works: {
      original: { title: "TemplateCommons Kit", kind: "form", caption: "Open templates, keep the credit line", year: 2231 },
      accused: { title: "WhiteLabel Bundle", kind: "form", caption: "Credit line removed, resold in bulk", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("TemplateCommons", "TX-8-231-909", 2231),
    claim: { text: "WhiteLabel Barn erased the one small credit line the license required and resold the templates as its own." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S17",
    caption: "OpenText Press v. CloseSource Ltd.",
    era: ERA,
    year: YEAR,
    summary:
      "An open manual permitted translations if the translation stayed open and credited the original. CloseSource Ltd. sold a locked-down translation crediting no one.",
    works: {
      original: { title: "The Field Manual", kind: "book", caption: "Open, translations stay open + credited", year: 2229 },
      accused: { title: "CloseSource Edition", kind: "book", caption: "Locked translation, original uncredited", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("OpenText Press", "TX-8-229-330", 2229),
    claim: { text: "CloseSource translated an open manual, then closed it and dropped the credit — flouting both conditions the license set on derivatives." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S18",
    decisiveFactorKeys: ["purpose.commercial"],
    caption: "ShareBack Guild v. SealedApp",
    era: ERA,
    year: YEAR,
    summary:
      "SealedApp linked the guild's copyleft library straight into a closed commercial product and, when asked for the required source, said the license was 'just a suggestion.'",
    works: {
      original: { title: "ShareBack Crypto", kind: "code", caption: "Copyleft, linking obliges source release", year: 2231 },
      accused: { title: "SealedApp", kind: "code", caption: "Closed product, source refused", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("ShareBack Guild", "TX-8-231-338", 2231),
    claim: { text: "SealedApp used a copyleft library and refused the source release it triggers — treating a binding condition as an optional courtesy." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S19",
    caption: "PixelCommons v. MosaicMill",
    era: ERA,
    year: YEAR,
    summary:
      "MosaicMill tiled ten thousand attribution-required commons photos into a single sold artwork and credited exactly none of the photographers.",
    works: {
      original: { title: "Commons Photo Pool", kind: "photo", caption: "Open images, each needs attribution", year: 2232 },
      accused: { title: "MosaicMill Print", kind: "photo", caption: "Ten thousand images, zero credits", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("PixelCommons", "VA-8-232-118", 2232),
    claim: { text: "MosaicMill says crediting thousands of photographers is 'impractical' — but impracticality doesn't dissolve the license's one condition." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S20",
    caption: "OpenForge v. BadFork Labs",
    era: ERA,
    year: YEAR,
    summary:
      "BadFork kept the code but replaced the open license file with an all-rights-reserved notice claiming BadFork owned every line.",
    works: {
      original: { title: "OpenForge SDK", kind: "code", caption: "Open, its license must travel with it", year: 2231 },
      accused: { title: "BadFork SDK", kind: "code", caption: "License swapped for 'all rights reserved'", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("OpenForge Project", "TX-8-231-105", 2231),
    claim: { text: "BadFork replaced the open license with a claim of total ownership — asserting rights the license never granted and violating its terms." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S21",
    caption: "OpenLoop Audio v. StemThief",
    era: ERA,
    year: YEAR,
    summary:
      "Open stems were free for remixing on the condition the remix stayed open. StemThief sold a locked remix album and credited itself as sole author.",
    works: {
      original: { title: "OpenLoop Stems", kind: "album", caption: "Open, remixes stay open + credited", year: 2233 },
      accused: { title: "StemThief LP", kind: "album", caption: "Locked remix, original uncredited", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("OpenLoop Audio", "SR-8-233-770", 2233),
    claim: { text: "StemThief remixed open stems, locked the result, and named only itself — breaking the share-open and attribution conditions at once." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S22",
    caption: "IconLibre v. SilentFork",
    era: ERA,
    year: YEAR,
    summary:
      "SilentFork shipped IconLibre's open logo kit inside a paid theme and, when the attribution was raised, argued a copyright notice 'clutters the design.'",
    works: {
      original: { title: "IconLibre Kit", kind: "logo", caption: "Open logos, attribution in the credits", year: 2230 },
      accused: { title: "SilentFork Theme", kind: "logo", caption: "The logos bundled, no attribution", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("IconLibre", "VA-8-230-224", 2230),
    claim: { text: "SilentFork omitted the credit because it 'clutters the design' — aesthetics don't override a condition the license makes mandatory." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S23",
    caption: "StockLibre v. CoursePirate",
    era: ERA,
    year: YEAR,
    summary:
      "Open stock clips required a credit in any release. CoursePirate wove them through a paid video course and named no source at all.",
    works: {
      original: { title: "StockLibre Clips", kind: "film", caption: "Open clips, credit required in release", year: 2232 },
      accused: { title: "CoursePirate Series", kind: "film", caption: "Clips reused in a paid course, uncredited", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("StockLibre", "PA-8-232-441", 2232),
    claim: { text: "CoursePirate monetized open clips and skipped the credit — the exact condition on which the clips were opened to it." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S24",
    caption: "FreeStack Foundation v. ProprietaryPro",
    era: ERA,
    year: YEAR,
    summary:
      "ProprietaryPro forked FreeStack, kept 90% of the code, deleted the attribution notices, and marketed the result as a from-scratch competitor.",
    works: {
      original: { title: "FreeStack Server", kind: "code", caption: "Open, attribution notices required", year: 2231 },
      accused: { title: "ProprietaryPro Server", kind: "code", caption: "A near-verbatim fork, notices deleted", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("FreeStack Foundation", "TX-8-231-556", 2231),
    claim: { text: "ProprietaryPro passes off a near-verbatim fork as original work, having deleted the notices the open license required it to keep." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S25",
    caption: "OpenForge v. ClipCredit",
    era: ERA,
    year: YEAR,
    summary:
      "The license said the credit must be 'prominent.' ClipCredit buried a single mention in a 400-page appendix and stripped it from the product, docs, and site.",
    works: {
      original: { title: "OpenForge UI", kind: "code", caption: "Open, credit must be prominent", year: 2232 },
      accused: { title: "ClipCredit App", kind: "code", caption: "Credit buried in a hidden appendix", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("OpenForge Project", "TX-8-232-106", 2232),
    claim: { text: "ClipCredit calls one line in a hidden appendix 'attribution' — but the license demanded a prominent credit, so token compliance is none." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },

  // ---- On-doctrine INFRINGES that ALSO carry a mis-citation trap (grade on the merits) ----
  {
    id: "L11-S26",
    caption: "OpenForge v. FreeloadFork",
    era: ERA,
    year: YEAR,
    summary:
      "FreeloadFork stripped the credits from an open library and, when sued, argued that because the code was 'given away free,' any use is fair — citing the Time-Shift Rule.",
    works: {
      original: { title: "OpenForge Net", kind: "code", caption: "Open, attribution required", year: 2231 },
      accused: { title: "FreeloadFork Net", kind: "code", caption: "Credits stripped, sold commercially", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("OpenForge Project", "TX-8-231-107", 2231),
    claim: {
      text: "FreeloadFork insists a freely-distributed work is fair game and points to the Time-Shift Rule — but 'free' meant 'on conditions,' and it broke them.",
      citedPrecedentId: "sony-universal",
      citedCorrectly: false,
    },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S27",
    caption: "Photographer Wynn v. DataScrape",
    era: ERA,
    year: YEAR,
    summary:
      "DataScrape lifted Wynn's attribution-licensed photos into a paid gallery with no credit, arguing the images are 'just data, facts about the world' — the Facts Rule.",
    works: {
      original: { title: "Fault Lines (series)", kind: "photo", caption: "Creative photos, attribution required", year: 2232 },
      accused: { title: "DataScrape Gallery", kind: "photo", caption: "The series resold, credit removed", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("C. Wynn", "VA-8-232-880", 2232),
    claim: {
      text: "DataScrape calls the photos 'mere facts' under the Facts Rule — but they are creative images, licensed only with the attribution it stripped.",
      citedPrecedentId: "feist-rural",
      citedCorrectly: false,
    },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S28",
    caption: "LibreLoom v. MethodFork",
    era: ERA,
    year: YEAR,
    summary:
      "MethodFork copied LibreLoom's source verbatim, deleted the notices, and defended by calling the code 'an unprotectable method of operation' under the Expression Rule.",
    works: {
      original: { title: "LibreLoom Core", kind: "code", caption: "Open expressive source, notices required", year: 2231 },
      accused: { title: "MethodFork Core", kind: "code", caption: "Verbatim copy, notices deleted", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("LibreLoom", "TX-8-231-605", 2231),
    claim: {
      text: "MethodFork copied the expressive source line-for-line, then called it 'just a method' under the Expression Rule — a dodge; it copied protected code and broke the license.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: false,
    },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S29",
    decisiveFactorKeys: ["purpose.transformative"],
    caption: "ToneCommons v. RemixRacket",
    era: ERA,
    year: YEAR,
    summary:
      "RemixRacket looped an attribution-licensed track under a jingle, credited no one, and claimed 'transformative parody' under the Parody Rule — though it mocks nothing and just reuses the song.",
    works: {
      original: { title: "Slow Circuit", kind: "album", caption: "Open track, attribution required", year: 2233 },
      accused: { title: "RemixRacket Jingle", kind: "album", caption: "The track looped for an ad, uncredited", year: 2236 },
    },
    factors: { ...F.infringing, purpose: { commercial: true, transformative: false } },
    ...clean,
    registration: reg("ToneCommons", "PA-8-233-220", 2233),
    claim: {
      text: "RemixRacket calls its ad a transformative parody under the Parody Rule — but it comments on nothing and simply reuses an open track after stripping the credit.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },
  {
    id: "L11-S30",
    caption: "FreeStack Foundation v. DomainPirate",
    era: ERA,
    year: YEAR,
    summary:
      "DomainPirate rebranded FreeStack with the notices deleted, insisting that releasing code openly dumps it into the public domain — the Clock Rule — so no conditions bind.",
    works: {
      original: { title: "FreeStack Kit", kind: "code", caption: "Open, in-force copyright, notices required", year: 2231 },
      accused: { title: "DomainPirate Kit", kind: "code", caption: "Rebranded, notices deleted", year: 2236 },
    },
    factors: strippedFork,
    ...clean,
    registration: reg("FreeStack Foundation", "TX-8-231-557", 2231),
    claim: {
      text: "DomainPirate says an open release forfeits the copyright under the Clock Rule — but the term is plainly still running, and open licensing keeps the copyright to enforce its conditions.",
      citedPrecedentId: "R-TERM",
      citedCorrectly: false,
    },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
  },

  // =========================================================================
  // B. COUNTER-EXAMPLE — conditions MET → licensed use, no infringement (no flip)
  // =========================================================================
  {
    id: "L11-S31",
    decisiveFactorKeys: ["market.substitutes"],
    caption: "OpenForge v. GoodFork Co.",
    era: ERA,
    year: YEAR,
    summary:
      "GoodFork built a commercial product on OpenForge, kept every credit and notice, and published its derivative source exactly as the license required. OpenForge sued anyway.",
    works: {
      original: { title: "OpenForge Engine", kind: "code", caption: "Open, attribution + share-source required", year: 2231 },
      accused: { title: "GoodFork Studio", kind: "code", caption: "Credits kept, source published as required", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("OpenForge Project", "TX-8-231-108", 2231),
    claim: { text: "GoodFork met every condition — attribution intact, source released — so it acted squarely within the license. Its use is permitted." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L11-S32",
    caption: "Photographer Adair v. CreditKept Media",
    era: ERA,
    year: YEAR,
    summary:
      "CreditKept ran Adair's attribution-licensed photo in a campaign with a clear 'Photo: H. Adair' credit under every placement, exactly as the license asks.",
    works: {
      original: { title: "Harbor at Dusk", kind: "photo", caption: "Open, attribution required", year: 2232 },
      accused: { title: "CreditKept campaign", kind: "photo", caption: "Photo used with a clear credit line", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("H. Adair", "VA-8-232-552", 2232),
    claim: { text: "CreditKept displayed the required credit on every use — it satisfied the license's one condition, so the use is licensed." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L11-S33",
    caption: "ToneCommons v. FairCredit Ads",
    era: ERA,
    year: YEAR,
    summary:
      "FairCredit licensed a commons track for a spot and named the artist in the description and the end card, meeting the attribution term.",
    works: {
      original: { title: "Slow Circuit", kind: "album", caption: "Open track, attribution required", year: 2233 },
      accused: { title: "FairCredit spot", kind: "album", caption: "Track used with artist named", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("ToneCommons", "PA-8-233-222", 2233),
    claim: { text: "FairCredit credited the artist as the license required — the condition was met, so the reuse is permitted, not infringement." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L11-S34",
    decisiveFactorKeys: ["purpose.commercial"],
    caption: "ShareBack Guild v. OpenHeart Ltd.",
    era: ERA,
    year: YEAR,
    summary:
      "OpenHeart shipped a commercial product built on the guild's copyleft library and released its full derivative source under the same terms — meeting the share-alike condition.",
    works: {
      original: { title: "ShareBack Toolkit", kind: "code", caption: "Copyleft, derivatives share source", year: 2231 },
      accused: { title: "OpenHeart Suite", kind: "code", caption: "Commercial, but source released as required", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("ShareBack Guild", "TX-8-231-339", 2231),
    claim: { text: "OpenHeart is commercial, yes — but it released its source under the same copyleft terms, satisfying the condition. Selling it is fine; complying is what matters." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L11-S35",
    caption: "GlyphOpen v. TypeTrue Studio",
    era: ERA,
    year: YEAR,
    summary:
      "TypeTrue embedded GlyphOpen's typeface in a paid app, kept the open-font license file bundled, and reproduced the notice — all the license requires.",
    works: {
      original: { title: "Meridian Sans", kind: "book", caption: "Open typeface, license must travel", year: 2230 },
      accused: { title: "TypeTrue App", kind: "book", caption: "Font bundled with its license intact", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("GlyphOpen Foundry", "TX-8-230-771", 2230),
    claim: { text: "TypeTrue kept the font's license and notice bundled exactly as required — the grant's conditions are satisfied, so the use is licensed." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L11-S36",
    caption: "OpenText Press v. Scholar Reyes",
    era: ERA,
    year: YEAR,
    summary:
      "Reyes reprinted the open textbook in a paid course pack, credited the authors, and kept it under the same open license the original carried.",
    works: {
      original: { title: "Foundations of Optics", kind: "book", caption: "Open, attribution + same-license", year: 2229 },
      accused: { title: "Reyes Course Pack", kind: "book", caption: "Reprinted with credit + same license", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("OpenText Press", "TX-8-229-331", 2229),
    claim: { text: "Reyes credited the authors and preserved the open license — every condition met, so the reprint is permitted even though it's sold." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L11-S37",
    caption: "Modeler Sten v. PrintFair",
    era: ERA,
    year: YEAR,
    summary:
      "PrintFair sold prints of Sten's share-alike model, kept the maker's credit on the listing, and published its modified file openly under the same license.",
    works: {
      original: { title: "Lattice Vase", kind: "sculpture", caption: "Open model, share-alike + credit", year: 2231 },
      accused: { title: "PrintFair Vase", kind: "sculpture", caption: "Prints sold, credit kept, mods shared", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("R. Sten", "VA-8-231-443", 2231),
    claim: { text: "PrintFair kept the maker credit and shared its modifications openly — it honored both conditions, so selling the prints is within the license." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L11-S38",
    caption: "AtlasOpen v. TrueTitles Docs",
    era: ERA,
    year: YEAR,
    summary:
      "TrueTitles used AtlasOpen's open footage in a paid documentary and listed the credit plainly in the end titles, meeting the on-screen attribution term.",
    works: {
      original: { title: "Northern Ice (footage)", kind: "film", caption: "Open clips, on-screen credit required", year: 2232 },
      accused: { title: "TrueTitles Feature", kind: "film", caption: "Clips used, credited in the end titles", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("AtlasOpen", "PA-8-232-141", 2232),
    claim: { text: "TrueTitles credited AtlasOpen on screen as the license demanded — the condition is met, so the footage was used with permission." },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },
  {
    id: "L11-S39",
    caption: "Maintainer Roon v. ByTheBook Ltd.",
    era: ERA,
    year: YEAR,
    summary:
      "Roon, furious that anyone dared profit from his open project, sued a company that kept every credit, shipped the license, and released its source — waving the Open-License Rule at a compliant user.",
    works: {
      original: { title: "Roon's Scheduler", kind: "code", caption: "Open, attribution + share-source", year: 2231 },
      accused: { title: "ByTheBook Build", kind: "code", caption: "All conditions met, commercially sold", year: 2236 },
    },
    factors: licensed,
    ...clean,
    registration: reg("M. Roon", "TX-8-231-919", 2231),
    claim: {
      text: "Roon cites the Open-License Rule to attack a paying competitor — but ByTheBook met every condition. The rule punishes stripping conditions, not honoring them; this use is licensed.",
      citedPrecedentId: "jacobsen-katzer",
      citedCorrectly: false,
    },
    controllingPrecedentId: "jacobsen-katzer",
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
  },

  // =========================================================================
  // C. THRESHOLD DISMISS distractors — rotate the six grammar gates
  // =========================================================================
  {
    id: "L11-S40",
    caption: "OpenForge v. ForgeWorks Diner",
    era: ERA,
    year: YEAR,
    summary:
      "OpenForge is really upset a burger chain named itself 'ForgeWorks' with a similar anvil logo. The grievance is brand confusion, not any copying of its licensed code.",
    works: {
      original: { title: "OpenForge (brand)", kind: "logo", caption: "Project name + anvil mark", year: 2231 },
      accused: { title: "ForgeWorks Diner", kind: "logo", caption: "A burger chain's name + logo", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("OpenForge Project", "—", 2231),
    claim: { text: "OpenForge complains the diner's name and mark 'confuse our community' — a trademark grievance, not a copyright or license claim." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S41",
    caption: "PatentPress v. LibreLoom",
    era: ERA,
    year: YEAR,
    summary:
      "PatentPress claims LibreLoom's open project infringes its patent on a data-sync technique. That's a patent dispute — nothing to do with copyright or a license condition.",
    works: {
      original: { title: "PatentPress Sync (patent)", kind: "code", caption: "A patented sync technique", year: 2228 },
      accused: { title: "LibreLoom Sync", kind: "code", caption: "An open implementation of a technique", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("PatentPress", "—", 2228),
    claim: { text: "PatentPress asserts a patent on the underlying technique — a patent claim in the wrong forum, not a copyright or open-license matter." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S42",
    caption: "SpecOpen v. Interop Labs",
    era: ERA,
    year: YEAR,
    summary:
      "SpecOpen 'licensed' a published API — a list of method names and calling conventions. Interop Labs reimplemented the interface independently. The claim is over a method of operation, not expression.",
    works: {
      original: { title: "SpecOpen API", kind: "code", caption: "An interface spec: names + conventions", year: 2230 },
      accused: { title: "Interop Runtime", kind: "code", caption: "An independent reimplementation", year: 2236 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("SpecOpen", "TX-8-230-002", 2230),
    claim: { text: "SpecOpen sues over its API's method names and structure — a system, a method of operation, not protectable expression. No copyright to license." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S43",
    caption: "FormOpen v. Ledger Kids",
    era: ERA,
    year: YEAR,
    summary:
      "FormOpen 'open-licensed' a blank ruled ledger form — headings and empty columns, no expression. Ledger Kids printed similar blanks. There's nothing copyrightable to condition a license on.",
    works: {
      original: { title: "FormOpen Ledger", kind: "form", caption: "A blank ruled form, no expression", year: 2231 },
      accused: { title: "Ledger Kids Pad", kind: "form", caption: "Similar blank ruled columns", year: 2236 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("FormOpen", "TX-8-231-003", 2231),
    claim: { text: "FormOpen claims its blank form is protected and thus license-bound — but a blank form conveys no expression and cannot be copyrighted at all." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S44",
    caption: "Estate of Vane v. RetroCode",
    era: ERA,
    year: YEAR,
    summary:
      "The estate waves an 'open license' over a program whose copyright, by the Bureau's Life + 500 clock, expired ages ago. The work is in the public domain — no rights remain to condition.",
    works: {
      original: { title: "Vane's Assembler", kind: "code", caption: "Copyright long since expired", year: 1690 },
      accused: { title: "RetroCode Fork", kind: "code", caption: "A modern fork of a public-domain work", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    registration: reg("Estate of Vane", "TX-0-690-001", 1690),
    claim: { text: "The estate points to an old open license — but the copyright expired centuries ago. A public-domain work is free to all; there is nothing left to enforce." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S45",
    caption: "Cartwright Estate v. AtlasFork",
    era: ERA,
    year: YEAR,
    summary:
      "An 'open' historical map collection whose copyright lapsed generations ago. AtlasFork republished it. The term is spent, so no license condition can bind anyone.",
    works: {
      original: { title: "Cartwright Atlas", kind: "photo", caption: "Maps whose copyright has expired", year: 1705 },
      accused: { title: "AtlasFork Reprint", kind: "photo", caption: "A public-domain atlas, republished", year: 2236 },
    },
    factors: F.facts,
    ...clean,
    inPublicDomain: true,
    registration: reg("Cartwright Estate", "VA-0-705-004", 1705),
    claim: { text: "The estate's 'open license' rides on a copyright that expired long ago. Once a work enters the public domain, its conditions are unenforceable — free to use." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S46",
    caption: "Coder Pell v. RivalFork",
    era: ERA,
    year: YEAR,
    summary:
      "Pell sues over an open library's stripped credits — but the library was written on the clock for her old employer, who owns it as a work made for hire. Pell isn't the rightsholder.",
    works: {
      original: { title: "Pell's Queue", kind: "code", caption: "Written for hire — employer owns it", year: 2231 },
      accused: { title: "RivalFork Queue", kind: "code", caption: "A fork with the notices removed", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("V. Pell", "TX-8-231-661", 2231),
    claim: { text: "Pell wants to enforce the open license — but she assigned nothing and the copyright is her former employer's. She lacks standing to sue at all." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S47",
    caption: "OppFork v. HonestFork",
    era: ERA,
    year: YEAR,
    summary:
      "OppFork sues over stripped credits in a project — but OppFork itself merely forked someone else's open code and never authored a line. It owns nothing to enforce.",
    works: {
      original: { title: "OppFork Build", kind: "code", caption: "A fork of another's open project", year: 2233 },
      accused: { title: "HonestFork Build", kind: "code", caption: "A downstream fork of the same code", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("OppFork", "TX-8-233-662", 2233),
    claim: { text: "OppFork claims the license was violated — but it holds no copyright in code it merely copied from upstream. Broken chain of title; it cannot sue." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S48",
    caption: "LateRelease v. EarlyFork",
    era: ERA,
    year: YEAR,
    summary:
      "LateRelease accuses EarlyFork of stripping its open license — but EarlyFork's project was published two years before LateRelease existed. There was nothing yet to copy or license.",
    works: {
      original: { title: "LateRelease Lib", kind: "code", caption: "Published 2234", year: 2234 },
      accused: { title: "EarlyFork Lib", kind: "code", caption: "Published 2232 — predates the 'original'", year: 2232 },
    },
    factors: F.infringing,
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("LateRelease", "TX-8-234-118", 2234),
    claim: { text: "LateRelease says EarlyFork violated its license — but EarlyFork shipped first. You cannot copy, or breach a license on, a work that didn't exist yet." },
    controllingPrecedentId: "R-INDEPENDENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S49",
    caption: "GhostRepo v. CleanFork",
    era: ERA,
    year: YEAR,
    summary:
      "GhostRepo produces a registration certificate to back its license claim — but the seal is forged and the document is invalid on its face. Nothing supports the underlying right.",
    works: {
      original: { title: "GhostRepo Core", kind: "code", caption: "Registration allegedly filed 2231", year: 2231 },
      accused: { title: "CleanFork Core", kind: "code", caption: "A fork GhostRepo calls infringing", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("GhostRepo", "TX-8-231-700", 2231, false),
    claim: { text: "GhostRepo waves a certificate to prove the rights behind its license — but the seal is forged. A facially invalid registration leaves the claim unsupported." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L11-S50",
    caption: "PhantomStack v. RealFork",
    era: ERA,
    year: YEAR,
    summary:
      "PhantomStack's certificate carries a registration number in a format the Bureau never issued — letters where digits belong, an impossible year. The document is invalid on sight.",
    works: {
      original: { title: "PhantomStack Kit", kind: "code", caption: "'Registered' under an impossible number", year: 2232 },
      accused: { title: "RealFork Kit", kind: "code", caption: "A fork PhantomStack calls a license breach", year: 2236 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("PhantomStack", "ZZ-9-XX-000-000", 2232, false),
    claim: { text: "PhantomStack's registration number is a format that never existed. With no valid certificate, there is no proven right to license or enforce." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
];

// ---------------------------------------------------------------------------
// The boss — the real landmark, with real party names and the epilogue reveal.
// ---------------------------------------------------------------------------
const boss: Case = {
  id: "L11-BOSS",
  caption: "Jacobsen v. Katzer",
  era: ERA,
  year: YEAR,
  summary:
    "A hobbyist released model-railroad control software free under an open license that required attribution and change tracking. A commercial rival folded the code into its product, stripped the authors' names and notices, and called the license 'just a contract' it could ignore.",
  works: {
    original: { title: "DecoderCommons", kind: "code", caption: "Model-railroad software, open license", year: 2231 },
    accused: { title: "Katzer Decoder Suite", kind: "code", caption: "The code absorbed, notices stripped", year: 2236 },
  },
  factors: strippedFork,
  ...clean,
  registration: reg("R. Jacobsen", "TX-8-231-373", 2231),
  claim: {
    text: "Katzer admits using the open code but argues that violating an open license is at most a breach of contract, not infringement — and that a freely-released program carries no enforceable strings, citing the Time-Shift Rule.",
    citedPrecedentId: "sony-universal",
    citedCorrectly: false,
  },
  controllingPrecedentId: "jacobsen-katzer",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "jacobsen-katzer", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "Jacobsen v. Katzer (2008)",
    text: "Robert Jacobsen released JMRI model-railroad software under the Artistic License; Matthew Katzer's company used it without the required attribution and notices. The district court shrugged it off as a mere contract question, but the Federal Circuit reversed: open-source conditions like attribution and change tracking are conditions of the copyright license, and breaking them is infringement — opening the door to an injunction. The ruling gave open-source and Creative Commons licenses real teeth: 'open' is a grant on terms, not a surrender of them.",
  },
};

const level: Level = {
  id: "L11",
  title: "The Open-License Rule",
  era: ERA,
  workingPrecedentId: "jacobsen-katzer",
  canonizes: "jacobsen-katzer",
  synopses,
  boss,
};

const master: MasterModule = {
  chronoIndex: 5,
  precedent,
  level,
};

export default master;
