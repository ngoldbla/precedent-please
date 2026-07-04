/**
 * Master — The Attribution Rule (boss: Drauglis v. Kappa Map Group, 2015).
 *
 * Doctrine taught: a Creative Commons license is standing permission. Follow its
 * terms — give the required credit, honor any share-alike condition — and the reuse
 * is licensed, even for profit. FAIR USE. Strip the attribution or break share-alike
 * and you fall outside the license: plain infringement. INFRINGES.
 *
 * Skeleton grammar (docs/CASE_FACTORY.md §5): every on-doctrine drill reads INFRINGES
 * under the permanent rulebook alone (before the Attribution Rule exists, following a
 * CC license is not yet a recognized defense) and flips to FAIR_USE once
 * `drauglis-kappa` is active. Counter-examples strip the credit and stay INFRINGES.
 * Threshold distractors rotate the six DISMISS gates; mis-citation traps wave a rule
 * that does not control. Correct-by-construction; `intendedRuling` is the machine key.
 *
 * Self-contained: references only baseline grammar, the six built-in bosses, and its
 * own working rule by string id — never a sibling master — so it is valid at any
 * append position (chronoIndex 10).
 */

import type { Factors } from "../../engine/types";
import type { MasterModule } from "../authoring";
import { clean, F, reg } from "../authoring";

// ---------------------------------------------------------------------------
// Factor-chip presets for this doctrine. Reuse is graded from baselineRuling +
// flips, not these chips — they are flavor that must merely stay coherent.
// ---------------------------------------------------------------------------

/** A straight CC reuse that follows the license: commercial, unaltered, credited,
 *  and no market harm — the author gave it away for exactly this. */
const licensed: Factors = {
  purpose: { commercial: true, transformative: false },
  nature: { creative: true, unpublished: false },
  amount: { substantial: true, heart: false },
  market: { substitutes: false },
};

/** Same, but a non-commercial reuse (an NC condition honored). */
const licensedFree: Factors = { ...licensed, purpose: { commercial: false, transformative: false } };

/** A licensed adaptation: transformative, credited, share-alike honored. */
const licensedRemix: Factors = {
  purpose: { commercial: true, transformative: true },
  nature: { creative: true, unpublished: false },
  amount: { substantial: true, heart: false },
  market: { substitutes: false },
};

/** A remix that IS transformative but breaks the license (closes the source /
 *  drops share-alike) — outside the grant, so it still infringes. */
const breach: Factors = {
  purpose: { commercial: true, transformative: true },
  nature: { creative: true, unpublished: false },
  amount: { substantial: true, heart: true },
  market: { substitutes: true },
};

const P = "drauglis-kappa";
/** Every on-doctrine drill: INFRINGES at baseline, licensed once the rule is live. */
const toFairUse = [{ precedentId: P, ruling: "FAIR_USE" as const }];

