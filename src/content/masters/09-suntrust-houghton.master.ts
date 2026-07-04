/**
 * Master 09 — The Literary Parody Rule (boss: SunTrust Bank v. Houghton Mifflin, 2001).
 *
 * Doctrine taught: a novel-length parody that critiques and comments on a classic work —
 * retelling it to expose the ideology baked into the original — is transformative fair use,
 * even when sold commercially and even when it borrows the original's characters, scenes,
 * and plot wholesale. This extends Campbell's parody rule from a two-minute rap song to a
 * whole book.
 *
 * Chronology: `chronoIndex: 3` places this among the master arc; the level is graded with the
 * six built-in bosses already permanent, so cases here may lean on Campbell (parody) and
 * Rogers (the satire line) as well as this level's own working rule.
 *
 * Pool design (docs/CASE_FACTORY.md §5):
 *   - On-doctrine flips  (FAIR_USE) : critical retellings — baseline INFRINGES, flips on
 *                                     `suntrust-houghton`.
 *   - Counter-examples   (INFRINGES): straight sequels / world-borrowing knockoffs that add no
 *                                     commentary — baseline INFRINGES, no flip. Several carry a
 *                                     mis-citation trap (a knockoff waving the Literary Parody
 *                                     Rule, `citedCorrectly: false`).
 *   - Satire-line callbacks (INFRINGES): a retelling that lampoons the modern world rather than
 *                                     the book it copies — Campbell would grant fair use, Rogers
 *                                     narrows it back to INFRINGES.
 *   - Threshold distractors (DISMISS): the six DISMISS gates, rotated twice.
 *
 * Every case carries an `intendedRuling` answer key that the content-integrity test checks
 * against `resolveRuling` under this level's active rulebook.
 */

import type { MasterModule } from "../authoring";
import { clean, F, reg } from "../authoring";

const PID = "suntrust-houghton";

