/**
 * MASTER — The Work-for-Hire Rule (boss: Community for Creative Non-Violence v. Reid, 1989).
 *
 * Doctrine taught: paying for a commissioned work does NOT make you its owner. An
 * independent contractor keeps the copyright unless there is a *signed* work-for-hire
 * agreement (or a true employment relationship, judged by common-law agency factors).
 * So a hirer who sues over "the work we paid for," without that agreement, does not own
 * it — the claim fails. DISMISS.
 *
 * Skeleton design (docs/CASE_FACTORY.md §5; the grader ignores all prose):
 *   - On-doctrine flip  → baselineRuling INFRINGES, flips [ccnv-reid → DISMISS] (the
 *     hirer assumes it owns what it paid for; the rule reveals the contractor owns).
 *   - Counter-example   → a true salaried employee's work, within the scope of
 *     employment, really is owned by the employer → straight INFRINGES, no flip.
 *   - Threshold distractors rotate the six DISMISS gates (venue, term, copyrightable,
 *     independence, chain-of-title, forged seal).
 *   - Mis-citation / narrowing callbacks: ccnv-reid narrows the baseline Ownership Rule.
 *
 * Self-contained: references existing rules by string id only (no value-import of
 * precedents.ts / levels.ts — that would form an init cycle via the registry).
 */

import type { Case, MasterModule, Precedent } from "../authoring";
import { clean, F, reg } from "../authoring";

// ---------------------------------------------------------------------------
// The Rulebook page this level canonizes.
// ---------------------------------------------------------------------------
const precedent: Precedent = {
  id: "ccnv-reid",
  title: "The Work-for-Hire Rule",
  era: "1990s",
  baseline: false,
  plainText:
    "Paying for a commissioned work does not make you its owner. An independent contractor keeps the copyright unless there is a signed work-for-hire agreement. A hirer who sues without one does not own the work — DISMISS.",
  authenticText:
    "Copyright in a commissioned work vests in the creator unless (a) the creator was an employee acting within the scope of employment — judged by common-law agency factors such as the right to control the manner and means, provision of benefits, and tax treatment — or (b) the parties signed a written work-for-hire agreement covering one of the nine statutory categories. Payment alone conveys no copyright. 17 U.S.C. §§ 101, 201(b).",
  realCase: "Community for Creative Non-Violence v. Reid (1989)",
  year: 1989,
  realQuote:
    "In determining whether a hired party is an employee … we consider the hiring party's right to control the manner and means by which the product is accomplished. — Marshall, J.",
  narrows: ["R-OWNERSHIP"],
};

// ---------------------------------------------------------------------------
// Reusable skeletons (the machine-checked answer key). Typed so the string
// literals are contextual to Ruling, not widened to `string`.
// ---------------------------------------------------------------------------

/** Hirer overreach: looks like INFRINGES, flips to DISMISS once the rule is in force. */
const FLIP: Pick<Case, "baselineRuling" | "flips" | "intendedRuling" | "controllingPrecedentId"> = {
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "ccnv-reid", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
  controllingPrecedentId: "ccnv-reid",
};

/** Employer really owns (employee within scope, or a signed WFH agreement): INFRINGES. */
const EMPLOYEE: Pick<Case, "baselineRuling" | "intendedRuling" | "controllingPrecedentId"> = {
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
  controllingPrecedentId: "ccnv-reid",
};

// Merits cases are a clean ownership fight — the fair-use factors don't decide them,
// so every drill carries a neutral "straight copying" factor set and no decisiveFactorKeys.
const flipBase = { factors: F.infringing, ...clean, ...FLIP };
const employeeBase = { factors: F.infringing, ...clean, ...EMPLOYEE };

const ERA = "1990s" as const;