const master: MasterModule = {
  chronoIndex: 10,

  precedent: {
    id: "drauglis-kappa",
    title: "The Attribution Rule",
    era: "2010s",
    baseline: false,
    plainText:
      "A Creative Commons license is standing permission: follow its terms — give the required credit and honor any share-alike condition — and the reuse is licensed, even for profit. Strip the attribution or break share-alike and you fall outside the license and infringe. FAIR USE when the license is kept.",
    authenticText:
      "A Creative Commons license (e.g., CC BY or CC BY-SA) grants the public an irrevocable right to copy, distribute, and even commercially exploit the work, conditioned on stated obligations — attribution and, for adaptations, share-alike. A licensee who satisfies those conditions has a complete license defense to infringement; one who omits the required credit or breaches share-alike acts outside the grant and infringes like any unlicensed copier.",
    realCase: "Drauglis v. Kappa Map Group (2015)",
    year: 2015,
    realQuote:
      "Defendant complied with the attribution requirements of the license; its use of the photograph was therefore within the scope of the license.",
  },

  level: {
    id: "L16",
    title: "The Attribution Rule",
    era: "2010s",
    workingPrecedentId: "drauglis-kappa",
    canonizes: "drauglis-kappa",
    synopses: [
      // =====================================================================
      // ON-DOCTRINE — proper CC attribution → licensed use → FAIR USE.
      // (baseline INFRINGES, flips to FAIR_USE under the Attribution Rule)
      // =====================================================================
      {
        id: "L16-S1",
        caption: "Trailhead Bex v. Ridgeline Guides",
        era: "2010s",
        year: 2238,
        summary:
          "A hiker released her fog-bound trail photo under CC BY-SA. A commercial guidebook printed it full-page and credited her by name, with the license link, on the same spread.",
        works: {
          original: { title: "Fog on Route 9", kind: "photo", caption: "Trail photo, CC BY-SA", year: 2236 },
          accused: { title: "Ridgeline Guide", kind: "photo", caption: "Photo run with a printed credit line", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Trailhead Bex", "VA-2-236-771", 2236),
        claim: { text: "Bex says any commercial book using her photo owes a fee. The guidebook credited her exactly as the CC BY-SA license requires." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S2",
        caption: "Trailhead Bex v. Summit Monthly",
        era: "2010s",
        year: 2238,
        summary:
          "The same fog photo ran across a paid magazine's cover story. The caption named the photographer and linked the CC BY-SA license.",
        works: {
          original: { title: "Fog on Route 9", kind: "photo", caption: "Trail photo, CC BY-SA", year: 2236 },
          accused: { title: "Summit cover feature", kind: "photo", caption: "Credited caption + license link", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Trailhead Bex", "VA-2-236-771", 2236),
        claim: { text: "Bex demands a licensing fee for the paid print run. The magazine gave the attribution the license asks for, and nothing about the photo was altered." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S3",
        caption: "Glyphsmith Orin v. Ledgerly App",
        era: "2010s",
        year: 2238,
        summary:
          "A typographer released a display font under CC BY. A paid budgeting app bundled it and listed the designer in its in-app credits.",
        works: {
          original: { title: "Orin Grotesk", kind: "code", caption: "Font file, CC BY", year: 2237 },
          accused: { title: "Ledgerly", kind: "code", caption: "Paid app, designer credited in About", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Glyphsmith Orin", "TX-8-237-140", 2237),
        claim: { text: "Orin wants royalties from a for-profit app. CC BY lets anyone ship the font commercially so long as the designer is credited — and Ledgerly credits him." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S4",
        caption: "Iconsmith Rue v. Dashly Analytics",
        era: "2010s",
        year: 2238,
        summary:
          "A designer's CC BY icon set fills a paid analytics dashboard. The vendor lists her and the license on its attributions page.",
        works: {
          original: { title: "Rue Icon Pack", kind: "logo", caption: "Icon set, CC BY", year: 2237 },
          accused: { title: "Dashly", kind: "logo", caption: "SaaS UI, credit on the licenses page", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Iconsmith Rue", "VA-1-237-908", 2237),
        claim: { text: "Rue says a subscription product can't use free icons. CC BY permits commercial use with attribution, and Dashly's licenses page names her." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S5",
        caption: "Loopwright Hale v. Monetized Reel",
        era: "2010s",
        year: 2238,
        summary:
          "A musician's CC BY track underscores an ad-supported video channel. Every video's description credits the artist and links the license.",
        works: {
          original: { title: "Copper Tide", kind: "album", caption: "Instrumental, CC BY", year: 2237 },
          accused: { title: "Monetized Reel", kind: "album", caption: "Ad-supported videos, artist credited", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Loopwright Hale", "SR-3-237-455", 2237),
        claim: { text: "Hale wants a cut of the ad revenue. CC BY covers commercial use, and the channel credits him in every description as the license requires." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S6",
        caption: "OpenAtlas Wiki v. Corham Press",
        era: "2010s",
        year: 2238,
        summary:
          "A textbook publisher reproduced three CC BY-SA encyclopedia entries, credited the authors, and printed the same share-alike notice on the page.",
        works: {
          original: { title: "OpenAtlas entries", kind: "book", caption: "Wiki text, CC BY-SA", year: 2236 },
          accused: { title: "Corham Reader", kind: "book", caption: "Paid textbook, credited + relicensed", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("OpenAtlas Foundation", "TX-6-236-311", 2236),
        claim: { text: "OpenAtlas says a for-profit textbook can't lift its articles. The publisher credited the authors and carried the CC BY-SA notice forward — both conditions met." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S7",
        caption: "Streetshot Devi v. Wardell Maps",
        era: "2010s",
        year: 2238,
        summary:
          "A commercial city atlas used a CC BY-SA street photo on its cover and printed the photographer's credit and license on the back cover.",
        works: {
          original: { title: "Ninth & Vane", kind: "photo", caption: "Street photo, CC BY-SA", year: 2237 },
          accused: { title: "Wardell City Atlas", kind: "photo", caption: "Cover photo, back-cover credit", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Streetshot Devi", "VA-2-237-620", 2237),
        claim: { text: "Devi says the whole atlas should be given away under share-alike and the credit is buried. The photo was used unaltered and the back-cover credit satisfies the license." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S8",
        caption: "Modeler Fenn v. Trinket Foundry",
        era: "2010s",
        year: 2238,
        summary:
          "A hobbyist's CC BY 3D model was printed and sold as a desk toy. Each unit ships with a tag crediting the modeler and the license.",
        works: {
          original: { title: "Orbit Lamp (STL)", kind: "sculpture", caption: "Printable model, CC BY", year: 2237 },
          accused: { title: "Foundry Desk Toy", kind: "sculpture", caption: "Printed for sale, credited on the tag", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Modeler Fenn", "VA-1-237-777", 2237),
        claim: { text: "Fenn objects to anyone selling prints of his model. CC BY permits exactly that with credit, and every unit carries his name on the tag." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S9",
        caption: "Archivist Poll v. Longform Docs",
        era: "2010s",
        year: 2238,
        summary:
          "A documentary licensed a CC BY archival clip and listed the archive and license in its end credits.",
        works: {
          original: { title: "Harbor Footage, 2201", kind: "film", caption: "Archival clip, CC BY", year: 2236 },
          accused: { title: "The Long Tide", kind: "film", caption: "Doc feature, credit in end roll", year: 2238 },
        },
        factors: licensedRemix,
        ...clean,
        registration: reg("Poll Archive", "PA-4-236-190", 2236),
        claim: { text: "The archive says a paid documentary can't use its footage for free. CC BY allows the commercial use given credit, which the end roll provides." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S10",
        caption: "Muralist Cade v. Civic Poster Co.",
        era: "2010s",
        year: 2238,
        summary:
          "A poster shop built a print around a CC BY-SA illustration, credited the artist, and released the finished poster under the same BY-SA license.",
        works: {
          original: { title: "Harvest Bloom", kind: "logo", caption: "Illustration, CC BY-SA", year: 2237 },
          accused: { title: "Civic Poster", kind: "logo", caption: "Credited + itself released BY-SA", year: 2238 },
        },
        factors: licensedRemix,
        ...clean,
        registration: reg("Muralist Cade", "VA-1-237-334", 2237),
        claim: { text: "Cade wants the poster pulled. The shop credited her and passed the share-alike condition on to the poster — both terms of BY-SA honored." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S11",
        caption: "Jinglewright Ames v. Morning Cast",
        era: "2010s",
        year: 2238,
        summary:
          "A sponsored podcast opens with a CC BY jingle. The host reads the composer's credit aloud and links the license in the show notes.",
        works: {
          original: { title: "Sunrise Sting", kind: "album", caption: "Jingle, CC BY", year: 2237 },
          accused: { title: "Morning Cast intro", kind: "album", caption: "Sponsored show, spoken credit", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Jinglewright Ames", "SR-3-237-880", 2237),
        claim: { text: "Ames says a sponsored show can't use his jingle gratis. CC BY covers commercial use with credit, and the host names him on air and in the notes." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S12",
        caption: "Wildframe Sol v. Marsh Trust",
        era: "2010s",
        year: 2238,
        summary:
          "A conservation nonprofit reused a CC BY-NC wetland photo in a free public exhibit — no sales, no ads — and credited the photographer.",
        works: {
          original: { title: "Reedbank Dawn", kind: "photo", caption: "Wetland photo, CC BY-NC", year: 2237 },
          accused: { title: "Marsh exhibit panel", kind: "photo", caption: "Free exhibit, photographer credited", year: 2238 },
        },
        factors: licensedFree,
        ...clean,
        registration: reg("Wildframe Sol", "VA-2-237-501", 2237),
        claim: { text: "Sol claims any reuse needs a paid license. The photo is CC BY-NC; the trust's use is non-commercial and credited, so both the NC and attribution terms hold." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S13",
        caption: "Markwright Isa v. Brightstart Labs",
        era: "2010s",
        year: 2238,
        summary:
          "A startup adopted a CC BY icon as a feature glyph across its paid product and named the designer in its credits screen.",
        works: {
          original: { title: "Spark Glyph", kind: "logo", caption: "Single icon, CC BY", year: 2237 },
          accused: { title: "Brightstart UI", kind: "logo", caption: "Paid product, designer credited", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Markwright Isa", "VA-1-237-266", 2237),
        claim: { text: "Isa says a venture-backed product owes her a fee. CC BY permits the commercial use with attribution, which the credits screen supplies." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S14",
        caption: "OpenLearn Collective v. Tutor Fenwick",
        era: "2010s",
        year: 2238,
        summary:
          "A paid tutor compiled several CC BY-SA open-education chapters into a course reader, credited each author, and released the reader under the same license.",
        works: {
          original: { title: "OpenLearn modules", kind: "book", caption: "OER chapters, CC BY-SA", year: 2236 },
          accused: { title: "Fenwick Course Reader", kind: "book", caption: "Compiled, credited, shared alike", year: 2238 },
        },
        factors: licensedRemix,
        ...clean,
        registration: reg("OpenLearn Collective", "TX-6-236-742", 2236),
        claim: { text: "The collective says a paid tutor can't repackage its chapters. He credited every author and kept the reader under BY-SA, meeting both conditions." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S15",
        caption: "Foley Wren v. Pixelforge Games",
        era: "2010s",
        year: 2238,
        summary:
          "A studio shipped a paid game using a CC BY sound-effects library, crediting the sound designer in the manual and the credits reel.",
        works: {
          original: { title: "Wren SFX Kit", kind: "album", caption: "Sound library, CC BY", year: 2237 },
          accused: { title: "Pixelforge title", kind: "album", caption: "Commercial game, credited in-manual", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Foley Wren", "SR-3-237-119", 2237),
        claim: { text: "Wren wants a royalty from a game that sells copies. CC BY allows commercial reuse with credit, and the studio credits her in the manual and reel." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S16",
        caption: "Stockframe Nell v. Vantage Adworks",
        era: "2010s",
        year: 2238,
        summary:
          "An ad agency ran a CC BY stock photo across a national campaign and printed the photographer's credit and license in the fine print of every placement.",
        works: {
          original: { title: "City in Rain", kind: "photo", caption: "Stock photo, CC BY", year: 2237 },
          accused: { title: "Vantage campaign", kind: "photo", caption: "National ads, credit in fine print", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Stockframe Nell", "VA-2-237-044", 2237),
        claim: { text: "Nell is furious a nationwide campaign used her photo 'for free.' It is CC BY: commercial use is allowed with credit, and every placement carries her name." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S17",
        caption: "Forkwright Dane v. Cobalt Tools Inc.",
        era: "2010s",
        year: 2238,
        summary:
          "A company forked a CC BY-SA developer utility, kept the license file and author notice, and shipped the fork as a paid product with source available.",
        works: {
          original: { title: "cobalt-cli", kind: "code", caption: "Utility, CC BY-SA", year: 2237 },
          accused: { title: "Cobalt Tools Pro", kind: "code", caption: "Paid fork, license + source kept", year: 2238 },
        },
        factors: licensedRemix,
        ...clean,
        registration: reg("Forkwright Dane", "TX-8-237-503", 2237),
        claim: { text: "Dane says selling a fork of his tool is theft. The company preserved his attribution and the share-alike license on the fork — the BY-SA bargain, kept." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S18",
        caption: "Lensfolk Bram v. Harbor Museum Shop",
        era: "2010s",
        year: 2238,
        summary:
          "A museum gift shop printed a CC BY harbor photo on postcards for sale, crediting the photographer on the reverse of each card.",
        works: {
          original: { title: "Low Tide, Pier 6", kind: "photo", caption: "Harbor photo, CC BY", year: 2237 },
          accused: { title: "Museum postcard", kind: "photo", caption: "Sold in the shop, credited on reverse", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Lensfolk Bram", "VA-2-237-388", 2237),
        claim: { text: "Bram says a gift shop can't sell his photo. CC BY permits commercial reproduction with credit, and each postcard names him on the back." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S19",
        caption: "Cartowright Oona v. Trailfax Guides",
        era: "2010s",
        year: 2238,
        summary:
          "A paid guide reprinted a CC BY-SA trail map, credited the cartographer, and released that map page under the same BY-SA license.",
        works: {
          original: { title: "Ridge Loop Map", kind: "form", caption: "Trail map, CC BY-SA", year: 2237 },
          accused: { title: "Trailfax page 12", kind: "form", caption: "Reprinted, credited, page shared alike", year: 2238 },
        },
        factors: licensedRemix,
        ...clean,
        registration: reg("Cartowright Oona", "VA-1-237-655", 2237),
        claim: { text: "Oona says a commercial guide can't reprint her map. It credited her and carried BY-SA onto the map page, satisfying both attribution and share-alike." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S20",
        caption: "Patternsmith Vey v. Loomhouse Apparel",
        era: "2010s",
        year: 2238,
        summary:
          "A clothing brand printed a CC BY textile pattern on a scarf line and credited the designer on the care label and product page.",
        works: {
          original: { title: "Tessellate No. 4", kind: "logo", caption: "Textile pattern, CC BY", year: 2237 },
          accused: { title: "Loomhouse scarves", kind: "logo", caption: "Retail line, designer on the label", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Patternsmith Vey", "VA-1-237-411", 2237),
        claim: { text: "Vey demands a royalty from a fashion label. CC BY allows commercial printing with attribution, and the care label and page both credit her." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S21",
        caption: "Reelmaker Cyr v. Vantage Vlog",
        era: "2010s",
        year: 2238,
        summary:
          "A monetized video channel cut a CC BY-SA drone clip into its footage, credited the creator on screen, and noted the license in the description.",
        works: {
          original: { title: "Canyon Pass, Aerial", kind: "film", caption: "Drone clip, CC BY-SA", year: 2237 },
          accused: { title: "Vantage Vlog ep. 40", kind: "film", caption: "Monetized, on-screen credit", year: 2238 },
        },
        factors: licensedRemix,
        ...clean,
        registration: reg("Reelmaker Cyr", "PA-4-237-262", 2237),
        claim: { text: "Cyr wants ad money from a channel using his clip. CC BY-SA permits the commercial use with credit and share-alike, both of which the video honors." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S22",
        caption: "Versewright Adair v. Lantern Anthology",
        era: "2010s",
        year: 2238,
        summary:
          "A for-sale poetry anthology included a CC BY poem in full, with the author's byline and a license note in the acknowledgments.",
        works: {
          original: { title: "Salt & Ember", kind: "book", caption: "Poem, CC BY", year: 2237 },
          accused: { title: "Lantern Anthology", kind: "book", caption: "Paid book, byline + license note", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Versewright Adair", "TX-6-237-909", 2237),
        claim: { text: "Adair says a paid anthology can't print her poem. CC BY allows commercial reprint with credit, and the byline and note supply it." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S23",
        caption: "Draftsmith Iven v. Kettleback Brewing",
        era: "2010s",
        year: 2238,
        summary:
          "A brewery wrapped a CC BY illustration around its cans and printed the artist's credit and license URL on each label.",
        works: {
          original: { title: "Fox in the Reeds", kind: "logo", caption: "Illustration, CC BY", year: 2237 },
          accused: { title: "Kettleback label", kind: "logo", caption: "Retail cans, credit on the label", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Draftsmith Iven", "VA-1-237-158", 2237),
        claim: { text: "Iven says a brewery profiting off his art owes a fee. CC BY covers commercial packaging with credit, and every can names him." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S24",
        caption: "Tilewright Sena v. Meridian Maps",
        era: "2010s",
        year: 2238,
        summary:
          "A commercial atlas was built on a CC BY-SA base-tile layer. The publisher credited the tile project and released the derived maps under the same license.",
        works: {
          original: { title: "OpenTile base layer", kind: "form", caption: "Map tiles, CC BY-SA", year: 2236 },
          accused: { title: "Meridian Atlas", kind: "form", caption: "Paid atlas, credited + shared alike", year: 2238 },
        },
        factors: licensedRemix,
        ...clean,
        registration: reg("Tilewright Sena", "VA-1-236-820", 2236),
        claim: { text: "The tile project says a paid atlas can't build on its data. The publisher credited it and passed BY-SA onto the derived maps — the share-alike bargain, upheld." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S25",
        caption: "Snapfolk Guild v. Harborlight Charity",
        era: "2010s",
        year: 2238,
        summary:
          "A charity sold a wall calendar of twelve CC BY photographs and credited each photographer beside their month.",
        works: {
          original: { title: "Twelve Views", kind: "photo", caption: "Photo set, CC BY", year: 2237 },
          accused: { title: "Harborlight Calendar", kind: "photo", caption: "Sold calendar, each month credited", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Snapfolk Guild", "VA-2-237-733", 2237),
        claim: { text: "The guild says selling calendars needs a paid license. The photos are CC BY; the calendar is commercial but credits every photographer, so the license holds." },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },

      // =====================================================================
      // COUNTER-EXAMPLES — attribution stripped / share-alike broken → outside
      // the license → INFRINGES (baseline INFRINGES, no flip).
      // =====================================================================
      {
        id: "L16-S26",
        decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
        caption: "Trailhead Bex v. Crestway Pirates",
        era: "2010s",
        year: 2238,
        summary:
          "A rival guidebook printed Bex's CC BY-SA fog photo full-page — but cropped off her watermark and gave no credit anywhere.",
        works: {
          original: { title: "Fog on Route 9", kind: "photo", caption: "Trail photo, CC BY-SA", year: 2236 },
          accused: { title: "Crestway Guide", kind: "photo", caption: "Watermark cropped, no credit", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Trailhead Bex", "VA-2-236-771", 2236),
        claim: { text: "Crestway insists 'Creative Commons means free for all.' It stripped the attribution the license requires — so it fell outside the grant and copied without permission." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S27",
        decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
        caption: "Skyframe Ilo v. Vantage Adworks",
        era: "2010s",
        year: 2238,
        summary:
          "A national ad campaign ran a CC BY-SA photograph with the credit line deleted and the agency's own copyright notice stamped in its place.",
        works: {
          original: { title: "Storm Over Mesa", kind: "photo", caption: "Landscape, CC BY-SA", year: 2237 },
          accused: { title: "Vantage campaign", kind: "photo", caption: "No credit; agency © slapped on", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Skyframe Ilo", "VA-2-237-016", 2237),
        claim: { text: "The agency ignored months of takedown bots, saying a free license needs no credit. Deleting the attribution voids the license — this is unlicensed commercial copying." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S28",
        decisiveFactorKeys: ["purpose.commercial", "purpose.transformative"],
        caption: "Forkwright Dane v. Sealedware Co.",
        era: "2010s",
        year: 2238,
        summary:
          "A vendor forked a CC BY-SA library, improved it, then shipped the fork as closed source with the license file and author notice removed.",
        works: {
          original: { title: "cobalt-cli", kind: "code", caption: "Utility, CC BY-SA", year: 2237 },
          accused: { title: "Sealedware Suite", kind: "code", caption: "Closed fork, license stripped", year: 2238 },
        },
        factors: breach,
        ...clean,
        registration: reg("Forkwright Dane", "TX-8-237-503", 2237),
        claim: { text: "Sealedware says its improvements make the code its own. Share-alike required the fork stay open and credited; closing it broke the license and infringes." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S29",
        decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
        caption: "Draftsmith Iven v. Knockoff Merch Barn",
        era: "2010s",
        year: 2238,
        summary:
          "A merch seller printed Iven's CC BY illustration on shirts at scale and deleted his signature and credit from the artwork.",
        works: {
          original: { title: "Fox in the Reeds", kind: "logo", caption: "Illustration, CC BY", year: 2237 },
          accused: { title: "Merch Barn shirts", kind: "logo", caption: "Signature erased, no credit", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Draftsmith Iven", "VA-1-237-158", 2237),
        claim: { text: "Merch Barn calls the art 'free clip-art.' CC BY's one condition is credit; erasing his name put the sale outside the license — unlicensed copying." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S30",
        decisiveFactorKeys: ["purpose.commercial"],
        caption: "OpenAtlas Wiki v. Lockbox Publishing",
        era: "2010s",
        year: 2238,
        summary:
          "A publisher reprinted CC BY-SA encyclopedia text, dropped the share-alike notice, and stamped 'All Rights Reserved' across the volume.",
        works: {
          original: { title: "OpenAtlas entries", kind: "book", caption: "Wiki text, CC BY-SA", year: 2236 },
          accused: { title: "Lockbox Reference", kind: "book", caption: "Share-alike dropped; ARR claimed", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("OpenAtlas Foundation", "TX-6-236-311", 2236),
        claim: { text: "Lockbox claims it can privatize the text. BY-SA forbids that: dropping share-alike and claiming all rights breaks the license and infringes." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S31",
        decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
        caption: "Loopwright Hale v. Jingle Grifters",
        era: "2010s",
        year: 2238,
        summary:
          "An ad house used Hale's CC BY track, removed his credit from the description, and registered its own copyright over the spot's audio.",
        works: {
          original: { title: "Copper Tide", kind: "album", caption: "Instrumental, CC BY", year: 2237 },
          accused: { title: "Grifters ad bed", kind: "album", caption: "Credit removed; false © filed", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Loopwright Hale", "SR-3-237-455", 2237),
        claim: { text: "The ad house says the track was free to take. CC BY required credit; removing it and claiming the audio as their own is unlicensed use, not a defense." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S32",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Modeler Fenn v. Castcraft Ltd.",
        era: "2010s",
        year: 2238,
        summary:
          "A firm remixed Fenn's CC BY-SA 3D model into a product line, sold the prints uncredited, and kept its modified files proprietary.",
        works: {
          original: { title: "Orbit Lamp (STL)", kind: "sculpture", caption: "Printable model, CC BY-SA", year: 2237 },
          accused: { title: "Castcraft line", kind: "sculpture", caption: "Uncredited; modified files closed", year: 2238 },
        },
        factors: breach,
        ...clean,
        registration: reg("Modeler Fenn", "VA-1-237-777", 2237),
        claim: { text: "Castcraft says a remix is a new work. BY-SA demanded credit and that the modified model stay shared alike; giving neither voids the license and infringes." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S33",
        decisiveFactorKeys: ["purpose.commercial"],
        caption: "Archivist Poll v. Blankreel Media",
        era: "2010s",
        year: 2238,
        summary:
          "A promo used Poll's CC BY archival clip but blanked the end credits and asserted exclusive rights over the finished spot.",
        works: {
          original: { title: "Harbor Footage, 2201", kind: "film", caption: "Archival clip, CC BY", year: 2236 },
          accused: { title: "Blankreel promo", kind: "film", caption: "Credits blanked; exclusivity claimed", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Poll Archive", "PA-4-236-190", 2236),
        claim: { text: "Blankreel treats a CC clip as royalty-free stock. CC BY's condition is credit; omitting it and claiming exclusivity is unlicensed copying, not fair reuse." },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },

      // =====================================================================
      // THRESHOLD DISTRACTORS — a DISMISS gate trips before the merits. Rotate
      // all six grammar rules; the license question never gets reached.
      // =====================================================================
      {
        id: "L16-S34",
        caption: "Reprint Baron v. Everyone",
        era: "2010s",
        year: 2238,
        summary:
          "A dealer slapped a 'CC BY' label on a centuries-old atlas plate and now sues anyone who scans it. Under Life + 500 years, the plate's term lapsed long ago.",
        works: {
          original: { title: "Antique Sea Chart", kind: "form", caption: "Plate, term long expired", year: 1699 },
          accused: { title: "Open scan", kind: "form", caption: "A public-domain reproduction", year: 2238 },
        },
        factors: F.facts,
        ...clean,
        inPublicDomain: true,
        registration: reg("Reprint Baron", "VA-1-238-010", 2238),
        claim: { text: "The dealer says his CC label re-copyrighted the old chart. You cannot license what you don't own — the plate is public domain and free to all." },
        controllingPrecedentId: "R-TERM",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S35",
        caption: "Snapshot Wills v. Freeuse Blog",
        era: "2010s",
        year: 2238,
        summary:
          "A photographer released his image under CC0 — a full public-domain dedication, no rights reserved — then sued a blog for using it without credit.",
        works: {
          original: { title: "Empty Pier", kind: "photo", caption: "Released CC0 — no rights reserved", year: 2237 },
          accused: { title: "Blog header", kind: "photo", caption: "Used without credit", year: 2238 },
        },
        factors: licensed,
        ...clean,
        inPublicDomain: true,
        registration: reg("Snapshot Wills", "VA-2-237-300", 2237),
        claim: { text: "Wills demands credit he never reserved. CC0 dedicates the work to the public domain — there is no attribution condition to enforce, and nothing to infringe." },
        controllingPrecedentId: "R-TERM",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S36",
        caption: "Uploader Gantt v. Trusting Studio",
        era: "2010s",
        year: 2238,
        summary:
          "Gantt uploaded a stranger's photo to a CC stock site as though it were his, licensed it BY, then sued a studio that reused it. He never held the copyright.",
        works: {
          original: { title: "Night Market", kind: "photo", caption: "Someone else's photo, mis-uploaded", year: 2237 },
          accused: { title: "Studio banner", kind: "photo", caption: "Reused in good faith", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        ownershipValid: false,
        registration: reg("R. Gantt", "VA-2-237-611", 2237),
        claim: { text: "Gantt sues as the 'licensor,' but he never authored or owned the photo. A broken chain of title defeats the claim before any license question." },
        controllingPrecedentId: "R-OWNERSHIP",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S37",
        caption: "Brightmark Co. v. Rival Roasters",
        era: "2010s",
        year: 2238,
        summary:
          "A coffee brand released its wordmark under CC BY, then sues a competitor for using a confusingly similar name and logo on rival packaging.",
        works: {
          original: { title: "BRIGHTMARK", kind: "logo", caption: "Brand name + mark, used as a brand", year: 2233 },
          accused: { title: "BRITEMARQUE", kind: "logo", caption: "Rival brand + mark", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        wrongBodyOfLaw: true,
        registration: reg("Brightmark Co.", "—", 2233),
        claim: { text: "Brightmark complains a rival's name 'confuses our customers.' That is a trademark dispute over source, not copyright — wrong body of law." },
        controllingPrecedentId: "R-VENUE",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S38",
        caption: "MonoLens v. Everypage Co.",
        era: "2010s",
        year: 2238,
        summary:
          "MonoLens waves a registration certificate for its 'CC-licensed' photo — but the seal is forged, the number's format never existed, and it is dated a year the Bureau was shut.",
        works: {
          original: { title: "Amber Skyline", kind: "photo", caption: "Certificate dated a closure year", year: 2230 },
          accused: { title: "Everypage reuse", kind: "photo", caption: "A downstream reuse", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("MonoLens", "VA-0-XX-000-000", 2230, false),
        claim: { text: "MonoLens produces a certificate to prove its rights — but the seal is forged and the number is impossible on its face. The claim has no valid registration behind it." },
        controllingPrecedentId: "R-REGISTRATION",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S39",
        caption: "Formworks Trent v. Tidyfile App",
        era: "2010s",
        year: 2238,
        summary:
          "Trent released a blank budgeting worksheet and the step-by-step method beside it under CC BY, then sues an app that lays out the same blank fields.",
        works: {
          original: { title: "Trent Budget Sheet", kind: "form", caption: "Blank form + a method, CC BY", year: 2237 },
          accused: { title: "Tidyfile layout", kind: "form", caption: "Same blank fields", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        registration: reg("Formworks Trent", "TX-8-237-220", 2237),
        claim: { text: "Trent says the license lets him control his method and blank forms. Neither is protectable expression — a CC label can't copyright a method. Not copyrightable." },
        controllingPrecedentId: "baker-selden",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S40",
        caption: "Latecomer Voss v. Firstprint Guides",
        era: "2010s",
        year: 2238,
        summary:
          "Voss posted a photo under CC BY in 2238 and sued a guidebook — but the guidebook's edition ran the accused image back in 2236, two years earlier.",
        works: {
          original: { title: "Harbor at Dusk", kind: "photo", caption: "Posted CC BY in 2238", year: 2238 },
          accused: { title: "Firstprint 2236 ed.", kind: "photo", caption: "Printed the image in 2236", year: 2236 },
        },
        factors: F.infringing,
        ...clean,
        accusedPredatesOriginal: true,
        registration: reg("Latecomer Voss", "VA-2-238-142", 2238),
        claim: { text: "Voss says his CC license was violated — but the guidebook's image predates his by two years. Nothing could have been copied from a work that came later." },
        controllingPrecedentId: "R-INDEPENDENT",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S41",
        caption: "Typewright Cael v. Openface Foundry",
        era: "2010s",
        year: 2238,
        summary:
          "Cael released a font under an open license, then sues a rival foundry for shipping a typeface with the same letter shapes. He's claiming the design of the letters themselves.",
        works: {
          original: { title: "Cael Serif", kind: "code", caption: "Typeface design claimed as such", year: 2236 },
          accused: { title: "Openface revival", kind: "code", caption: "Same letterforms, own font file", year: 2238 },
        },
        factors: F.facts,
        ...clean,
        copyrightable: false,
        registration: reg("Typewright Cael", "VA-1-236-489", 2236),
        claim: { text: "Cael says the license protects his letter shapes. Typeface designs themselves aren't copyrightable — only the font's software is. The claimed subject isn't protectable." },
        controllingPrecedentId: "baker-selden",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S42",
        caption: "Datawright Pell v. Gridline Apps",
        era: "2010s",
        year: 2238,
        summary:
          "Pell licensed a dataset of raw coordinates under CC BY and sues an app for copying the numbers. The dataset is an unedited list of facts.",
        works: {
          original: { title: "Coast Coordinate Set", kind: "form", caption: "Raw lat/long facts, CC BY", year: 2237 },
          accused: { title: "Gridline import", kind: "form", caption: "The same coordinates", year: 2238 },
        },
        factors: F.facts,
        ...clean,
        copyrightable: false,
        registration: reg("Datawright Pell", "TX-8-237-070", 2237),
        claim: { text: "Pell says his CC license governs the coordinates. Raw facts belong to no one and carry no spark of originality — a license can't fence off data. Not copyrightable." },
        controllingPrecedentId: "feist-rural",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S43",
        caption: "Gearwright Sil v. Machinehouse Ltd.",
        era: "2010s",
        year: 2238,
        summary:
          "Sil published a CC BY CAD file for a mechanical latch and sues a rival for building the latch. The complaint is really about how the invention works.",
        works: {
          original: { title: "Latch Mk. II (CAD)", kind: "code", caption: "Design for a working mechanism", year: 2236 },
          accused: { title: "Machinehouse latch", kind: "code", caption: "A functioning latch built to spec", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        wrongBodyOfLaw: true,
        registration: reg("Gearwright Sil", "—", 2236),
        claim: { text: "Sil says copying his mechanism breaks the license. The right to exclude others from making a useful device is patent law, not copyright — wrong body of law." },
        controllingPrecedentId: "R-VENUE",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },

      // =====================================================================
      // MIS-CITATION TRAPS — a litigant waves a rule that does not control. The
      // engine grades the TRUE rule; the citation is scenery. (mixed rulings)
      // =====================================================================
      {
        id: "L16-S44",
        decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
        caption: "Skyframe Ilo v. Freerein Media",
        era: "2010s",
        year: 2238,
        summary:
          "A firm ran a CC BY-SA photo in paid ads with no credit at all, then cited the Attribution Rule to argue any CC use is automatically fair.",
        works: {
          original: { title: "Storm Over Mesa", kind: "photo", caption: "Landscape, CC BY-SA", year: 2237 },
          accused: { title: "Freerein ads", kind: "photo", caption: "No credit anywhere", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Skyframe Ilo", "VA-2-237-016", 2237),
        claim: {
          text: "Freerein cites the Attribution Rule for the idea that a CC license blesses any use. That rule protects reusers who keep the terms — it condemns ones who strip the credit.",
          citedPrecedentId: "drauglis-kappa",
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S45",
        caption: "Remixwright Bly v. Sourpuss Music",
        era: "2010s",
        year: 2238,
        summary:
          "A creator built a fully-credited, share-alike remix from a CC BY-SA track. The original artist cites the Parody Rule to demand it be pulled — though nothing here parodies anything.",
        works: {
          original: { title: "Copper Tide", kind: "album", caption: "Track, CC BY-SA", year: 2237 },
          accused: { title: "Bly's remix", kind: "album", caption: "Credited + released BY-SA", year: 2238 },
        },
        factors: licensedRemix,
        ...clean,
        registration: reg("Remixwright Bly", "SR-3-237-988", 2237),
        claim: {
          text: "Sourpuss cites the Parody Rule as if only parody could excuse a remix. Parody is beside the point — the remix follows the CC license, and following the license is the defense.",
          citedPrecedentId: "campbell-acuff",
          citedCorrectly: false,
        },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S46",
        decisiveFactorKeys: ["purpose.commercial", "market.substitutes"],
        caption: "Reelmaker Cyr v. Discbarn Sales",
        era: "2010s",
        year: 2238,
        summary:
          "A seller burned a CC BY-SA film to discs and sold them with no credit, citing the Time-Shift Rule as though private taping covered a commercial resale.",
        works: {
          original: { title: "Canyon Pass, Aerial", kind: "film", caption: "Clip, CC BY-SA", year: 2237 },
          accused: { title: "Discbarn discs", kind: "film", caption: "Burned + sold, uncredited", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Reelmaker Cyr", "PA-4-237-262", 2237),
        claim: {
          text: "Discbarn cites the Time-Shift Rule for private home taping. This is a commercial resale with the credit stripped — time-shifting is irrelevant, and the license is broken.",
          citedPrecedentId: "sony-universal",
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S47",
        caption: "Lensfolk Bram v. Museum Shop II",
        era: "2010s",
        year: 2238,
        summary:
          "The museum shop, expanding its postcard line, keeps crediting Bram exactly as CC BY requires — and this time correctly cites the Attribution Rule as its defense.",
        works: {
          original: { title: "Low Tide, Pier 6", kind: "photo", caption: "Harbor photo, CC BY", year: 2237 },
          accused: { title: "Museum postcard set", kind: "photo", caption: "Sold, credited on each reverse", year: 2238 },
        },
        factors: licensed,
        ...clean,
        registration: reg("Lensfolk Bram", "VA-2-237-388", 2237),
        claim: {
          text: "The shop cites the Attribution Rule and it fits: CC BY permits commercial reprints so long as the author is credited, and every card names Bram. A correct citation this time.",
          citedPrecedentId: "drauglis-kappa",
          citedCorrectly: true,
        },
        controllingPrecedentId: P,
        baselineRuling: "INFRINGES",
        flips: toFairUse,
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L16-S48",
        decisiveFactorKeys: ["nature.creative", "market.substitutes"],
        caption: "Stockframe Nell v. Scraper Collective",
        era: "2010s",
        year: 2238,
        summary:
          "A scraper reposted Nell's creative CC BY photo commercially with no credit, citing the Facts Rule as though a photograph were unprotectable data.",
        works: {
          original: { title: "City in Rain", kind: "photo", caption: "Creative photo, CC BY", year: 2237 },
          accused: { title: "Scraper feed", kind: "photo", caption: "Reposted for profit, no credit", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Stockframe Nell", "VA-2-237-044", 2237),
        claim: {
          text: "The scraper cites the Facts Rule, calling the photo 'just data.' A composed photograph is creative expression, not a fact — and stripping the credit voids the CC license.",
          citedPrecedentId: "feist-rural",
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L16-S49",
        caption: "Workflow Dace v. Methodly Inc.",
        era: "2010s",
        year: 2238,
        summary:
          "Dace licensed a project 'workflow' under CC BY and sued a rival for using the steps. The rival correctly cites the Expression Rule: a method isn't protectable at all.",
        works: {
          original: { title: "Dace Workflow", kind: "form", caption: "A described method, CC BY", year: 2237 },
          accused: { title: "Methodly process", kind: "form", caption: "The same steps in practice", year: 2238 },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        registration: reg("Workflow Dace", "TX-8-237-355", 2237),
        claim: {
          text: "Methodly cites the Expression Rule, and rightly: a CC license can attach to the write-up but never to the method it describes. The claimed subject isn't copyrightable.",
          citedPrecedentId: "baker-selden",
          citedCorrectly: true,
        },
        controllingPrecedentId: "baker-selden",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L16-S50",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Tilewright Sena v. Enclosed Maps",
        era: "2010s",
        year: 2238,
        summary:
          "A firm built a paid atlas on Sena's CC BY-SA tiles, credited her, but locked the derived maps behind a proprietary license — then cited the Attribution Rule as cover.",
        works: {
          original: { title: "OpenTile base layer", kind: "form", caption: "Map tiles, CC BY-SA", year: 2236 },
          accused: { title: "Enclosed Atlas", kind: "form", caption: "Credited, but maps closed off", year: 2238 },
        },
        factors: breach,
        ...clean,
        registration: reg("Tilewright Sena", "VA-1-236-820", 2236),
        claim: {
          text: "Enclosed cites the Attribution Rule because it credited Sena. Credit is only half of BY-SA — closing the derived maps breaks share-alike, so the use falls outside the license.",
          citedPrecedentId: "drauglis-kappa",
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
    ],

    boss: {
      id: "L16-BOSS",
      caption: "Adam Drauglis v. Kappa Map Group",
      era: "2010s",
      year: 2238,
      summary:
        "A photographer posted a photo to a sharing site under CC BY-SA. A map company put it on the cover of a commercial street atlas and credited him on the back cover. He sues, demanding the entire atlas be given away under share-alike and calling the credit inadequate.",
      works: {
        original: { title: "Suburb from Above", kind: "photo", caption: "Posted under CC BY-SA", year: 2236 },
        accused: { title: "Kappa Street Atlas", kind: "photo", caption: "Cover photo; credit on the back cover", year: 2238 },
      },
      factors: licensed,
      ...clean,
      registration: reg("A. Drauglis", "VA-2-236-159", 2236),
      claim: {
        text: "Drauglis argues the whole atlas must be relicensed BY-SA and that a back-cover credit doesn't count. But the photo was used unaltered — so share-alike never reached the atlas — and the printed credit satisfies the license.",
        citedPrecedentId: "drauglis-kappa",
        citedCorrectly: true,
      },
      controllingPrecedentId: "drauglis-kappa",
      baselineRuling: "INFRINGES",
      flips: toFairUse,
      intendedRuling: "FAIR_USE",
      isBoss: true,
      epilogue: {
        realCase: "Drauglis v. Kappa Map Group (2015)",
        text: "Adam Drauglis posted a photo to Flickr under CC BY-SA 2.0. Kappa Map Group ran it on the cover of a commercial street atlas and credited him on the back cover. He sued, arguing share-alike forced the whole atlas open and that the credit was buried. The court disagreed on both counts: the photo was used unaltered, so share-alike never attached to the atlas, and the back-cover attribution satisfied the license. Following a Creative Commons license — even for profit — is not infringement. Ignore its terms and the same permission evaporates.",
      },
    },
  },
};

export default master;