const suntrustHoughton: MasterModule = {
  chronoIndex: 3,

  precedent: {
    id: PID,
    title: "The Literary Parody Rule",
    era: "2000s",
    baseline: false,
    plainText:
      "A whole novel can be a parody. A retelling that critiques and comments on a classic — reworking its characters and scenes to expose the ideology inside the original — is transformative. It stays fair use even when it is book-length, borrows heavily, and is sold for profit. FAIR USE.",
    authenticText:
      "A parody need not be brief. A full-length work that appropriates a copyrighted novel's characters, plot, and settings is nonetheless transformative where its object is a specific criticism of and rejoinder to the original's message — here, the original's romanticized depiction of slavery and race. Commerciality and extensive borrowing are weighed, not dispositive; the parodic purpose justifies the taking, and the market for the parody is not the market for the original.",
    realCase: "SunTrust Bank v. Houghton Mifflin Co. (2001)",
    year: 2001,
    realQuote:
      "The Wind Done Gone's … appropriation … is not a general commentary upon the Civil-War-era American South, but a specific criticism of and rejoinder to the depiction of slavery and the relationships between blacks and whites in Gone With the Wind. — Birch, J.",
  },

  level: {
    id: "L9",
    title: "The Literary Parody Rule",
    era: "2000s",
    workingPrecedentId: PID,
    canonizes: PID,
    synopses: [
      // =====================================================================
      // A. ON-DOCTRINE — critical retellings that comment on the original.
      //    baseline INFRINGES → flips FAIR_USE on the Literary Parody Rule.
      // =====================================================================
      {
        id: "L9-S1",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Verdant Hall Trust v. Novelist Okonkwo",
        era: "2000s",
        year: 2235,
        summary:
          "Okonkwo retold the beloved marriage-plot 'Verdant Hall' from the scullery maid's viewpoint, keeping its rooms, seasons, and suitors to expose the leisure the novel never questions was bought by unpaid labor below stairs.",
        works: {
          original: { title: "'Verdant Hall'", kind: "book", caption: "A genteel marriage-plot classic", year: 2168 },
          accused: { title: "'The Scullery Season'", kind: "book", caption: "The same house, told from below stairs", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Verdant Hall Trust", "TX-6-168-441", 2168),
        claim: {
          text: "The Trust says the retelling lifts its characters and every scene wholesale. But the new novel targets the original's silence about the servants whose labor it romanticizes — a critique of the book itself.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S2",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Cotton Bloom Estate v. Author Freeman",
        era: "2000s",
        year: 2235,
        summary:
          "Freeman rewrote the plantation romance 'The Cotton Bloom' as the diary of the enslaved half-sister the heroine never names, reusing its scenes to indict the original's tender picture of bondage.",
        works: {
          original: { title: "'The Cotton Bloom'", kind: "book", caption: "A sweeping antebellum romance", year: 2159 },
          accused: { title: "'The Bloom Cut Down'", kind: "book", caption: "The same plantation, the sister's diary", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Cotton Bloom Estate", "TX-6-159-207", 2159),
        claim: {
          text: "The estate calls it theft of characters, plot, and setting. The retelling copies to answer the original — a rejoinder to how the classic romanticizes slavery.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S3",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Sons of Empire Ltd. v. Poet Nadeem",
        era: "2000s",
        year: 2235,
        summary:
          "Nadeem's verse-novel retells the colonial adventure 'Sons of the Empire' from the colonized guide's mouth, turning the original's heroic expedition into an account of what conquest costs the conquered.",
        works: {
          original: { title: "'Sons of the Empire'", kind: "book", caption: "A colonial adventure glorifying empire", year: 2171 },
          accused: { title: "'The Guide's Ledger'", kind: "book", caption: "The same expedition, the colonized voice", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Sons of Empire Ltd.", "TX-6-171-880", 2171),
        claim: {
          text: "The rights-holder says the poem reuses its explorer, its route, and its set pieces. It reuses them to rebut the book's celebration of conquest — commentary on the original.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S4",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Gilded Cage Estate v. Author Reyes",
        era: "2000s",
        year: 2235,
        summary:
          "Reyes retold the society novel 'The Gilded Cage' from the immigrant seamstress who dresses its debutantes, keeping every ballroom to expose the invisible labor the original mistakes for elegance.",
        works: {
          original: { title: "'The Gilded Cage'", kind: "book", caption: "A Gilded Age society novel", year: 2163 },
          accused: { title: "'By the Needle'", kind: "book", caption: "The same season, the seamstress's story", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Gilded Cage Estate", "TX-6-163-119", 2163),
        claim: {
          text: "The estate insists the ballrooms, the families, and the plot are all lifted. The retelling copies them to criticize the class blindness at the original's heart.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S5",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Thornfield House v. Author Bexley",
        era: "2000s",
        year: 2235,
        summary:
          "Bexley reworked the brooding romance 'Crown of Thornfield' as the confession of the wife locked in the attic, reusing its master and its manor to skewer the original's romance of a woman's confinement.",
        works: {
          original: { title: "'Crown of Thornfield'", kind: "book", caption: "A brooding governess-and-manor romance", year: 2155 },
          accused: { title: "'The Attic Testament'", kind: "book", caption: "The locked-away wife tells her side", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Thornfield House", "TX-6-155-903", 2155),
        claim: {
          text: "Thornfield House says the confession copies its brooding hero, its house, its plot. It copies them to answer the original — a critique of the romance it makes of a caged woman.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S6",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Grey Regiment Estate v. Author Sokolov",
        era: "2000s",
        year: 2235,
        summary:
          "Sokolov retold the war epic 'The Grey Regiment' from a terrified conscript's foxhole, reusing its battles to gut the original's glory and expose the slaughter it dresses as honor.",
        works: {
          original: { title: "'The Grey Regiment'", kind: "book", caption: "A war epic of martial glory", year: 2166 },
          accused: { title: "'Powder and Mud'", kind: "book", caption: "The same battles, a conscript's terror", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Grey Regiment Estate", "TX-6-166-552", 2166),
        claim: {
          text: "The estate says the novel copies its campaign, its officers, its famous charge. The retelling copies them to rebut the book's romance of war — comment on the original.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S7",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Prairie Kingdom Estate v. Author Whitefeather",
        era: "2000s",
        year: 2235,
        summary:
          "Whitefeather retold the homestead saga 'Prairie Kingdom' from the people already living on its 'empty' land, reusing the settlers' story to expose the theft the original calls destiny.",
        works: {
          original: { title: "'Prairie Kingdom'", kind: "book", caption: "A pioneer homesteading saga", year: 2161 },
          accused: { title: "'The Land Was Named'", kind: "book", caption: "The same plains, the displaced perspective", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Prairie Kingdom Estate", "TX-6-161-330", 2161),
        claim: {
          text: "The estate says the settlers, the seasons, and the homestead are all lifted. They are lifted to answer the novel's myth of empty land — a critique of the original.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S8",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Blackmoor Estate v. Author Devlin",
        era: "2000s",
        year: 2235,
        summary:
          "Devlin reworked the Gothic saga 'Master of Blackmoor' as the housekeeper's account, reusing the cursed manor to reveal that the real horror is how the master treats everyone he owns.",
        works: {
          original: { title: "'Master of Blackmoor'", kind: "book", caption: "A Gothic estate saga", year: 2157 },
          accused: { title: "'Below the Master'", kind: "book", caption: "The housekeeper names the real horror", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Blackmoor Estate", "TX-6-157-714", 2157),
        claim: {
          text: "Blackmoor says its manor, curse, and master are copied entire. They are copied to critique the original's idea of who the monster is.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S9",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Sugar Isles Estate v. Author Beaumont",
        era: "2000s",
        year: 2235,
        summary:
          "Beaumont retold the colonial romance 'The Sugar Isles' from the enslaved cutters in its cane fields, reusing its planters' idyll to expose the brutality it flavors as paradise.",
        works: {
          original: { title: "'The Sugar Isles'", kind: "book", caption: "A Caribbean plantation romance", year: 2160 },
          accused: { title: "'Cane and Salt'", kind: "book", caption: "The same isles, the cutters' account", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Sugar Isles Estate", "TX-6-160-628", 2160),
        claim: {
          text: "The estate says the retelling reuses its plantation, its planters, its plot. It reuses them to rejoin the original's tropical romance of slavery.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S10",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Little Sailors Estate v. Author Kaur",
        era: "2000s",
        year: 2235,
        summary:
          "Kaur retold the sentimental family novel 'Little Sailors' from the daughter married off to save the household, reusing its cozy hearth to indict the sacrifice the original treats as virtue.",
        works: {
          original: { title: "'Little Sailors'", kind: "book", caption: "A sentimental Victorian family novel", year: 2164 },
          accused: { title: "'The Married-Off Sister'", kind: "book", caption: "The daughter sold to a good match", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Little Sailors Estate", "TX-6-164-451", 2164),
        claim: {
          text: "The estate says the sisters, the hearth, and the plot are lifted. They are lifted to critique the original's tidy lesson about a woman's duty.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S11",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Angel of the Hearth Estate v. Author Moreau",
        era: "2000s",
        year: 2235,
        summary:
          "Moreau reworked the domestic-ideal novel 'The Angel of the Hearth' as the wife's breakdown behind the perfect parlor, reusing its rooms to expose the suffocation the original calls contentment.",
        works: {
          original: { title: "'The Angel of the Hearth'", kind: "book", caption: "A Victorian domestic-ideal novel", year: 2158 },
          accused: { title: "'The Cracked Parlor'", kind: "book", caption: "The same house, the wife's unraveling", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Angel of the Hearth Estate", "TX-6-158-770", 2158),
        claim: {
          text: "The estate says the parlor, the marriage, and the plot are all reused. Reused to answer the original's fantasy of the contented housewife — a critique of the book.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S12",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Captains of Industry Estate v. Author Nkemelu",
        era: "2000s",
        year: 2235,
        summary:
          "Nkemelu retold the robber-baron novel 'Captains of Industry' from the mill children in its footnotes, reusing the tycoon's rise to expose the bodies it steps on and calls progress.",
        works: {
          original: { title: "'Captains of Industry'", kind: "book", caption: "A heroic robber-baron novel", year: 2169 },
          accused: { title: "'The Mill's Children'", kind: "book", caption: "The same rise, from the factory floor", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Captains of Industry Estate", "TX-6-169-903", 2169),
        claim: {
          text: "The estate says the tycoon, the mills, and the plot are lifted. They are lifted to rebut the original's worship of the man who built them — commentary on the novel.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S13",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Duke's Ledger Estate v. Author Tanaka",
        era: "2000s",
        year: 2235,
        summary:
          "Tanaka retold the Regency romance 'The Duke's Ledger' from the heroine sold into the marriage market, reusing its balls and courtships to expose the transaction the original dresses as love.",
        works: {
          original: { title: "'The Duke's Ledger'", kind: "book", caption: "A glittering Regency romance", year: 2162 },
          accused: { title: "'The Marriage Market'", kind: "book", caption: "The courtship, priced out in full", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Duke's Ledger Estate", "TX-6-162-518", 2162),
        claim: {
          text: "The estate says the duke, the season, and the plot are copied. Copied to criticize the original's romance of a woman traded like property.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S14",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Pilgrim's Ascent Trust v. Author Osei",
        era: "2000s",
        year: 2235,
        summary:
          "Osei reworked the religious allegory 'Pilgrim's Ascent' as the journey of a doubter the original damns, reusing its road and trials to critique the smugness of the salvation it preaches.",
        works: {
          original: { title: "'Pilgrim's Ascent'", kind: "book", caption: "A pious salvation allegory", year: 2151 },
          accused: { title: "'The Doubter's Road'", kind: "book", caption: "The same pilgrimage, the heretic's view", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Pilgrim's Ascent Trust", "TX-6-151-224", 2151),
        claim: {
          text: "The Trust says the road, the trials, and the pilgrim are reused. Reused to answer the original's certainty about who is saved — a critique of the allegory itself.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S15",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Iron Horse Estate v. Author Delgado",
        era: "2000s",
        year: 2235,
        summary:
          "Delgado retold the railroad epic 'The Iron Horse' from the migrant crews who died laying its track, reusing the great line to expose the labor the original erases beneath its triumph.",
        works: {
          original: { title: "'The Iron Horse'", kind: "book", caption: "A railroad-expansion epic", year: 2167 },
          accused: { title: "'Under the Rails'", kind: "book", caption: "The same line, the crews who laid it", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Iron Horse Estate", "TX-6-167-641", 2167),
        claim: {
          text: "The estate says the railroad, the barons, and the plot are lifted. Lifted to rebut the novel's triumph — a critique of whose bodies built it.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S16",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Ivory Tower Estate v. Author Bianchi",
        era: "2000s",
        year: 2235,
        summary:
          "Bianchi retold the campus novel 'Ivory Tower' from the adjunct the original never mentions, reusing its quads and dons to expose the exploitation propping up its life of the mind.",
        works: {
          original: { title: "'Ivory Tower'", kind: "book", caption: "A stately academic novel", year: 2172 },
          accused: { title: "'The Adjunct'", kind: "book", caption: "The same college, from the margins", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Ivory Tower Estate", "TX-6-172-118", 2172),
        claim: {
          text: "The estate says the dons, the quad, and the plot are reused. Reused to criticize the original's blindness to who keeps the college running.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S17",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Whaler's Psalm Estate v. Author Halloran",
        era: "2000s",
        year: 2235,
        summary:
          "Halloran reworked the whaling epic 'The Whaler's Psalm' from the harpooned whale's kin, reusing its famous chase to turn the original's obsession into a reckoning with what it slaughters.",
        works: {
          original: { title: "'The Whaler's Psalm'", kind: "book", caption: "An epic of the great hunt", year: 2154 },
          accused: { title: "'The Sounding'", kind: "book", caption: "The same chase, from the deep", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Whaler's Psalm Estate", "TX-6-154-902", 2154),
        claim: {
          text: "The estate says the captain, the ship, and the hunt are copied. Copied to answer the novel's romance of the kill — a comment on the original.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S18",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Native's Guide Estate v. Author Achterberg",
        era: "2000s",
        year: 2235,
        summary:
          "Achterberg retold the explorer narrative 'The Native's Guide' from the guide it names only as scenery, reusing the expedition to expose the racism dressed up as discovery.",
        works: {
          original: { title: "'The Native's Guide'", kind: "book", caption: "A triumphant explorer narrative", year: 2170 },
          accused: { title: "'The Man They Called Guide'", kind: "book", caption: "The expedition, from the one who led it", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Native's Guide Estate", "TX-6-170-336", 2170),
        claim: {
          text: "The estate says the expedition, the explorer, and the plot are lifted. Lifted to rebut the book's idea of who discovers whom — a critique of the original.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S19",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Songs of the Frontier Estate v. Author Cheyenne",
        era: "2000s",
        year: 2235,
        summary:
          "Cheyenne retold the cowboy epic 'Songs of the Frontier' from the nations its heroes ride over, reusing its trail to expose the conquest the original sings as freedom.",
        works: {
          original: { title: "'Songs of the Frontier'", kind: "book", caption: "A manifest-destiny cowboy epic", year: 2165 },
          accused: { title: "'The Trail Remembers'", kind: "book", caption: "The same frontier, from those already there", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Songs of the Frontier Estate", "TX-6-165-447", 2165),
        claim: {
          text: "The estate says the riders, the trail, and the plot are copied. Copied to criticize the original's song of a 'free' land taken by force.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S20",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Wedded Bliss Estate v. Author Farooqi",
        era: "2000s",
        year: 2235,
        summary:
          "Farooqi reworked the marriage-plot 'Wedded Bliss' from the jilted first fiancée written out in chapter two, reusing its courtship to expose the cruelty the original waves off as a happy ending.",
        works: {
          original: { title: "'Wedded Bliss'", kind: "book", caption: "A tidy marriage-plot romance", year: 2159 },
          accused: { title: "'The First Fiancée'", kind: "book", caption: "The woman the happy ending discarded", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Wedded Bliss Estate", "TX-6-159-882", 2159),
        claim: {
          text: "The estate says the courtship, the couple, and the plot are reused. Reused to answer the original's blithe idea of a happy ending — a critique of the book.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S21",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Verdant Hall Trust v. Playwright Oduya",
        era: "2000s",
        year: 2235,
        summary:
          "Oduya's stage play restages 'Verdant Hall' entirely in the servants' corridor, reusing its plot to comment on the leisure the celebrated original never once questions.",
        works: {
          original: { title: "'Verdant Hall'", kind: "book", caption: "A genteel marriage-plot classic", year: 2168 },
          accused: { title: "'The Servants' Corridor'", kind: "film", caption: "The same plot, staged below stairs", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Verdant Hall Trust", "TX-6-168-441", 2168),
        claim: {
          text: "The Trust says the play copies the whole novel into a new medium. It stages the plot to criticize the original — the corridor answers the drawing room.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S22",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Cotton Bloom Estate v. Author Vasquez",
        era: "2000s",
        year: 2235,
        summary:
          "Vasquez retold 'The Cotton Bloom' from the overseer's ledgers, reusing its romance to expose, entry by entry, the accounting the original leaves out.",
        works: {
          original: { title: "'The Cotton Bloom'", kind: "book", caption: "A sweeping antebellum romance", year: 2159 },
          accused: { title: "'The Overseer's Book'", kind: "book", caption: "The same plantation, in cold figures", year: 2234 },
        },
        factors: { ...F.parody, amount: { substantial: false, heart: false } },
        ...clean,
        registration: reg("Cotton Bloom Estate", "TX-6-159-207", 2159),
        claim: {
          text: "The estate says even a spare retelling copies its plantation and its plot. It borrows only what it needs to answer the original — a rejoinder to its picture of slavery.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S23",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Crown of Thornfield House v. Author Idris",
        era: "2000s",
        year: 2235,
        summary:
          "Idris retold 'Crown of Thornfield' from the ward the master 'rescues,' reusing his charity to expose the ownership it really was — a critique the original mistakes for a love story.",
        works: {
          original: { title: "'Crown of Thornfield'", kind: "book", caption: "A brooding governess-and-manor romance", year: 2155 },
          accused: { title: "'The Rescued Ward'", kind: "book", caption: "Charity retold as possession", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Thornfield House", "TX-6-155-903", 2155),
        claim: {
          text: "Thornfield House says the master, the ward, and the plot are copied. Copied to criticize the original's idea of rescue — a comment on the book itself.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S24",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Sugar Isles Estate v. Author Laurent",
        era: "2000s",
        year: 2235,
        summary:
          "Laurent reworked 'The Sugar Isles' as an epistolary novel of letters home from the enslaved, reusing its planters' paradise to answer the original in the voices it silenced.",
        works: {
          original: { title: "'The Sugar Isles'", kind: "book", caption: "A Caribbean plantation romance", year: 2160 },
          accused: { title: "'Letters from the Cane'", kind: "book", caption: "The paradise, in the silenced voices", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Sugar Isles Estate", "TX-6-160-628", 2160),
        claim: {
          text: "The estate says the letters copy its isles, its planters, its plot. They copy to rejoin the original's romance of slavery — commentary on the novel.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S25",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Grey Regiment Estate v. Author Petrov",
        era: "2000s",
        year: 2235,
        summary:
          "Petrov retold 'The Grey Regiment' from the enemy line the original never gives a face, reusing its famous charge to expose the humanity the epic needed to erase to call the killing glory.",
        works: {
          original: { title: "'The Grey Regiment'", kind: "book", caption: "A war epic of martial glory", year: 2166 },
          accused: { title: "'The Other Trench'", kind: "book", caption: "The charge, from the men it killed", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Grey Regiment Estate", "TX-6-166-552", 2166),
        claim: {
          text: "The estate says the charge, the field, and the plot are lifted. Lifted to rebut the original's glory by facing the enemy it flattened — a critique of the book.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S26",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Gilded Cage Estate v. Author Nomvete",
        era: "2000s",
        year: 2235,
        summary:
          "Nomvete retold 'The Gilded Cage' from the Black butler who is furniture in the original, reusing its ballrooms to expose the racial order the society novel treats as decor.",
        works: {
          original: { title: "'The Gilded Cage'", kind: "book", caption: "A Gilded Age society novel", year: 2163 },
          accused: { title: "'The Man at the Door'", kind: "book", caption: "The season, from the butler's post", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Gilded Cage Estate", "TX-6-163-119", 2163),
        claim: {
          text: "The estate says the families, the ballrooms, and the plot are reused. Reused to criticize the original's treatment of a whole class of people as scenery.",
          citedPrecedentId: PID,
          citedCorrectly: true,
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S27",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Master of Blackmoor Estate v. Author Quan",
        era: "2000s",
        year: 2235,
        summary:
          "Quan reworked 'Master of Blackmoor' from the disinherited elder daughter, reusing its cursed line to expose the misogyny the original mistakes for a family curse.",
        works: {
          original: { title: "'Master of Blackmoor'", kind: "book", caption: "A Gothic estate saga", year: 2157 },
          accused: { title: "'The Elder Daughter'", kind: "book", caption: "The curse, renamed for what it is", year: 2235 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Blackmoor Estate", "TX-6-157-714", 2157),
        claim: {
          text: "The estate says the manor, the curse, and the heirs are copied. Copied to answer the original — the 'curse' was only ever how the family treats its women.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },
      {
        id: "L9-S28",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Prairie Kingdom Estate v. Author Two-Rivers",
        era: "2000s",
        year: 2235,
        summary:
          "Two-Rivers retold 'Prairie Kingdom' as the treaty the settlers broke, reusing its homestead to expose the promises the original's heroes made and burned — a rebuttal aimed squarely at the book.",
        works: {
          original: { title: "'Prairie Kingdom'", kind: "book", caption: "A pioneer homesteading saga", year: 2161 },
          accused: { title: "'The Broken Word'", kind: "book", caption: "The homestead, and the treaty behind it", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Prairie Kingdom Estate", "TX-6-161-330", 2161),
        claim: {
          text: "The estate says the settlers, the land, and the plot are lifted. Lifted to answer the original's silence about the treaty its heroes broke — commentary on the novel.",
        },
        controllingPrecedentId: PID,
        baselineRuling: "INFRINGES",
        flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
        intendedRuling: "FAIR_USE",
      },

      // =====================================================================
      // B. COUNTER-EXAMPLES — straight sequels / world-borrowing knockoffs that
      //    add no commentary. baseline INFRINGES, no flip. Several mis-cite the
      //    Literary Parody Rule (citedCorrectly: false).
      // =====================================================================
      {
        id: "L9-S29",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Verdant Hall Trust v. SequelSmith Press",
        era: "2000s",
        year: 2235,
        summary:
          "SequelSmith published an unauthorized 'Verdant Hall II' — the same heroine, five years on, more suitors, more balls. It continues the story lovingly and says nothing about it.",
        works: {
          original: { title: "'Verdant Hall'", kind: "book", caption: "A genteel marriage-plot classic", year: 2168 },
          accused: { title: "'Verdant Hall II'", kind: "book", caption: "A straight, cash-in continuation", year: 2234 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Verdant Hall Trust", "TX-6-168-441", 2168),
        claim: {
          text: "SequelSmith waves the Literary Parody Rule, calling its sequel a 'reimagining.' But it only continues the beloved story for profit — no critique, no comment. It competes with the original in the very same market.",
          citedPrecedentId: PID,
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L9-S30",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Cotton Bloom Estate v. FanFlame Books",
        era: "2000s",
        year: 2235,
        summary:
          "FanFlame wrote a doting prequel to 'The Cotton Bloom' about the heroine's girlhood — same plantation, same rosy romance, no second thoughts about any of it.",
        works: {
          original: { title: "'The Cotton Bloom'", kind: "book", caption: "A sweeping antebellum romance", year: 2159 },
          accused: { title: "'Before the Bloom'", kind: "book", caption: "A reverent prequel, same worldview", year: 2234 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Cotton Bloom Estate", "TX-6-159-207", 2159),
        claim: {
          text: "FanFlame calls its prequel a fair-use parody. It copies the plantation and characters to extend the original's romance, not to criticize it — a straight continuation, a market substitute.",
          citedPrecedentId: PID,
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L9-S31",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Thornfield House v. KnockoffKael",
        era: "2000s",
        year: 2235,
        summary:
          "KnockoffKael filed the serial numbers off 'Crown of Thornfield' — renamed the manor, the master, the governess — and sold the same brooding romance as an original.",
        works: {
          original: { title: "'Crown of Thornfield'", kind: "book", caption: "A brooding governess-and-manor romance", year: 2155 },
          accused: { title: "'Crown of Thornvale'", kind: "book", caption: "The same book, names swapped", year: 2234 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Thornfield House", "TX-6-155-903", 2155),
        claim: {
          text: "Kael says it is a 'transformative homage.' It only renames the original's people and reprints its plot for sale — no comment on anything. A knockoff, not a parody.",
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L9-S32",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Grey Regiment Estate v. Continuation Co.",
        era: "2000s",
        year: 2235,
        summary:
          "Continuation Co. published 'The Grey Regiment Rides Again,' another glorious campaign for the same officers — the original's worldview intact, just more of it.",
        works: {
          original: { title: "'The Grey Regiment'", kind: "book", caption: "A war epic of martial glory", year: 2166 },
          accused: { title: "'The Grey Regiment Rides Again'", kind: "book", caption: "More glory, same worldview", year: 2234 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Grey Regiment Estate", "TX-6-166-552", 2166),
        claim: {
          text: "Continuation Co. cites the Literary Parody Rule. But its sequel celebrates exactly what the original celebrates — it comments on nothing and simply extends the franchise for money.",
          citedPrecedentId: PID,
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L9-S33",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Little Sailors Estate v. HeartstringsHouse",
        era: "2000s",
        year: 2235,
        summary:
          "HeartstringsHouse wrote 'The Sailors Grown,' a warm sequel following the same sisters into motherhood — the original's sentiments repeated, never examined.",
        works: {
          original: { title: "'Little Sailors'", kind: "book", caption: "A sentimental Victorian family novel", year: 2164 },
          accused: { title: "'The Sailors Grown'", kind: "book", caption: "A warm, uncritical sequel", year: 2234 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Little Sailors Estate", "TX-6-164-451", 2164),
        claim: {
          text: "HeartstringsHouse calls the sequel a loving tribute — which is the point. A tribute affirms the original; it does not critique it. Pure continuation, same market.",
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L9-S34",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Sugar Isles Estate v. Spinoff Studios",
        era: "2000s",
        year: 2235,
        summary:
          "Spinoff Studios adapted 'The Sugar Isles' into a lush film that keeps the plantation romance exactly as written — the same paradise, faithfully filmed.",
        works: {
          original: { title: "'The Sugar Isles'", kind: "book", caption: "A Caribbean plantation romance", year: 2160 },
          accused: { title: "'The Sugar Isles' (film)", kind: "film", caption: "A faithful, uncritical adaptation", year: 2235 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Sugar Isles Estate", "TX-6-160-628", 2160),
        claim: {
          text: "Spinoff calls the film 'transformative' because it changed medium. Medium is not message — it reproduces the original's romance faithfully, adding no commentary. A market substitute.",
          citedPrecedentId: PID,
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L9-S35",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Iron Horse Estate v. LegacyLarks",
        era: "2000s",
        year: 2235,
        summary:
          "LegacyLarks published 'The Iron Horse: The Next Line,' following the same barons to a new railroad — a fresh setting for the identical triumphal story.",
        works: {
          original: { title: "'The Iron Horse'", kind: "book", caption: "A railroad-expansion epic", year: 2167 },
          accused: { title: "'The Iron Horse: The Next Line'", kind: "book", caption: "New track, same triumph", year: 2234 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Iron Horse Estate", "TX-6-167-641", 2167),
        claim: {
          text: "LegacyLarks says a new setting makes it transformative. It carries the original's barons and its worship of them wholesale — no comment, just more. Continuation, not parody.",
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },
      {
        id: "L9-S36",
        decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
        caption: "Duke's Ledger Estate v. RomanceRecycle",
        era: "2000s",
        year: 2235,
        summary:
          "RomanceRecycle reissued 'The Duke's Ledger' with a new cover, a new title, and a swapped duke — the same courtship, sold as a hot new release.",
        works: {
          original: { title: "'The Duke's Ledger'", kind: "book", caption: "A glittering Regency romance", year: 2162 },
          accused: { title: "'The Earl's Account'", kind: "book", caption: "The same story, re-skinned", year: 2234 },
        },
        factors: F.infringing,
        ...clean,
        registration: reg("Duke's Ledger Estate", "TX-6-162-518", 2162),
        claim: {
          text: "RomanceRecycle brands it a parody. It only reprints the original's courtship under new names to poach its readers — no critique, a direct substitute.",
          citedPrecedentId: PID,
          citedCorrectly: false,
        },
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
      },

      // =====================================================================
      // C. SATIRE-LINE CALLBACKS — the borrowing lampoons the modern world, not
      //    the book it copies. Campbell would grant fair use; Rogers narrows it
      //    back to INFRINGES. (The parody/satire distinction, inside literature.)
      // =====================================================================
      {
        id: "L9-S37",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Pilgrim's Ascent Trust v. Author Marlowe",
        era: "2000s",
        year: 2235,
        summary:
          "Marlowe borrowed the whole cast and road of 'Pilgrim's Ascent' to lampoon today's wellness influencers — the pilgrimage becomes a subscription retreat. It says nothing about the original book; the classic is just a handy costume.",
        works: {
          original: { title: "'Pilgrim's Ascent'", kind: "book", caption: "A pious salvation allegory", year: 2151 },
          accused: { title: "'The Ascent Retreat'", kind: "book", caption: "The pilgrimage as a wellness scam", year: 2234 },
        },
        factors: { ...F.parody, purpose: { commercial: true, transformative: false } },
        ...clean,
        registration: reg("Pilgrim's Ascent Trust", "TX-6-151-224", 2151),
        claim: {
          text: "Marlowe cites the Literary Parody Rule, calling the book transformative. But it mocks modern wellness culture, not 'Pilgrim's Ascent' — it copies the classic only as a vehicle. That is satire, and the parody justification is absent.",
          citedPrecedentId: PID,
          citedCorrectly: false,
        },
        controllingPrecedentId: "rogers-koons",
        baselineRuling: "INFRINGES",
        flips: [
          { precedentId: "campbell-acuff", ruling: "FAIR_USE" },
          { precedentId: "rogers-koons", ruling: "INFRINGES" },
        ],
        intendedRuling: "INFRINGES",
      },
      {
        id: "L9-S38",
        decisiveFactorKeys: ["purpose.transformative"],
        caption: "Songs of the Frontier Estate v. Author Halversson",
        era: "2000s",
        year: 2235,
        summary:
          "Halversson lifted the heroes and trail of 'Songs of the Frontier' to skewer present-day tech billionaires 'colonizing' space. The classic is a backdrop for a joke about somebody else — no comment on the book at all.",
        works: {
          original: { title: "'Songs of the Frontier'", kind: "book", caption: "A manifest-destiny cowboy epic", year: 2165 },
          accused: { title: "'Rocket Frontier'", kind: "book", caption: "The trail, aimed at tech moguls", year: 2234 },
        },
        factors: { ...F.parody, purpose: { commercial: true, transformative: false } },
        ...clean,
        registration: reg("Songs of the Frontier Estate", "TX-6-165-447", 2165),
        claim: {
          text: "Halversson cites Campbell for parody. But the target is Silicon Valley, not 'Songs of the Frontier' — the novel is borrowed to comment on the world, so it is satire and the copying is not excused.",
          citedPrecedentId: "campbell-acuff",
          citedCorrectly: false,
        },
        controllingPrecedentId: "rogers-koons",
        baselineRuling: "INFRINGES",
        flips: [
          { precedentId: "campbell-acuff", ruling: "FAIR_USE" },
          { precedentId: "rogers-koons", ruling: "INFRINGES" },
        ],
        intendedRuling: "INFRINGES",
      },

      // =====================================================================
      // D. THRESHOLD DISTRACTORS — the six DISMISS gates, rotated twice. The
      //    predicate decides before any parody analysis is reached.
      // =====================================================================
      // --- Public domain (the classic's term has expired) ---
      {
        id: "L9-S39",
        caption: "Guild of the Old Epic v. Author Renwick",
        era: "2000s",
        year: 2235,
        summary:
          "The Guild sues over Renwick's biting retelling of 'The Ashen Crown' — an epic first published nearly six centuries ago. However the retelling reads, the original's term ran out long before the Bureau opened.",
        works: {
          original: { title: "'The Ashen Crown'", kind: "book", caption: "An epic first printed c. 1660", year: 1660 },
          accused: { title: "'The Crown Unmade'", kind: "book", caption: "A modern critical retelling", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        inPublicDomain: true,
        registration: reg("Guild of the Old Epic", "TX-1-660-004", 1660),
        claim: {
          text: "The Guild demands royalties for the retelling. Under Life + 500 years, 'The Ashen Crown' fell into the public domain generations ago — anyone may retell it freely.",
        },
        controllingPrecedentId: "R-TERM",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L9-S40",
        caption: "Keepers of the Folk Saga v. Author Ibsen",
        era: "2000s",
        year: 2235,
        summary:
          "The Keepers sue over a subversive retelling of 'The Marsh-King's Bride,' a folk saga set down over five hundred years ago. Its term expired ages back; the parody question never arises.",
        works: {
          original: { title: "'The Marsh-King's Bride'", kind: "book", caption: "A folk saga set down c. 1700", year: 1700 },
          accused: { title: "'The Bride Speaks'", kind: "book", caption: "A modern feminist retelling", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        inPublicDomain: true,
        registration: reg("Keepers of the Folk Saga", "TX-1-700-118", 1700),
        claim: {
          text: "The Keepers claim the retelling infringes. The saga entered the public domain long ago — there is no copyright left to infringe, whatever the new book does.",
        },
        controllingPrecedentId: "R-TERM",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      // --- Forged / invalid registration ---
      {
        id: "L9-S41",
        caption: "Phantom Estate v. Author Cordell",
        era: "2000s",
        year: 2235,
        summary:
          "'Phantom Estate' waves a certificate for the classic 'The Locked Garden' — but the seal is wrong, the number's format never existed, and it is dated a year the Registry was shuttered.",
        works: {
          original: { title: "'The Locked Garden'", kind: "book", caption: "A classic the estate 'owns'", year: 2160 },
          accused: { title: "'The Garden Opened'", kind: "book", caption: "A critical retelling", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Phantom Estate", "TX-0-000-000", 2160, false),
        claim: {
          text: "The estate produces a certificate to prove it owns the classic — but the seal is forged and the number's format is impossible. The claim is unsupported on its face.",
        },
        controllingPrecedentId: "R-REGISTRATION",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L9-S42",
        caption: "Counterfeit Press v. Author Halloway",
        era: "2000s",
        year: 2235,
        summary:
          "Counterfeit Press asserts rights over 'The Winter Assembly' on a certificate whose serial runs to nine impossible digits and whose seal belongs to a different bureau entirely.",
        works: {
          original: { title: "'The Winter Assembly'", kind: "book", caption: "A classic society novel", year: 2158 },
          accused: { title: "'The Assembly Undone'", kind: "book", caption: "A pointed critical retelling", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        registration: reg("Counterfeit Press", "TX-99-999-9999", 2158, false),
        claim: {
          text: "Counterfeit Press insists its certificate is genuine. The serial is nine digits where three belong and the seal is another bureau's — facially invalid, so the claim collapses before any parody defense.",
        },
        controllingPrecedentId: "R-REGISTRATION",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      // --- Wrong body of law (really a trademark claim over the title) ---
      {
        id: "L9-S43",
        caption: "BrandVault Media v. Author Ferro",
        era: "2000s",
        year: 2235,
        summary:
          "BrandVault does not complain that Ferro copied its novel — it complains that Ferro's critical retelling uses a title so like its registered series name that readers might be 'confused about the source.'",
        works: {
          original: { title: "'Emberfall' (series brand)", kind: "logo", caption: "A registered franchise name", year: 2170 },
          accused: { title: "'Emberfell'", kind: "book", caption: "A retelling with a near-identical title", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        wrongBodyOfLaw: true,
        registration: reg("BrandVault Media", "—", 2170),
        claim: {
          text: "BrandVault says the similar title will 'confuse our readers and dilute our brand.' That is a trademark grievance about a name, not a copyright claim about copied expression — wrong body of law.",
        },
        controllingPrecedentId: "R-VENUE",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L9-S44",
        caption: "House of Marque v. Author Prentice",
        era: "2000s",
        year: 2235,
        summary:
          "House of Marque objects that Prentice's parody novel puts its trademarked publisher's-colophon on the cover as a joke — a complaint about a logo used as a mark, not about any copied writing.",
        works: {
          original: { title: "The Marque Colophon", kind: "logo", caption: "A registered publisher's emblem", year: 2172 },
          accused: { title: "'The Marque Mocked'", kind: "book", caption: "A parody flashing the colophon", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        wrongBodyOfLaw: true,
        registration: reg("House of Marque", "—", 2172),
        claim: {
          text: "House of Marque says the parody misuses its emblem and confuses buyers about who published it. That is a trademark question about a source-identifying mark — this Bureau hears copyright only.",
        },
        controllingPrecedentId: "R-VENUE",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      // --- Not copyrightable (bare premise / historical facts) ---
      {
        id: "L9-S45",
        caption: "Author Sterne v. Author Quill",
        era: "2000s",
        year: 2235,
        summary:
          "Sterne sues Quill over the bare idea of 'a classic retold from the villain's side' — the premise, not any of Sterne's actual words, scenes, or characters. Quill's book shares only the concept.",
        works: {
          original: { title: "'Villain's Turn' (the concept)", kind: "book", caption: "The idea of a villain's-eye retelling", year: 2230 },
          accused: { title: "'The Other Side'", kind: "book", caption: "A different book, same premise", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        copyrightable: false,
        registration: reg("A. Sterne", "TX-8-230-441", 2230),
        claim: {
          text: "Sterne claims to own the very idea of retelling a classic from the villain's perspective. Copyright never protects an idea or premise — only the expression, which Quill did not copy.",
        },
        controllingPrecedentId: "baker-selden",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L9-S46",
        caption: "Heritage Chronicle v. Author Bex",
        era: "2000s",
        year: 2235,
        summary:
          "Heritage Chronicle sues over Bex's critical novel about a real historical massacre, claiming Bex 'took our facts.' The events themselves are history — no one authored them.",
        works: {
          original: { title: "'The Chronicle'", kind: "book", caption: "A record of real historical events", year: 2175 },
          accused: { title: "'What the Chronicle Left Out'", kind: "book", caption: "A critical novel of the same events", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        copyrightable: false,
        registration: reg("Heritage Chronicle", "TX-8-175-902", 2175),
        claim: {
          text: "The Chronicle says the novel stole the historical facts it reported. Facts are discovered, not authored — the dates, names, and events belong to no one, so there is nothing protectable to have taken.",
        },
        controllingPrecedentId: "feist-rural",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      // --- Broken ownership (wrong plaintiff / chain of title severed) ---
      {
        id: "L9-S47",
        caption: "Estranged Heir v. Author Voss",
        era: "2000s",
        year: 2235,
        summary:
          "A cousin sues over a critical retelling of 'The Amber Room,' but the author assigned every right in the novel to a foundation decades ago. The cousin never owned the copyright at all.",
        works: {
          original: { title: "'The Amber Room'", kind: "book", caption: "A classic assigned away long ago", year: 2156 },
          accused: { title: "'The Room Reopened'", kind: "book", caption: "A critical retelling", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        ownershipValid: false,
        registration: reg("Amber Room Foundation", "TX-6-156-330", 2156),
        claim: {
          text: "The cousin sues as 'the family's heir,' but the certificate names the Foundation to which the author assigned all rights. The chain of title runs to the Foundation — the cousin has no standing.",
        },
        controllingPrecedentId: "R-OWNERSHIP",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L9-S48",
        caption: "Ghostwriter's Agent v. Author Lindqvist",
        era: "2000s",
        year: 2235,
        summary:
          "An agent sues over a parody of 'The Silent Coast,' claiming to represent the author — but the novel was written for hire and the studio, named on the certificate, owns it. The agent holds nothing to sue on.",
        works: {
          original: { title: "'The Silent Coast'", kind: "book", caption: "A work made for hire", year: 2161 },
          accused: { title: "'The Coast Answers Back'", kind: "book", caption: "A critical retelling", year: 2234 },
        },
        factors: F.parody,
        ...clean,
        ownershipValid: false,
        registration: reg("Tidewater Studio (work made for hire)", "TX-6-161-774", 2161),
        claim: {
          text: "The agent sues on the author's behalf. But 'The Silent Coast' was a work made for hire — the studio owns it, as the certificate shows. The agent's client never held the right, so the claim fails for want of ownership.",
        },
        controllingPrecedentId: "R-OWNERSHIP",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      // --- Accused predates the 'original' (independent creation) ---
      {
        id: "L9-S49",
        caption: "Latecomer Press v. Author Ferrante",
        era: "2000s",
        year: 2235,
        summary:
          "Latecomer accuses Ferrante of parodying its 'The Glass Orchard' — but Ferrante's novel was published and registered six years before Latecomer's book existed. She could not have copied what did not yet exist.",
        works: {
          original: { title: "'The Glass Orchard'", kind: "book", caption: "Registered 2230 — the later work", year: 2230 },
          accused: { title: "'The Orchard's Ghost'", kind: "book", caption: "Published 2224 — earlier", year: 2224 },
        },
        factors: F.parody,
        ...clean,
        accusedPredatesOriginal: true,
        registration: reg("Latecomer Press", "TX-8-230-556", 2230),
        claim: {
          text: "Latecomer says Ferrante's book mocks its classic. But Ferrante's novel predates Latecomer's by six years — there was nothing to copy. Independent creation, and no infringement is possible.",
        },
        controllingPrecedentId: "R-INDEPENDENT",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
      {
        id: "L9-S50",
        caption: "Johnny-Come-Lately Books v. Author Adeyemi",
        era: "2000s",
        year: 2235,
        summary:
          "The publisher claims Adeyemi's acclaimed retelling copied its 'Harvest Moon' — yet Adeyemi's manuscript was registered years before 'Harvest Moon' was written. The accusation runs backwards in time.",
        works: {
          original: { title: "'Harvest Moon'", kind: "book", caption: "Registered 2231 — the later work", year: 2231 },
          accused: { title: "'The Reaper's Daughter'", kind: "book", caption: "Registered 2223 — earlier", year: 2223 },
        },
        factors: F.parody,
        ...clean,
        accusedPredatesOriginal: true,
        registration: reg("Johnny-Come-Lately Books", "TX-8-231-118", 2231),
        claim: {
          text: "The publisher insists the retelling stole from 'Harvest Moon.' Adeyemi's book came first by years — copying is impossible as a matter of chronology. Independent creation, dismissed.",
        },
        controllingPrecedentId: "R-INDEPENDENT",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
      },
    ],

    boss: {
      id: "L9-BOSS",
      decisiveFactorKeys: ["purpose.transformative"],
      caption: "SunTrust Bank v. Houghton Mifflin",
      era: "2000s",
      year: 2235,
      summary:
        "The estate of a beloved epic, 'Gone with the Gale,' has won an injunction blocking a new novel that retells its plantation romance from an enslaved woman's view — exposing the original's tender picture of slavery. The publisher claims transformative parody and calls the injunction an unconstitutional gag.",
      works: {
        original: { title: "'Gone with the Gale'", kind: "book", caption: "A beloved antebellum epic", year: 2160 },
        accused: { title: "'The Gale Done Gone'", kind: "book", caption: "The same saga, told by the enslaved", year: 2235 },
      },
      factors: F.parody,
      ...clean,
      registration: reg("Estate of M. Marchpane", "TX-6-160-004", 2160),
      claim: {
        text: "The estate stresses the new novel copies its characters, its scenes, and its plot, and is sold for profit — surely that, plus the standing injunction, defeats any fair-use claim?",
        citedPrecedentId: PID,
        citedCorrectly: true,
      },
      controllingPrecedentId: PID,
      baselineRuling: "INFRINGES",
      flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
      intendedRuling: "FAIR_USE",
      isBoss: true,
      epilogue: {
        realCase: "SunTrust Bank v. Houghton Mifflin Co. (2001)",
        text: "The Mitchell estate got an injunction halting 'The Wind Done Gone,' Alice Randall's retelling of 'Gone with the Wind' from an enslaved woman's perspective. The Eleventh Circuit vacated it: a book-length parody that criticizes the original's romanticized view of slavery is transformative fair use, and the gag order was an unconstitutional prior restraint. The case settled, with a donation to Morehouse College — and confirmed that a whole novel, sold commercially, can be a parody.",
      },
    },
  },
};

export default suntrustHoughton;