// ===========================================================================
// The drill pool (50) — chrono index 1, diegetic filings ≈ 2234.
// ===========================================================================
const synopses: Case[] = [
  // -------------------------------------------------------------------------
  // A. ON-DOCTRINE FLIPS — a commissioner sues over "the work we paid for."
  // Independent contractor, no signed work-for-hire agreement → the creator
  // owns → the hirer's claim fails. INFRINGES → DISMISS on ccnv-reid.
  // -------------------------------------------------------------------------
  {
    ...flipBase,
    id: "L7-S01",
    caption: "Harborlight Coalition v. Sculptor Reddick",
    era: ERA,
    year: 2234,
    summary:
      "A homelessness charity commissioned a steam-grate sculpture for a fundraiser, paying Reddick a flat fee with no paperwork. When it tried to send the piece on a national tour, Reddick refused, and the charity sued to establish it owns the work it bankrolled.",
    works: {
      original: { title: "'Winter Vigil'", kind: "sculpture", caption: "Commissioned sculpture, cast 2233", year: 2233 },
      accused: { title: "The touring cast", kind: "sculpture", caption: "The same sculpture, held back by its maker", year: 2234 },
    },
    registration: reg("Harborlight Coalition", "VA-2-233-410", 2233),
    claim: { text: "Harborlight insists that because it 'paid for every bolt and dime,' the sculpture is its property to tour as it pleases." },
  },
  {
    ...flipBase,
    id: "L7-S02",
    caption: "CivicWarmth v. Muralist Coyle",
    era: ERA,
    year: 2234,
    summary:
      "CivicWarmth hired freelance muralist Coyle to paint a plaza wall for a flat fee, no contract. Coyle later sold a run of signed prints of the mural, and the nonprofit sued, claiming it owns the image outright.",
    works: {
      original: { title: "'Neighbors' (mural)", kind: "photo", caption: "Commissioned plaza mural, 2232", year: 2232 },
      accused: { title: "'Neighbors' prints", kind: "photo", caption: "Signed prints sold by the muralist", year: 2234 },
    },
    registration: reg("CivicWarmth", "VA-2-232-118", 2232),
    claim: { text: "CivicWarmth argues it 'commissioned and funded' the mural, so every reproduction 'belongs to the community,' not the painter." },
  },
  {
    ...flipBase,
    id: "L7-S03",
    caption: "BrightBloc v. Developer Nagle",
    era: ERA,
    year: 2234,
    summary:
      "BrightBloc paid freelance developer Nagle to build a donations module, invoicing hourly with no written assignment. Nagle reused the same module for another client, and BrightBloc sued, saying it owns 'all code we paid to write.'",
    works: {
      original: { title: "GiveFlow module", kind: "code", caption: "Freelance-built donations module", year: 2233 },
      accused: { title: "GiveFlow (reused)", kind: "code", caption: "The same module resold to another client", year: 2234 },
    },
    registration: reg("BrightBloc", "TX-8-233-902", 2233),
    claim: { text: "BrightBloc claims that 'if we footed the invoice, we own the source' — even without a line of it assigned in writing." },
  },
  {
    ...flipBase,
    id: "L7-S04",
    caption: "StageCraft Rep v. Composer Wray",
    era: ERA,
    year: 2234,
    summary:
      "A repertory theater commissioned an original score from freelancer Wray for one production, paying a lump sum. Wray licensed the overture to a film months later, and the theater sued to stop it, asserting the music is theirs.",
    works: {
      original: { title: "'Ashfall' (score)", kind: "album", caption: "Commissioned theatrical score, 2233", year: 2233 },
      accused: { title: "'Ashfall' overture", kind: "album", caption: "The theme licensed elsewhere by its composer", year: 2234 },
    },
    registration: reg("StageCraft Rep", "PA-3-233-771", 2233),
    claim: { text: "StageCraft says the score was 'written on our stage, for our show, on our dime,' so Wray had no music left to license." },
  },
  {
    ...flipBase,
    id: "L7-S05",
    caption: "LumenCharity v. Illustrator Pell",
    era: ERA,
    year: 2234,
    summary:
      "LumenCharity commissioned a freelance illustrator to draw a picture-book about its cause, paying per page and signing nothing. When Pell exhibited and sold the original paintings, the charity sued, claiming it owns the artwork.",
    works: {
      original: { title: "'The Long Walk Home'", kind: "book", caption: "Commissioned picture-book art, 2232", year: 2232 },
      accused: { title: "Gallery originals", kind: "photo", caption: "The original paintings, sold by the artist", year: 2234 },
    },
    registration: reg("LumenCharity", "VA-2-232-556", 2232),
    claim: { text: "Lumen argues the paintings are 'work we ordered and paid for,' so hanging them for sale is theft of its property." },
  },
  {
    ...flipBase,
    id: "L7-S06",
    caption: "NorthWind Aid v. Photographer Ives",
    era: ERA,
    year: 2234,
    summary:
      "NorthWind Aid hired freelance photographer Ives for a day rate to shoot a relief campaign, no contract terms beyond the fee. Ives relicensed the strongest frames to a magazine, and the NGO sued, insisting the photos are its property.",
    works: {
      original: { title: "'Dry Season'", kind: "photo", caption: "Campaign photographs, shot 2233", year: 2233 },
      accused: { title: "Magazine spread", kind: "photo", caption: "The same frames, relicensed by the shooter", year: 2234 },
    },
    registration: reg("NorthWind Aid", "VA-2-233-640", 2233),
    claim: { text: "NorthWind says a 'paid photo shoot' makes every negative theirs, so Ives had nothing to relicense." },
  },
  {
    ...flipBase,
    id: "L7-S07",
    caption: "Beacon Trust v. Sculptor Lund",
    era: ERA,
    year: 2234,
    summary:
      "Beacon Trust commissioned Lund to build a memorial for its courtyard, paying a single fee with no ownership terms. When the trust announced plans to cast reproductions for sale, Lund objected, and the trust sued to confirm the design is its own.",
    works: {
      original: { title: "'The Watchers'", kind: "sculpture", caption: "Commissioned memorial, installed 2231", year: 2231 },
      accused: { title: "Replica edition", kind: "sculpture", caption: "Reproductions the trust means to sell", year: 2234 },
    },
    registration: reg("Beacon Trust", "VA-2-231-004", 2231),
    claim: { text: "The trust maintains that 'a monument we paid to raise is ours to copy,' with or without the sculptor's blessing." },
  },
  {
    ...flipBase,
    id: "L7-S08",
    caption: "TerraGallery v. Illustrator Ohl",
    era: ERA,
    year: 2234,
    summary:
      "TerraGallery commissioned Ohl to paint an exhibit backdrop for a flat fee, no written assignment. Ohl posted the artwork online and sold prints; the gallery sued, claiming the image is part of the show it owns.",
    works: {
      original: { title: "'Tidewrack' backdrop", kind: "photo", caption: "Commissioned exhibit backdrop, 2233", year: 2233 },
      accused: { title: "'Tidewrack' prints", kind: "photo", caption: "Prints sold by the illustrator", year: 2234 },
    },
    registration: reg("TerraGallery", "VA-2-233-220", 2233),
    claim: { text: "TerraGallery insists that once it 'bought the backdrop,' the painter kept no right to sell copies of it." },
  },
  {
    ...flipBase,
    id: "L7-S09",
    caption: "ReliefWorks v. Filmmaker Roon",
    era: ERA,
    year: 2234,
    summary:
      "ReliefWorks paid freelance filmmaker Roon to cut a promotional documentary, invoicing the project with no rights clause. Roon entered the film in festivals under her own name and licensed clips; the nonprofit sued, claiming ownership.",
    works: {
      original: { title: "'After the Flood'", kind: "film", caption: "Commissioned documentary, 2233", year: 2233 },
      accused: { title: "Festival cut", kind: "film", caption: "The film circulated by its director", year: 2234 },
    },
    registration: reg("ReliefWorks", "PA-3-233-118", 2233),
    claim: { text: "ReliefWorks argues the documentary is 'our story, funded by us,' so Roon's festival run is trafficking in its property." },
  },
  {
    ...flipBase,
    id: "L7-S10",
    caption: "CloudMuni v. Coder Sten",
    era: ERA,
    year: 2234,
    summary:
      "A city agency, CloudMuni, hired freelancer Sten to build a permit-lookup site under a purchase order that said nothing about copyright. Sten reused the codebase for a neighboring town, and the agency sued to claim the software.",
    works: {
      original: { title: "PermitFinder", kind: "code", caption: "Freelance-built municipal site, 2233", year: 2233 },
      accused: { title: "PermitFinder (ported)", kind: "code", caption: "The codebase reused for another town", year: 2234 },
    },
    registration: reg("CloudMuni", "TX-8-233-330", 2233),
    claim: { text: "CloudMuni says a 'city purchase order' conveyed the whole codebase, so Sten had no right to carry it next door." },
  },
  {
    ...flipBase,
    id: "L7-S11",
    caption: "FoodShare League v. Songwriter Alder",
    era: ERA,
    year: 2234,
    summary:
      "FoodShare League commissioned a charity anthem from songwriter Alder, paying a one-time fee. Alder later recorded the song for his own album, and the league sued, claiming the anthem belongs to it.",
    works: {
      original: { title: "'One Table'", kind: "album", caption: "Commissioned charity anthem, 2232", year: 2232 },
      accused: { title: "'One Table' (album cut)", kind: "album", caption: "The songwriter's own recording", year: 2234 },
    },
    registration: reg("FoodShare League", "PA-3-232-901", 2232),
    claim: { text: "The league insists that because it 'ordered and paid for the anthem,' Alder cannot put his own song on his own record." },
  },
  {
    ...flipBase,
    id: "L7-S12",
    caption: "OpenPlaza v. Photographer Faison",
    era: ERA,
    year: 2234,
    summary:
      "OpenPlaza paid Faison a day rate to photograph its street festival, with no written terms. Faison sold the pictures through a stock library, and the organizer sued, claiming the images as its own.",
    works: {
      original: { title: "'Festival Light'", kind: "photo", caption: "Event photographs, 2233", year: 2233 },
      accused: { title: "Stock listing", kind: "photo", caption: "The photos sold as stock by the shooter", year: 2234 },
    },
    registration: reg("OpenPlaza", "VA-2-233-778", 2233),
    claim: { text: "OpenPlaza argues a 'paid shoot at our event' makes the archive theirs, so the stock sales are piracy." },
  },
  {
    ...flipBase,
    id: "L7-S13",
    caption: "WarmHearth v. Sculptor Merrow",
    era: ERA,
    year: 2234,
    summary:
      "WarmHearth commissioned Merrow to install a lobby sculpture for a flat fee, signing nothing. Merrow lent the piece to a biennial without asking, and the nonprofit sued, claiming it owns the work and controls where it goes.",
    works: {
      original: { title: "'Hearthstone'", kind: "sculpture", caption: "Commissioned lobby sculpture, 2232", year: 2232 },
      accused: { title: "Biennial loan", kind: "sculpture", caption: "The sculpture lent out by its maker", year: 2234 },
    },
    registration: reg("WarmHearth", "VA-2-232-660", 2232),
    claim: { text: "WarmHearth says the sculpture 'sits in our lobby because we bought it,' so only it may decide the piece travels." },
  },
  {
    ...flipBase,
    id: "L7-S14",
    caption: "PublicGood Fund v. Ghostwriter Quill",
    era: ERA,
    year: 2234,
    summary:
      "The PublicGood Fund paid freelance ghostwriter Quill to draft its founder's memoir, with no assignment of rights. When Quill blocked a cheap reprint edition, the fund sued, claiming it owns the manuscript it commissioned.",
    works: {
      original: { title: "'A Life in Service'", kind: "book", caption: "Ghostwritten memoir manuscript, 2233", year: 2233 },
      accused: { title: "Blocked reprint", kind: "book", caption: "A reprint the writer refused to license", year: 2234 },
    },
    registration: reg("PublicGood Fund", "TX-8-233-114", 2233),
    claim: { text: "The fund argues it 'hired the pen and owns the page,' so Quill cannot gate a reprint of the founder's own story." },
  },
  {
    ...flipBase,
    id: "L7-S15",
    caption: "UrbanCanvas v. Illustrator Okafor",
    era: ERA,
    year: 2234,
    summary:
      "UrbanCanvas commissioned a poster series from freelancer Okafor for a flat fee, no contract. Okafor reprinted the posters for a solo show, and the group sued, claiming the artwork is its property.",
    works: {
      original: { title: "'City in Bloom' series", kind: "photo", caption: "Commissioned poster series, 2233", year: 2233 },
      accused: { title: "Solo-show reprints", kind: "photo", caption: "The posters reprinted by the artist", year: 2234 },
    },
    registration: reg("UrbanCanvas", "VA-2-233-882", 2233),
    claim: { text: "UrbanCanvas says a 'commissioned series, paid in full' left the illustrator no posters to reprint." },
  },
  {
    ...flipBase,
    id: "L7-S16",
    caption: "ShelterWorks v. Developer Ramos",
    era: ERA,
    year: 2234,
    summary:
      "ShelterWorks paid freelance developer Ramos to build an intake app, invoicing by milestone with no rights clause. Ramos adapted the app for a second nonprofit, and ShelterWorks sued, claiming it owns the software.",
    works: {
      original: { title: "IntakeDesk", kind: "code", caption: "Freelance-built intake app, 2233", year: 2233 },
      accused: { title: "IntakeDesk (adapted)", kind: "code", caption: "The app reworked for another client", year: 2234 },
    },
    registration: reg("ShelterWorks", "TX-8-233-556", 2233),
    claim: { text: "ShelterWorks argues that 'we paid the milestones, we own the build,' so Ramos had no code to reuse." },
  },
  {
    ...flipBase,
    id: "L7-S17",
    caption: "HomeFront Alliance v. Composer Teal",
    era: ERA,
    year: 2234,
    summary:
      "HomeFront Alliance commissioned a short jingle from Teal for a fixed fee, no paperwork. Teal relicensed the melody to a radio ad, and the alliance sued, claiming the tune is its own.",
    works: {
      original: { title: "'Come Home' jingle", kind: "album", caption: "Commissioned jingle, 2233", year: 2233 },
      accused: { title: "'Come Home' (ad cut)", kind: "album", caption: "The melody relicensed by its writer", year: 2234 },
    },
    registration: reg("HomeFront Alliance", "PA-3-233-441", 2233),
    claim: { text: "HomeFront says the jingle was 'ordered, delivered, and paid,' so Teal kept nothing to relicense." },
  },
  {
    ...flipBase,
    id: "L7-S18",
    caption: "GreenLadder Trust v. Photographer Voss",
    era: ERA,
    year: 2234,
    summary:
      "GreenLadder Trust hired Voss for a day rate to shoot its annual-report photos, no written terms. Voss sold prints of the best shots, and the trust sued, claiming the images as its own.",
    works: {
      original: { title: "'Groundwork'", kind: "photo", caption: "Annual-report photographs, 2233", year: 2233 },
      accused: { title: "Print sale", kind: "photo", caption: "Prints sold by the photographer", year: 2234 },
    },
    registration: reg("GreenLadder Trust", "VA-2-233-990", 2233),
    claim: { text: "GreenLadder argues that 'photos we paid for are photos we own,' so Voss's prints are its property resold." },
  },
  {
    ...flipBase,
    id: "L7-S19",
    caption: "CivicMuse v. Sculptor Hale",
    era: ERA,
    year: 2234,
    summary:
      "CivicMuse commissioned Hale to build a fountain sculpture for a flat fee, with no ownership clause. When it moved to cast miniature replicas for a gift shop, Hale objected, and the org sued to confirm the design is its own.",
    works: {
      original: { title: "'Rill'", kind: "sculpture", caption: "Commissioned fountain sculpture, 2231", year: 2231 },
      accused: { title: "Gift-shop replicas", kind: "sculpture", caption: "Miniatures the org means to sell", year: 2234 },
    },
    registration: reg("CivicMuse", "VA-2-231-770", 2231),
    claim: { text: "CivicMuse insists a 'fountain we commissioned and paid for' is its to shrink, cast, and sell at will." },
  },
  {
    ...flipBase,
    id: "L7-S20",
    caption: "LanternAid v. Filmmaker Sarto",
    era: ERA,
    year: 2234,
    summary:
      "LanternAid paid freelancer Sarto to produce a recruitment film, invoicing the shoot with no rights terms. Sarto licensed the footage to a documentary, and the nonprofit sued, claiming it owns the film.",
    works: {
      original: { title: "'Join Us'", kind: "film", caption: "Commissioned recruitment film, 2233", year: 2233 },
      accused: { title: "Licensed footage", kind: "film", caption: "The footage licensed on by its maker", year: 2234 },
    },
    registration: reg("LanternAid", "PA-3-233-220", 2233),
    claim: { text: "LanternAid argues 'we produced it, we paid for it, we own it,' so Sarto's licensing is a sale of its property." },
  },
  {
    ...flipBase,
    id: "L7-S21",
    caption: "Almsworth Trust v. Illustrator Bex",
    era: ERA,
    year: 2234,
    summary:
      "Almsworth Trust commissioned gala-program illustrations from Bex for a flat fee, no contract. Bex reprinted the drawings in a personal portfolio book, and the trust sued, claiming the art is its own.",
    works: {
      original: { title: "Gala program art", kind: "book", caption: "Commissioned program illustrations, 2233", year: 2233 },
      accused: { title: "Portfolio reprint", kind: "book", caption: "The drawings reprinted by the artist", year: 2234 },
    },
    registration: reg("Almsworth Trust", "VA-2-233-114", 2233),
    claim: { text: "Almsworth says the illustrations were 'made for our gala on our budget,' so Bex may not reprint them anywhere." },
  },
  {
    ...flipBase,
    id: "L7-S22",
    caption: "MetroShelter v. Developer Cardno",
    era: ERA,
    year: 2234,
    summary:
      "MetroShelter paid freelance developer Cardno to build a bed-availability tracker, invoicing hourly with no assignment. Cardno resold the tracker to another shelter network, and MetroShelter sued, claiming the code.",
    works: {
      original: { title: "BedCount", kind: "code", caption: "Freelance-built availability tracker, 2233", year: 2233 },
      accused: { title: "BedCount (resold)", kind: "code", caption: "The tracker sold to another network", year: 2234 },
    },
    registration: reg("MetroShelter", "TX-8-233-778", 2233),
    claim: { text: "MetroShelter argues that 'we paid the hours, the app is ours,' so Cardno had nothing to sell." },
  },
  {
    ...flipBase,
    id: "L7-S23",
    caption: "Riverkeep Alliance v. Photographer Ng",
    era: ERA,
    year: 2234,
    summary:
      "Riverkeep Alliance hired Ng for a flat fee to shoot wildlife for its outreach, no written terms. Ng relicensed the images to a nature magazine, and the alliance sued, claiming the photos as its own.",
    works: {
      original: { title: "'Riverlight'", kind: "photo", caption: "Outreach wildlife photographs, 2233", year: 2233 },
      accused: { title: "Magazine license", kind: "photo", caption: "The images relicensed by the shooter", year: 2234 },
    },
    registration: reg("Riverkeep Alliance", "VA-2-233-332", 2233),
    claim: { text: "Riverkeep argues a 'paid nature shoot' hands it the negatives, so Ng's magazine license sells its property." },
  },
  {
    ...flipBase,
    id: "L7-S24",
    caption: "Harmony Aid v. Songwriter Okoye",
    era: ERA,
    year: 2234,
    summary:
      "Harmony Aid commissioned a benefit single from Okoye for a one-time fee, no paperwork. Okoye re-released the song on a streaming label, and the charity sued, claiming the recording belongs to it.",
    works: {
      original: { title: "'Rise Together'", kind: "album", caption: "Commissioned benefit single, 2232", year: 2232 },
      accused: { title: "'Rise Together' (re-release)", kind: "album", caption: "The single re-released by its writer", year: 2234 },
    },
    registration: reg("Harmony Aid", "PA-3-232-556", 2232),
    claim: { text: "Harmony Aid says the single was 'ours the moment we paid,' so Okoye's re-release is theft of its recording." },
  },
  {
    ...flipBase,
    id: "L7-S25",
    caption: "Solace Foundation v. Sculptor Frei",
    era: ERA,
    year: 2234,
    summary:
      "Solace Foundation commissioned Frei to carve a garden sculpture for a flat fee, no ownership terms. When it began casting bronze replicas for donors, Frei objected, and the foundation sued to confirm the design is its own.",
    works: {
      original: { title: "'Stillwater'", kind: "sculpture", caption: "Commissioned garden sculpture, 2231", year: 2231 },
      accused: { title: "Donor replicas", kind: "sculpture", caption: "Bronze casts made for donors", year: 2234 },
    },
    registration: reg("Solace Foundation", "VA-2-231-118", 2231),
    claim: { text: "Solace maintains that 'a sculpture we paid to carve is ours to cast,' Frei's objections notwithstanding." },
  },
  {
    ...flipBase,
    id: "L7-S26",
    caption: "BrightPath Coalition v. Illustrator Marsh",
    era: ERA,
    year: 2234,
    summary:
      "BrightPath Coalition commissioned campaign artwork from Marsh for a flat fee, signing nothing. Marsh sold the original panels at auction, and the coalition sued, claiming the art is its property.",
    works: {
      original: { title: "'Forward' panels", kind: "photo", caption: "Commissioned campaign artwork, 2233", year: 2233 },
      accused: { title: "Auction lots", kind: "photo", caption: "The original panels sold by the artist", year: 2234 },
    },
    registration: reg("BrightPath Coalition", "VA-2-233-004", 2233),
    claim: { text: "BrightPath argues the panels are 'commissioned property, paid in full,' so Marsh had no right to auction them." },
  },
  {
    ...flipBase,
    id: "L7-S27",
    caption: "GiveGrid v. Developer Otto",
    era: ERA,
    year: 2234,
    summary:
      "GiveGrid paid freelance developer Otto to build a fundraising widget, invoicing the project with no rights clause. Otto packaged the widget as a paid plugin, and GiveGrid sued, claiming it owns the code.",
    works: {
      original: { title: "PledgeWidget", kind: "code", caption: "Freelance-built fundraising widget, 2233", year: 2233 },
      accused: { title: "PledgeWidget Pro", kind: "code", caption: "The widget sold as a plugin by its author", year: 2234 },
    },
    registration: reg("GiveGrid", "TX-8-233-908", 2233),
    claim: { text: "GiveGrid says a 'widget we commissioned and paid for' can't be turned around and sold as someone else's plugin." },
  },

  // -------------------------------------------------------------------------
  // B. COUNTER-EXAMPLES — a true salaried employee's work, within the scope of
  // employment, really is owned by the employer. A third party copies it →
  // the employer's claim is valid → straight INFRINGES (no flip).
  // -------------------------------------------------------------------------
  {
    ...employeeBase,
    id: "L7-S28",
    caption: "Ironline Software v. ScrapeHouse",
    era: ERA,
    year: 2234,
    summary:
      "Ironline's salaried engineers wrote its search engine on the payroll — benefits, withholding, company laptops, ordinary duties. ScrapeHouse lifted the engine wholesale and shipped it as its own.",
    works: {
      original: { title: "Ironline Engine", kind: "code", caption: "Built in-house by salaried staff, 2232", year: 2232 },
      accused: { title: "ScrapeHouse Engine", kind: "code", caption: "A wholesale copy shipped for profit", year: 2234 },
    },
    registration: reg("Ironline Software", "TX-8-232-118", 2232),
    claim: { text: "Ironline's engineers were salaried employees writing within their jobs, so Ironline owns the engine — and ScrapeHouse copied it verbatim." },
  },
  {
    ...employeeBase,
    id: "L7-S29",
    caption: "Northgate Records v. RipStream",
    era: ERA,
    year: 2234,
    summary:
      "Northgate's staff producers, on salary with benefits, cut a master recording as part of their regular duties. RipStream re-uploaded the master to a paid feed without a license.",
    works: {
      original: { title: "'Long Player'", kind: "album", caption: "Cut by salaried in-house producers, 2233", year: 2233 },
      accused: { title: "'Long Player' (re-up)", kind: "album", caption: "The master re-uploaded for pay", year: 2234 },
    },
    registration: reg("Northgate Records", "SR-2-233-441", 2233),
    claim: { text: "The producers were employees making the master within the scope of their jobs, so Northgate owns it — and RipStream's feed copies it outright." },
  },
  {
    ...employeeBase,
    id: "L7-S30",
    caption: "Meridian Press v. GrabAsset",
    era: ERA,
    year: 2234,
    summary:
      "Meridian's staff photojournalists, salaried and on assignment, shot a photo essay for the paper. GrabAsset scraped the images and sold them through a bargain stock site.",
    works: {
      original: { title: "'City at Dusk'", kind: "photo", caption: "Shot by salaried staff on assignment, 2233", year: 2233 },
      accused: { title: "Bargain stock listing", kind: "photo", caption: "The essay scraped and resold", year: 2234 },
    },
    registration: reg("Meridian Press", "VA-2-233-556", 2233),
    claim: { text: "The photographers were employees shooting within their duties, so Meridian owns the essay — and GrabAsset copied it to sell." },
  },
  {
    ...employeeBase,
    id: "L7-S31",
    caption: "Cascade Animation v. CloneWorks",
    era: ERA,
    year: 2234,
    summary:
      "Cascade's in-house animators, salaried with benefits, produced a short film as their studio work. CloneWorks bootlegged the short and monetized it on a rival platform.",
    works: {
      original: { title: "'Paper Kites'", kind: "film", caption: "Made by salaried in-house animators, 2232", year: 2232 },
      accused: { title: "'Paper Kites' (bootleg)", kind: "film", caption: "A monetized bootleg copy", year: 2234 },
    },
    registration: reg("Cascade Animation", "PA-3-232-778", 2232),
    claim: { text: "The animators were employees working within the studio's scope, so Cascade owns the short — and CloneWorks copied it whole." },
  },
  {
    ...employeeBase,
    id: "L7-S32",
    caption: "Quillmark Publishing v. BootDock",
    era: ERA,
    year: 2234,
    summary:
      "Quillmark's staff writers, salaried and on the clock, authored a field guide as their assigned work. BootDock reprinted the guide under a new cover and sold it.",
    works: {
      original: { title: "'The Coastal Field Guide'", kind: "book", caption: "Written by salaried staff, 2233", year: 2233 },
      accused: { title: "Rebound reprint", kind: "book", caption: "The guide reprinted and sold", year: 2234 },
    },
    registration: reg("Quillmark Publishing", "TX-8-233-336", 2233),
    claim: { text: "The writers were employees authoring within their jobs, so Quillmark owns the guide — and BootDock reprinted it verbatim." },
  },
  {
    ...employeeBase,
    id: "L7-S33",
    caption: "DeepCurrent Labs v. Copycat Collective",
    era: ERA,
    year: 2234,
    summary:
      "DeepCurrent's salaried developers built an analytics library within their ordinary duties. Copycat Collective forked the library and sold a rebranded edition.",
    works: {
      original: { title: "CurrentKit", kind: "code", caption: "Built by salaried staff developers, 2233", year: 2233 },
      accused: { title: "CurrentKit (forked)", kind: "code", caption: "A rebranded fork sold for profit", year: 2234 },
    },
    registration: reg("DeepCurrent Labs", "TX-8-233-660", 2233),
    claim: { text: "The developers were employees writing within scope, so DeepCurrent owns the library — and the Collective's fork copies it." },
  },
  {
    ...employeeBase,
    id: "L7-S34",
    caption: "BluePrint Architects v. KnockoffKart",
    era: ERA,
    year: 2234,
    summary:
      "BluePrint's in-house designers, salaried with benefits, sculpted a decorative façade ornament as part of their firm work. KnockoffKart mass-produced replicas of the ornament for sale.",
    works: {
      original: { title: "'Cornice Study'", kind: "sculpture", caption: "Designed by salaried staff, 2232", year: 2232 },
      accused: { title: "Replica run", kind: "sculpture", caption: "Mass-produced copies for sale", year: 2234 },
    },
    registration: reg("BluePrint Architects", "VA-2-232-990", 2232),
    claim: { text: "The designers were employees sculpting within their jobs, so BluePrint owns the ornament — and KnockoffKart copied it to sell." },
  },
  {
    // Contrast pair with L7-S01: SAME original work ('Winter Vigil' by the
    // recurring Sculptor Reddick), opposite stamp. There the hirer's ownership
    // suit fails; here the contractor — who actually OWNS the piece — enforces
    // it against a bootlegger. DISMISS ↔ INFRINGES on one work.
    ...employeeBase,
    id: "L7-S35",
    caption: "Sculptor Reddick v. CastBarn",
    era: ERA,
    year: 2234,
    summary:
      "Reddick, the independent sculptor who kept copyright in his commissioned 'Winter Vigil,' catches CastBarn selling cheap resin knockoffs of it at a market stall. He owns the work; it copied it wholesale.",
    works: {
      original: { title: "'Winter Vigil'", kind: "sculpture", caption: "Reddick's sculpture, its copyright his own", year: 2233 },
      accused: { title: "CastBarn knockoffs", kind: "sculpture", caption: "Cheap resin casts sold at a stall", year: 2234 },
    },
    registration: reg("Sculptor Reddick", "VA-2-233-412", 2233),
    claim: { text: "Reddick kept the copyright as the independent contractor who made 'Winter Vigil,' so he — not the charity that paid for it — can stop CastBarn's knockoffs." },
  },

  // -------------------------------------------------------------------------
  // C. THRESHOLD DISTRACTORS — the six DISMISS gates, rotated. These decide on
  // their predicate alone, before any ownership question. DISMISS.
  // -------------------------------------------------------------------------
  {
    id: "L7-S36",
    caption: "Grovewell Brands v. Grovewyld Foods",
    era: ERA,
    year: 2234,
    summary:
      "Grovewell is furious that a rival grocer's name and leaf logo 'confuse our shoppers and ride on our goodwill.' The complaint is about brand confusion in the market — not the copying of any creative work.",
    works: {
      original: { title: "GROVEWELL", kind: "logo", caption: "Brand name + leaf mark", year: 2224 },
      accused: { title: "GROVEWYLD", kind: "logo", caption: "Rival brand name + leaf mark", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("Grovewell Brands", "—", 2224),
    claim: { text: "Grovewell says the rival's name and mark 'confuse our shoppers and steal our brand' — a trademark grievance, not a copyright one." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S37",
    caption: "Loomtech v. FastFold",
    era: ERA,
    year: 2234,
    summary:
      "Loomtech complains that a rival's device performs the same folding operation covered by Loomtech's patent. It is an invention-and-process dispute — the wrong body of law for this Bureau.",
    works: {
      original: { title: "The Loomtech Folder", kind: "form", caption: "A patented folding mechanism", year: 2229 },
      accused: { title: "FastFold Unit", kind: "form", caption: "A rival device using a like process", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("Loomtech", "—", 2229),
    claim: { text: "Loomtech insists the rival 'copied our patented mechanism' — a patent claim about how a machine works, not about protected expression." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S38",
    caption: "Antiquarian Trust v. Reprint House",
    era: ERA,
    year: 2234,
    summary:
      "The Antiquarian Trust sues over a centuries-old engraving that Reprint House reproduced. Even under the Bureau's generous 'Life + 500 years,' this term ran out long ago — the work is in the public domain.",
    works: {
      original: { title: "'The Old Quay' (engraving)", kind: "photo", caption: "Engraving first published 1699", year: 1699 },
      accused: { title: "Modern reprints", kind: "photo", caption: "Reproductions of the old engraving", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    registration: reg("Antiquarian Trust", "VA-0-000-001", 1699),
    claim: { text: "The trust waves an ancient certificate, but the engraving's term expired centuries ago — it is free for anyone to reprint." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S39",
    caption: "Heritage Museum v. PosterWorks",
    era: ERA,
    year: 2234,
    summary:
      "Heritage Museum sues PosterWorks for selling prints of a painting in its collection. Owning the physical canvas is not owning the copyright — and this painting's term lapsed generations ago into the public domain.",
    works: {
      original: { title: "'Harvest Morning'", kind: "photo", caption: "Painting completed 1712", year: 1712 },
      accused: { title: "Museum-shop posters", kind: "photo", caption: "Prints of a public-domain painting", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    registration: reg("Heritage Museum", "VA-0-000-017", 1712),
    claim: { text: "The museum claims the painting as its own, but the copyright expired long ago — holding the canvas gives it no right to stop prints." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S40",
    caption: "TaxHelp Co. v. FormFolks",
    era: ERA,
    year: 2234,
    summary:
      "TaxHelp commissioned a freelancer to design its filing procedure and the blank forms that run it, and now sues a rival for using a like method and like blanks. But a method and its blank forms are not copyrightable at all.",
    works: {
      original: { title: "The TaxHelp Method", kind: "form", caption: "A filing procedure + blank forms", year: 2231 },
      accused: { title: "FormFolks Filing Kit", kind: "form", caption: "Blank ruled forms and a like method", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    copyrightable: false,
    registration: reg("TaxHelp Co.", "TX-8-231-114", 2231),
    claim: { text: "TaxHelp says it 'paid to own the whole method,' but a procedure and its blank forms are unprotectable no matter who paid for them." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S41",
    caption: "RecipeVault v. CookCopy",
    era: ERA,
    year: 2234,
    summary:
      "RecipeVault sues CookCopy for republishing a list of ingredients and the bare steps to combine them. A recipe's functional method and ingredient list are not protected expression.",
    works: {
      original: { title: "'Vault Classics'", kind: "book", caption: "Ingredient lists + bare method steps", year: 2232 },
      accused: { title: "CookCopy cards", kind: "book", caption: "The same lists and steps, republished", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    copyrightable: false,
    registration: reg("RecipeVault", "TX-8-232-556", 2232),
    claim: { text: "RecipeVault claims the recipes as its own, but an ingredient list and a functional method of cooking are not copyrightable." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S42",
    caption: "Novagraphic v. PriorArtist",
    era: ERA,
    year: 2234,
    summary:
      "Novagraphic accuses PriorArtist of copying its logo illustration — but the accused artist's version was registered and published two years earlier. The 'original' came second; there was nothing to copy.",
    works: {
      original: { title: "'Comet' mark", kind: "photo", caption: "Novagraphic's illustration, 2233", year: 2233 },
      accused: { title: "'Comet' (earlier)", kind: "photo", caption: "The accused work, published 2231", year: 2231 },
    },
    factors: F.infringing,
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Novagraphic", "VA-2-233-118", 2233),
    claim: { text: "Novagraphic cries infringement, but the accused illustration predates its own by two years — independent creation, not copying." },
    controllingPrecedentId: "R-INDEPENDENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S43",
    caption: "Holloway Estate v. Reprint Barn",
    era: ERA,
    year: 2234,
    summary:
      "The Holloway Estate sues to stop a reprint, but the certificate names a publishing house that folded years ago, and the assignment to the estate was never recorded. The chain of title is broken.",
    works: {
      original: { title: "'Salt Roads'", kind: "book", caption: "Novel registered to a defunct publisher", year: 2226 },
      accused: { title: "Reprint Barn edition", kind: "book", caption: "A reprint the estate tried to block", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("Ashvale House (defunct)", "TX-8-226-440", 2226),
    claim: { text: "The estate claims the novel, but the certificate names a dissolved publisher and no assignment was ever recorded — a broken chain of title." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S44",
    caption: "MonoTone Music v. Reuploader",
    era: ERA,
    year: 2234,
    summary:
      "MonoTone waves a registration certificate to prove its rights, but the seal is wrong, the number's format never existed, and it is dated a year the Bureau was shuttered.",
    works: {
      original: { title: "'Static Bloom'", kind: "album", caption: "Track allegedly registered 2230", year: 2230 },
      accused: { title: "'Static Bloom' (re-up)", kind: "album", caption: "A re-upload, 2234", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("MonoTone Music", "SR-9-XX-000-000", 2230, false),
    claim: { text: "MonoTone produces a certificate to prove ownership — but the seal is forged and the number's format is impossible on its face." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L7-S45",
    caption: "PixelPeddler v. GrabBag",
    era: ERA,
    year: 2234,
    summary:
      "PixelPeddler sues over an icon set, brandishing a certificate whose number uses an impossible prefix and a check-digit block the Bureau never issued. The seal is forged.",
    works: {
      original: { title: "'Glyphware' icons", kind: "photo", caption: "Icon set allegedly registered 2231", year: 2231 },
      accused: { title: "'Glyphware' (copy)", kind: "photo", caption: "A copied icon set, 2234", year: 2234 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("PixelPeddler", "VA-00-99-999-999", 2231, false),
    claim: { text: "PixelPeddler's certificate is its whole case — but the number's format is impossible and the seal is a forgery." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // -------------------------------------------------------------------------
  // D. MIS-CITATION / NARROWING CALLBACKS — a party leans on a Rulebook page.
  // ccnv-reid narrows the baseline Ownership Rule; the trap is spotting when
  // "we paid for it" is (or isn't) enough.
  // -------------------------------------------------------------------------
  {
    ...flipBase,
    id: "L7-S46",
    caption: "Tidewell Foundation v. Sculptor Ames",
    era: ERA,
    year: 2234,
    summary:
      "Tidewell commissioned Ames to build a harbor sculpture, paid a flat fee, and controlled none of the day-to-day carving. It now cites the Work-for-Hire Rule, insisting Ames was 'basically our employee.' He set his own hours, used his own studio, and got no benefits.",
    works: {
      original: { title: "'Anchorage'", kind: "sculpture", caption: "Commissioned harbor sculpture, 2233", year: 2233 },
      accused: { title: "The disputed cast", kind: "sculpture", caption: "The sculpture, controlled by its maker", year: 2234 },
    },
    registration: reg("Tidewell Foundation", "VA-2-233-880", 2233),
    claim: {
      text: "Tidewell cites the Work-for-Hire Rule and calls Ames 'basically our employee' — but he set his own hours, worked from his own studio, took no benefits, and signed nothing. He is an independent contractor.",
      citedPrecedentId: "ccnv-reid",
      citedCorrectly: false,
    },
  },
  {
    ...flipBase,
    id: "L7-S47",
    caption: "Cobblestone Co-op v. Coder Renn",
    era: ERA,
    year: 2234,
    summary:
      "A co-op paid freelancer Renn to build its storefront app under an ordinary invoice. When it sued to seize the code, Renn correctly invoked the Work-for-Hire Rule: an independent contractor keeps copyright absent a signed agreement.",
    works: {
      original: { title: "CobbleCart", kind: "code", caption: "Freelance-built storefront app, 2233", year: 2233 },
      accused: { title: "CobbleCart (retained)", kind: "code", caption: "The code the co-op tried to seize", year: 2234 },
    },
    registration: reg("Cobblestone Co-op", "TX-8-233-118", 2233),
    claim: {
      text: "Renn cites the Work-for-Hire Rule squarely on point: he was an independent contractor with no signed agreement, so he — not the co-op that paid the invoice — owns the app.",
      citedPrecedentId: "ccnv-reid",
      citedCorrectly: true,
    },
  },
  {
    ...employeeBase,
    id: "L7-S48",
    caption: "Halyard Studios v. RipDock",
    era: ERA,
    year: 2234,
    summary:
      "Halyard's salaried staff photographer, on benefits and shooting within her duties, made a catalog image. RipDock copied it. Halyard cites the Work-for-Hire Rule, and this time it fits: a true employee's in-scope work belongs to the employer.",
    works: {
      original: { title: "'Rigging'", kind: "photo", caption: "Shot by a salaried staff photographer, 2233", year: 2233 },
      accused: { title: "'Rigging' (lifted)", kind: "photo", caption: "The image copied by RipDock", year: 2234 },
    },
    registration: reg("Halyard Studios", "VA-2-233-441", 2233),
    claim: {
      text: "Halyard cites the Work-for-Hire Rule correctly: its photographer was a salaried employee shooting within her job, so Halyard owns the image — and RipDock copied it.",
      citedPrecedentId: "ccnv-reid",
      citedCorrectly: true,
    },
  },
  {
    ...flipBase,
    id: "L7-S49",
    caption: "Almond Row Trust v. Composer Yates",
    era: ERA,
    year: 2234,
    summary:
      "Almond Row commissioned a suite from freelancer Yates, paid a lump sum, and signed nothing. It cites the Ownership Rule, waving its certificate as proof of 'clean title' — but paying for a contractor's work conveys no copyright.",
    works: {
      original: { title: "'Orchard Suite'", kind: "album", caption: "Commissioned suite, 2233", year: 2233 },
      accused: { title: "'Orchard Suite' (relicensed)", kind: "album", caption: "The suite licensed on by its composer", year: 2234 },
    },
    registration: reg("Almond Row Trust", "PA-3-233-660", 2233),
    claim: {
      text: "Almond Row cites the Ownership Rule and its certificate as proof of 'clean title' — but a certificate cannot manufacture a chain the law never gave it. The contractor kept the copyright, so the trust never owned it.",
      citedPrecedentId: "R-OWNERSHIP",
      citedCorrectly: false,
    },
  },
  {
    ...employeeBase,
    id: "L7-S50",
    caption: "Keelson Press v. Illustrator Dorn",
    era: ERA,
    year: 2234,
    summary:
      "Keelson Press commissioned Dorn to illustrate a cover — and this time both parties signed a written work-for-hire agreement. When Dorn resold the artwork, Keelson sued. Dorn cites the Work-for-Hire Rule, but the signed agreement is exactly what makes the press the owner.",
    works: {
      original: { title: "'Leeward' cover", kind: "book", caption: "Commissioned under a signed WFH agreement, 2233", year: 2233 },
      accused: { title: "'Leeward' (resold)", kind: "book", caption: "The artwork resold by the illustrator", year: 2234 },
    },
    registration: reg("Keelson Press", "VA-2-233-006", 2233),
    claim: {
      text: "Dorn cites the Work-for-Hire Rule, but misreads it: the parties signed a written work-for-hire agreement, which is precisely what vests copyright in Keelson — so Dorn's resale infringes.",
      citedPrecedentId: "ccnv-reid",
      citedCorrectly: false,
    },
  },
];

// ===========================================================================
// The boss — the real landmark, with high-bench ceremony and the reveal.
// ===========================================================================
const boss: Case = {
  ...flipBase,
  id: "L7-BOSS",
  caption: "Community for Creative Non-Violence v. Reid",
  era: ERA,
  year: 2234,
  summary:
    "A homelessness advocacy group commissioned a sculptor to build a modern Nativity of homeless figures on a steam grate. It supplied the concept and paid the material costs — but signed nothing about copyright. When the group wanted to take the finished statue on a fundraising tour, the sculptor refused, and it sued, claiming the work is its own because it commissioned and paid for it.",
  works: {
    original: { title: "'Third World America'", kind: "sculpture", caption: "Commissioned Nativity of the homeless, 2233", year: 2233 },
    accused: { title: "The disputed sculpture", kind: "sculpture", caption: "The statue, held by the sculptor who made it", year: 2234 },
  },
  registration: reg("Community for Creative Non-Violence", "VA-2-233-490", 2233),
  claim: {
    text: "The group stresses it conceived the piece, paid for the materials, and directed the message — surely that makes the sculpture, and its copyright, its own property?",
    citedPrecedentId: "R-OWNERSHIP",
    citedCorrectly: false,
  },
  isBoss: true,
  epilogue: {
    realCase: "Community for Creative Non-Violence v. Reid (1989)",
    text: "CCNV commissioned sculptor James Earl Reid to create 'Third World America' — homeless figures huddled on a steam grate — paying materials and supplying the concept, but never a written agreement. When both sides claimed the copyright, a unanimous Supreme Court held Reid was an independent contractor, not an employee: he supplied his own tools, worked on his own schedule, received no benefits, and had no taxes withheld. Because there was no signed work-for-hire agreement, the copyright stayed with Reid. The case fixed the common-law agency test for 'employee' and taught a generation of hirers a hard lesson — pay for a work all you like; without the paperwork, you do not own it.",
  },
};

// ===========================================================================
// The level and the master module.
// ===========================================================================
const level = {
  id: "L7",
  title: "The Work-for-Hire Rule",
  era: ERA,
  workingPrecedentId: "ccnv-reid",
  canonizes: "ccnv-reid",
  synopses,
  boss,
};

const master: MasterModule = {
  chronoIndex: 1,
  precedent,
  level,
};

export default master;
