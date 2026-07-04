/**
 * Master 28 — The Public-Data Rule (boss: hiQ Labs v. LinkedIn, 9th Cir. 2022).
 *
 * Regime: CFAA (Computer Access Division). Doctrine taught: the "without
 * authorization" bar does not reach data a site shows to the entire public. Scraping
 * profiles anyone can load without a login is not a computer-access violation — not
 * even after a cease-and-desist letter or an IP block. A terms-of-service breach is
 * not hacking. Public data has no gate to exceed → the claim falls outside the CFAA →
 * DISMISS. Where a login, credential wall, or technical access control DID stand and
 * was defeated, it is ordinary unauthorized access → INFRINGES.
 *
 * This master OMITS `baselinePrecedents`: the CFAA baseline grammar (CFAA-ACCESS and
 * the six gate pages) already ships from master 25 (Van Buren). We reference those ids,
 * plus `van-buren` itself, by string only. The one NEW precedent is `hiq-linkedin`.
 *
 * Skeleton (per docs/CASE_FACTORY.md §5, checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline INFRINGES, flip `hiq-linkedin` → DISMISS (public data, C&D notwithstanding).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (a login / auth wall was defeated → Unauthorized).
 *  - DEFENSE           → baseline FAIR_USE, no flip (access squarely within a license → Authorized).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded only in case-studies/json/40-hiq-labs-inc-v-linkedin-corporation.json.
 */

import type { Case, FactorChip, MasterModule } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "2020s" as const;
const YEAR = 2245;

// --- Evidence chips (the CFAA vocabulary; `key` is stable, `value` varies per case) --
// Keys match master 25 so the desk renders the CFAA division's chips identically.

const cfaaChips = (
  account: boolean,
  gate: boolean,
  purposeOnly: boolean,
  protectedComputer: boolean,
  isPublic: boolean,
  damage: boolean,
): FactorChip[] => [
  mkChip("cfaa.account", "Had a valid account or login?", "Authorized account holder", "favors-defense", account),
  mkChip("cfaa.gate", "Broke a technical gate they couldn't open?", "Crossed an access gate", "favors-liability", gate),
  mkChip("cfaa.purpose-only", "Only the purpose was improper?", "Purpose-based restriction only", "favors-defense", purposeOnly),
  mkChip("cfaa.protected", "A protected computer under the Act?", "Protected computer", "favors-liability", protectedComputer),
  mkChip("cfaa.public", "Was the data public to everyone?", "Publicly available data", "favors-defense", isPublic),
  mkChip("cfaa.damage", "Caused real loss or damage?", "Loss over the statutory threshold", "favors-liability", damage),
];

/** Scraping data the site shows the whole public — no login, no gate, C&D notwithstanding. */
const publicScrapeChips = cfaaChips(false, false, false, true, true, false);
/** A real auth wall defeated: a login forged or bypassed to reach members-only data. */
const gatedBypassChips = cfaaChips(false, true, false, true, false, true);
/** Access squarely within a license / API terms / written permission. */
const licensedChips = cfaaChips(true, false, false, true, false, false);

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) --------

/** Public data, dressed by the site as "unauthorized": baseline INFRINGES, flips to DISMISS under the Public-Data Rule. */
const doctrine = {
  ...clean,
  factorChips: publicScrapeChips,
  decisiveFactorKeys: ["cfaa.public", "cfaa.gate"],
  controllingPrecedentId: "hiq-linkedin",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "hiq-linkedin", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
} satisfies Partial<Case>;

/** A login / credential wall was actually defeated to reach non-public data → INFRINGES. */
const counter = {
  ...clean,
  factorChips: gatedBypassChips,
  decisiveFactorKeys: ["cfaa.gate", "cfaa.public"],
  controllingPrecedentId: "CFAA-ACCESS",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Access within a license / API terms → an affirmative authorization defense controls → FAIR_USE. */
const defense = {
  ...clean,
  factorChips: licensedChips,
  decisiveFactorKeys: ["cfaa.account", "cfaa.public"],
  controllingPrecedentId: "CFAA-ACCESS",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — same platform, "ProfilePort", opposite stamp =================
  {
    id: "L28-S1",
    caption: "ProfilePort v. Aggregator Skein",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Skein's bots collected the member profiles ProfilePort shows to any visitor with no login at all. ProfilePort mailed a cease-and-desist and blocked its IPs, but the data was open to the whole world.",
    works: {
      original: { title: "ProfilePort Network", kind: "code", caption: "Public professional-profile site", year: 2240 },
      accused: { title: "Skein's profile harvest", kind: "form", caption: "Public profiles collected", year: YEAR },
    },
    registration: reg("ProfilePort (operator)", "AC-2245-0101", YEAR),
    claim: { text: "ProfilePort calls a scrape of its wide-open profiles 'access without authorization' — as if a C&D letter could turn a public page into a locked gate." },
    ...doctrine,
  },
  {
    id: "L28-S2",
    caption: "ProfilePort v. Impostor Vane",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Vane wanted the recruiter-only directory that sits behind ProfilePort's paid login. He spun up dozens of fake credentialed accounts to slip past the authentication wall and drain member-only data.",
    works: {
      original: { title: "ProfilePort Network", kind: "code", caption: "Public professional-profile site", year: 2240 },
      accused: { title: "Vane's fake-account raid", kind: "form", caption: "Members-only data taken behind a login", year: YEAR },
    },
    registration: reg("ProfilePort (operator)", "AC-2245-0102", YEAR),
    claim: { text: "Vane forged credentialed logins to defeat the recruiter-only authentication wall — reaching data ProfilePort gated off from the public." },
    ...counter,
  },

  // === ON-DOCTRINE — public data, C&D notwithstanding → DISMISS under the Public-Data Rule
  {
    id: "L28-S3",
    caption: "WorkWeb v. Analytics Ledermann",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Ledermann's startup mined WorkWeb's public resumes to build a workforce-turnover dashboard. Every page it read loads for any stranger with no password. WorkWeb sued only after the dashboard threatened its own product.",
    works: {
      original: { title: "WorkWeb", kind: "code", caption: "Open resume directory", year: 2239 },
      accused: { title: "Ledermann's turnover dashboard", kind: "form", caption: "Public resumes analyzed", year: YEAR },
    },
    registration: reg("WorkWeb (operator)", "AC-2245-0110", YEAR),
    claim: { text: "WorkWeb says building a rival analytics tool from its public resumes is 'hacking' — but nothing on those pages was ever behind a login." },
    ...doctrine,
  },
  {
    id: "L28-S4",
    caption: "RosterReach v. Crawler Odiaka",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Odiaka's crawler indexed RosterReach's public team pages every night. RosterReach fired off a cease-and-desist and started blocking IP ranges, yet the pages stayed viewable to anyone who typed the URL.",
    works: {
      original: { title: "RosterReach", kind: "code", caption: "Public company-roster site", year: 2238 },
      accused: { title: "Odiaka's nightly crawl", kind: "form", caption: "Open team pages indexed", year: YEAR },
    },
    registration: reg("RosterReach (operator)", "AC-2245-0118", YEAR),
    claim: { text: "RosterReach insists that ignoring its C&D 'converts every request into an intrusion' — but a letter cannot lock a door the site holds open to the world." },
    ...doctrine,
  },
  {
    id: "L28-S5",
    caption: "CivicRoll v. Bot Farmer Nils",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Nils harvested CivicRoll's public official-directory listings for a lobbying tracker. The listings sit on an open government-adjacent page with no authentication of any kind. CivicRoll disliked the tracker and cried 'access violation.'",
    works: {
      original: { title: "CivicRoll", kind: "code", caption: "Public officials directory", year: 2237 },
      accused: { title: "Nils' lobbying tracker", kind: "form", caption: "Open listings compiled", year: YEAR },
    },
    registration: reg("CivicRoll (operator)", "AC-2245-0126", YEAR),
    claim: { text: "CivicRoll brands a scrape of its open directory 'unauthorized access' — but data it publishes to every visitor carries no gate to exceed." },
    ...doctrine,
  },
  {
    id: "L28-S6",
    caption: "MarketMesh v. Scraper Quill",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Quill pulled MarketMesh's publicly posted seller ratings into a price-comparison feed. No login, no paywall — just pages the site serves to shoppers. MarketMesh sued when the feed sent traffic elsewhere.",
    works: {
      original: { title: "MarketMesh", kind: "code", caption: "Open marketplace listings", year: 2241 },
      accused: { title: "Quill's comparison feed", kind: "form", caption: "Public ratings aggregated", year: YEAR },
    },
    registration: reg("MarketMesh (operator)", "AC-2245-0134", YEAR),
    claim: { text: "MarketMesh calls aggregating its public seller ratings a 'breach' — but a shopper-facing page anyone can load is not an access-restricted computer." },
    ...doctrine,
  },
  {
    id: "L28-S7",
    caption: "ScholarSquare v. Indexer Bex",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Bex's academic search tool indexed ScholarSquare's open author profiles and citation counts. The pages render for any reader without signing in. ScholarSquare blocked Bex's servers and called it an intrusion anyway.",
    works: {
      original: { title: "ScholarSquare", kind: "code", caption: "Open scholarly-profile site", year: 2240 },
      accused: { title: "Bex's citation index", kind: "form", caption: "Public author profiles indexed", year: YEAR },
    },
    registration: reg("ScholarSquare (operator)", "AC-2245-0142", YEAR),
    claim: { text: "ScholarSquare says an IP block it imposed makes further reads 'unauthorized' — but the profiles were public before the block and public after it." },
    ...doctrine,
  },
  {
    id: "L28-S8",
    caption: "PublicPeople v. Miner Rax",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Rax scraped PublicPeople's people-search pages — names, towns, job titles the site shows to any anonymous visitor — for a background-check widget. PublicPeople's only 'lock' is a terms-of-service line no browser enforces.",
    works: {
      original: { title: "PublicPeople", kind: "code", caption: "Open people-search site", year: 2239 },
      accused: { title: "Rax's background widget", kind: "form", caption: "Public listings collected", year: YEAR },
    },
    registration: reg("PublicPeople (operator)", "AC-2245-0150", YEAR),
    claim: { text: "PublicPeople insists its terms of service are an 'authorization gate' — but a fine-print prohibition on a page open to all is not a technical barrier." },
    ...doctrine,
  },
  {
    id: "L28-S9",
    caption: "OpenOrg v. Harvester Tull",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Tull collected OpenOrg's public nonprofit filings and board rosters into a transparency portal. The filings are posted for anyone to read. OpenOrg mailed a cease-and-desist, then sued for computer trespass.",
    works: {
      original: { title: "OpenOrg", kind: "code", caption: "Open nonprofit-filings site", year: 2238 },
      accused: { title: "Tull's transparency portal", kind: "form", caption: "Public filings republished", year: YEAR },
    },
    registration: reg("OpenOrg (operator)", "AC-2245-0158", YEAR),
    claim: { text: "OpenOrg says a C&D 'withdrew authorization' — but you cannot withdraw authorization to read a page that never required any." },
    ...doctrine,
  },
  {
    id: "L28-S10",
    caption: "ReviewReef v. Collector Sable",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Sable gathered ReviewReef's publicly displayed restaurant reviews into a sentiment model. Every review is visible to a logged-out visitor. ReviewReef blocked the crawler's addresses and alleged an unauthorized-access felony.",
    works: {
      original: { title: "ReviewReef", kind: "code", caption: "Open review platform", year: 2241 },
      accused: { title: "Sable's sentiment model", kind: "form", caption: "Public reviews mined", year: YEAR },
    },
    registration: reg("ReviewReef (operator)", "AC-2245-0166", YEAR),
    claim: { text: "ReviewReef calls a rotating-IP crawl 'defeating a security measure' — but evading a block on public pages defeats no gate that ever guarded private data." },
    ...doctrine,
  },
  {
    id: "L28-S11",
    caption: "PriceParade v. Aggregator Whit",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Whit's bot read PriceParade's public price tags to feed a deal-alert app. No account exists for shoppers to hold; the prices load for everyone. PriceParade sued when the alerts undercut its ad revenue.",
    works: {
      original: { title: "PriceParade", kind: "code", caption: "Open price-listing site", year: 2240 },
      accused: { title: "Whit's deal-alert app", kind: "form", caption: "Public prices tracked", year: YEAR },
    },
    registration: reg("PriceParade (operator)", "AC-2245-0174", YEAR),
    claim: { text: "PriceParade says reading its posted prices too often is 'exceeding authorized access' — but there is no authorization to exceed on a page open to all." },
    ...doctrine,
  },
  {
    id: "L28-S12",
    caption: "FlightFare v. Scraper Onwe",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Onwe scraped FlightFare's publicly quoted fares into a travel-comparison site. The quotes appear to any anonymous searcher. FlightFare issued a C&D and throttled the scraper, then charged it under the access statute.",
    works: {
      original: { title: "FlightFare", kind: "code", caption: "Open fare-search site", year: 2239 },
      accused: { title: "Onwe's comparison site", kind: "form", caption: "Public fares aggregated", year: YEAR },
    },
    registration: reg("FlightFare (operator)", "AC-2245-0182", YEAR),
    claim: { text: "FlightFare insists throttling the scraper proves the data was 'protected' — but a page it quotes to every visitor is not access-restricted." },
    ...doctrine,
  },
  {
    id: "L28-S13",
    caption: "MenuMosaic v. Bot Ferro",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Ferro collected MenuMosaic's public restaurant menus for a dietary-filter app. The menus render without any sign-in. MenuMosaic disliked the competing app, sent a cease-and-desist, and sued for unauthorized access.",
    works: {
      original: { title: "MenuMosaic", kind: "code", caption: "Open menu directory", year: 2238 },
      accused: { title: "Ferro's dietary-filter app", kind: "form", caption: "Public menus compiled", year: YEAR },
    },
    registration: reg("MenuMosaic (operator)", "AC-2245-0190", YEAR),
    claim: { text: "MenuMosaic says collecting its open menus is 'trespass to a computer' — but a menu it serves to every diner sits outside the Act entirely." },
    ...doctrine,
  },
  {
    id: "L28-S14",
    caption: "StatStream v. Crawler Doss",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Doss indexed StatStream's public sports box scores for a fantasy tool. The scores post to a page any fan can load. StatStream blocked the crawler and framed the continued reads as an access crime.",
    works: {
      original: { title: "StatStream", kind: "code", caption: "Open box-score site", year: 2241 },
      accused: { title: "Doss's fantasy tool", kind: "form", caption: "Public scores harvested", year: YEAR },
    },
    registration: reg("StatStream (operator)", "AC-2245-0198", YEAR),
    claim: { text: "StatStream says routing around its IP block is 'circumventing a security control' — but its scores were never gated; the block guards nothing private." },
    ...doctrine,
  },
  {
    id: "L28-S15",
    caption: "DeedDex v. Miner Alcott",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Alcott scraped DeedDex's public property-record pages into a real-estate analytics feed. The records display to any anonymous visitor. DeedDex mailed a C&D and demanded the feed shut down as an unauthorized system access.",
    works: {
      original: { title: "DeedDex", kind: "code", caption: "Open property-records site", year: 2237 },
      accused: { title: "Alcott's analytics feed", kind: "form", caption: "Public records aggregated", year: YEAR },
    },
    registration: reg("DeedDex (operator)", "AC-2245-0206", YEAR),
    claim: { text: "DeedDex insists its C&D 'revoked' Alcott's access — but public deed records carry no access to revoke in the first place." },
    ...doctrine,
  },
  {
    id: "L28-S16",
    caption: "TalentTome v. Scraper Pryce",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Pryce's tool copied TalentTome's public candidate summaries to power a recruiting comparison. The summaries render to any logged-out visitor. TalentTome blocked the tool's servers and alleged a felony intrusion.",
    works: {
      original: { title: "TalentTome", kind: "code", caption: "Open candidate directory", year: 2240 },
      accused: { title: "Pryce's recruiting tool", kind: "form", caption: "Public summaries copied", year: YEAR },
    },
    registration: reg("TalentTome (operator)", "AC-2245-0214", YEAR),
    claim: { text: "TalentTome says its terms and its IP block together prove 'unauthorized' access — but neither a term nor a block gates a page open to all." },
    ...doctrine,
  },
  {
    id: "L28-S17",
    caption: "GovGazette v. Harvester Meins",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Meins harvested GovGazette's public notice archive for a legislative-alert service. The archive is posted for the general public. GovGazette resented the competing service and charged Meins with computer intrusion.",
    works: {
      original: { title: "GovGazette", kind: "code", caption: "Open public-notice archive", year: 2238 },
      accused: { title: "Meins' alert service", kind: "form", caption: "Public notices compiled", year: YEAR },
    },
    registration: reg("GovGazette (operator)", "AC-2245-0222", YEAR),
    claim: { text: "GovGazette calls reuse of its open archive 'accessing a protected computer' — but a notice board it publishes to everyone has no gate at all." },
    ...doctrine,
  },
  {
    id: "L28-S18",
    caption: "ListLoom v. Bot Sarto",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Sarto scraped ListLoom's public classified listings into a search overlay. The listings load for any visitor. ListLoom sent a cease-and-desist, blocked the bot, and reframed the whole thing as a hacking case.",
    works: {
      original: { title: "ListLoom", kind: "code", caption: "Open classifieds site", year: 2239 },
      accused: { title: "Sarto's search overlay", kind: "form", caption: "Public listings indexed", year: YEAR },
    },
    registration: reg("ListLoom (operator)", "AC-2245-0230", YEAR),
    claim: { text: "ListLoom insists a scraper who ignores a C&D is 'without authorization' — but ignoring a letter is a contract quarrel, not a broken gate." },
    ...doctrine,
  },
  {
    id: "L28-S19",
    caption: "VoteView v. Crawler Ibe",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Ibe indexed VoteView's public candidate pages and donation summaries for a civic dashboard. The pages are open to any reader. VoteView blocked Ibe's crawler and alleged access to a protected computer.",
    works: {
      original: { title: "VoteView", kind: "code", caption: "Open elections-info site", year: 2237 },
      accused: { title: "Ibe's civic dashboard", kind: "form", caption: "Public pages aggregated", year: YEAR },
    },
    registration: reg("VoteView (operator)", "AC-2245-0238", YEAR),
    claim: { text: "VoteView says evading its block is 'unauthorized access' — but the pages behind the block were public, so the block seals nothing the Act protects." },
    ...doctrine,
  },
  {
    id: "L28-S20",
    caption: "BizBoard v. Aggregator Kroll",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Kroll's bots pulled BizBoard's public business-listing pages into a lead-generation product. Every listing loads without a login. BizBoard sued for computer intrusion once the product started competing for its advertisers.",
    works: {
      original: { title: "BizBoard", kind: "code", caption: "Open business directory", year: 2240 },
      accused: { title: "Kroll's lead-gen product", kind: "form", caption: "Public listings harvested", year: YEAR },
    },
    registration: reg("BizBoard (operator)", "AC-2245-0246", YEAR),
    claim: { text: "BizBoard calls a scrape of its open directory 'unauthorized access,' but an anti-competitive motive to block a rival does not create a gate where none exists." },
    ...doctrine,
  },
  {
    id: "L28-S21",
    caption: "CareerCanvas v. Scraper Lund",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Lund scraped CareerCanvas's public portfolio pages to train a skills-matching model. The portfolios display to any visitor, no account needed. CareerCanvas issued a C&D, blocked the scraper, and alleged a CFAA violation.",
    works: {
      original: { title: "CareerCanvas", kind: "code", caption: "Open portfolio platform", year: 2241 },
      accused: { title: "Lund's skills-matcher", kind: "form", caption: "Public portfolios collected", year: YEAR },
    },
    registration: reg("CareerCanvas (operator)", "AC-2245-0254", YEAR),
    claim: { text: "CareerCanvas insists that scraping despite a block is 'access without authorization' — but public portfolios were never authorization-gated to begin with." },
    ...doctrine,
  },
  {
    id: "L28-S22",
    caption: "PatentPile v. Crawler Osei",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Osei crawled PatentPile's public filing-summary pages to build an IP-landscape tool. The summaries render for anyone. PatentPile blocked the crawler and demanded damages under the computer-access statute.",
    works: {
      original: { title: "PatentPile", kind: "code", caption: "Open patent-summary site", year: 2238 },
      accused: { title: "Osei's landscape tool", kind: "form", caption: "Public summaries indexed", year: YEAR },
    },
    registration: reg("PatentPile (operator)", "AC-2245-0262", YEAR),
    claim: { text: "PatentPile says the crawl 'accessed a protected computer without authorization' — but a summary it serves to every visitor is open data, outside the Act." },
    ...doctrine,
  },

  // === COUNTER — a real auth wall was defeated → INFRINGES ===========================
  {
    id: "L28-S23",
    caption: "SecureNet v. Bypasser Cray",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "SecureNet's member data sits behind a mandatory login. Cray held no account; he stuffed stolen credential pairs against the login until one worked, then scraped the members-only directory. A gate he was never handed.",
    works: {
      original: { title: "SecureNet", kind: "code", caption: "Login-gated member platform", year: 2240 },
      accused: { title: "Cray's credential stuffing", kind: "form", caption: "Members-only data drained", year: YEAR },
    },
    registration: reg("SecureNet (operator)", "AC-2245-0301", YEAR),
    claim: { text: "Cray had no login of his own — he forced the authentication wall with stolen passwords and reached data SecureNet kept behind a real gate." },
    ...counter,
  },
  {
    id: "L28-S24",
    caption: "PrivateLedger v. Scraper Voss",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "PrivateLedger walls its contact details behind a paid, authenticated portal. Voss cracked a shared demo password never issued to him and scraped the gated records. The public site showed none of this data.",
    works: {
      original: { title: "PrivateLedger", kind: "code", caption: "Paywalled data portal", year: 2239 },
      accused: { title: "Voss's gated scrape", kind: "form", caption: "Authenticated records taken", year: YEAR },
    },
    registration: reg("PrivateLedger (operator)", "AC-2245-0309", YEAR),
    claim: { text: "Voss used a password he was never granted to slip past PrivateLedger's paywall — the records lived behind a login, not on any open page." },
    ...counter,
  },
  {
    id: "L28-S25",
    caption: "MemberVault v. Intruder Dane",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "MemberVault's directory requires a verified membership login. Dane, no member, exploited a session-token flaw to impersonate a logged-in user and pull the entire members-only roster from behind the wall.",
    works: {
      original: { title: "MemberVault", kind: "code", caption: "Membership-gated directory", year: 2241 },
      accused: { title: "Dane's token exploit", kind: "form", caption: "Members-only roster reached by exploit", year: YEAR },
    },
    registration: reg("MemberVault (operator)", "AC-2245-0317", YEAR),
    claim: { text: "Dane forged a session token to masquerade as a member — defeating the authentication that walled the roster off from every non-member." },
    ...counter,
  },
  {
    id: "L28-S26",
    caption: "GatedGuild v. Phisher Roan",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "GatedGuild's professional network is login-only. Roan phished a member's password, signed in as her, and scraped the private connections list. Nothing he took was ever shown to a logged-out visitor.",
    works: {
      original: { title: "GatedGuild", kind: "code", caption: "Login-only network", year: 2240 },
      accused: { title: "Roan's phished login", kind: "form", caption: "Private connections scraped", year: YEAR },
    },
    registration: reg("GatedGuild (operator)", "AC-2245-0325", YEAR),
    claim: { text: "Roan phished a member's credentials and entered a network closed to non-members — the data sat behind a login he had no right to hold." },
    ...counter,
  },
  {
    id: "L28-S27",
    caption: "InnerCircle v. Ex-member Pell",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "InnerCircle revoked Pell's membership and disabled his login. He reactivated a dormant colleague's credentials without permission to climb back behind the members wall and scrape the private roster.",
    works: {
      original: { title: "InnerCircle", kind: "code", caption: "Members-only community", year: 2239 },
      accused: { title: "Pell's borrowed login", kind: "form", caption: "Access after revocation", year: YEAR },
    },
    registration: reg("InnerCircle (operator)", "AC-2245-0333", YEAR),
    claim: { text: "Pell's own access was revoked, so he reused a colleague's disabled credentials to re-enter a members-only area now flatly off-limits to him." },
    ...counter,
  },
  {
    id: "L28-S28",
    caption: "WalledWork v. Cracker Sim",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "WalledWork keeps its recruiter database behind a hardened login with no public view at all. Sim brute-forced an admin account and copied the private database. There was no open page here — only a wall he broke.",
    works: {
      original: { title: "WalledWork", kind: "code", caption: "Login-only recruiter database", year: 2238 },
      accused: { title: "Sim's admin breach", kind: "form", caption: "Private database copied", year: YEAR },
    },
    registration: reg("WalledWork (operator)", "AC-2245-0341", YEAR),
    claim: { text: "Sim brute-forced an admin login and took a database WalledWork never exposed to the public — a plain break-in of a gated computer." },
    ...counter,
  },

  // === DEFENSE — access squarely within a license / API terms → FAIR_USE (Authorized)
  {
    id: "L28-S29",
    caption: "DataBridge v. Licensee Studio Wren",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Studio Wren pulled DataBridge's records through the paid, keyed API exactly as its license allows — within quota, within scope. DataBridge later disliked Wren's app and recast a licensed integration as an intrusion.",
    works: {
      original: { title: "DataBridge API", kind: "code", caption: "Licensed data API", year: 2241 },
      accused: { title: "Wren's API calls", kind: "form", caption: "Calls made within the license", year: YEAR },
    },
    registration: reg("Studio Wren (licensee)", "AC-2245-0401", YEAR),
    claim: { text: "Wren used DataBridge's own keyed API inside its published quota and terms — access DataBridge sold, not access it barred." },
    ...defense,
  },
  {
    id: "L28-S30",
    caption: "FeedForge v. Subscriber Alto",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Alto ingested FeedForge's data under a paid license that expressly permits bulk pulls. When a pricing dispute soured, FeedForge reframed a contract quarrel as a computer break-in. The pulls were licensed all along.",
    works: {
      original: { title: "FeedForge Feed", kind: "code", caption: "Licensed data feed", year: 2240 },
      accused: { title: "Alto's ingestion", kind: "form", caption: "Feed pulled under license", year: YEAR },
    },
    registration: reg("Alto (licensee)", "AC-2245-0409", YEAR),
    claim: { text: "Alto ingested the feed under a paid license that authorized this very pull — a billing dispute, not access without authorization." },
    ...defense,
  },
  {
    id: "L28-S31",
    caption: "GridData v. Partner Cove",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Cove accessed GridData's systems under a data-partnership agreement naming those exact endpoints and issuing the credentials. When the partnership frayed, GridData branded contracted access 'hacking.' It was authorized.",
    works: {
      original: { title: "GridData Systems", kind: "code", caption: "Partner-access endpoints", year: 2239 },
      accused: { title: "Cove's partner access", kind: "form", caption: "Access under a partnership deal", year: YEAR },
    },
    registration: reg("GridData (grantor)", "AC-2245-0417", YEAR),
    claim: { text: "Cove's partnership agreement named these endpoints and issued the keys — every call was access GridData granted in writing." },
    ...defense,
  },
  {
    id: "L28-S32",
    caption: "OpenIndex v. Researcher Sol",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Sol collected OpenIndex's data through the sanctioned research-access program, using the credentials the program issued and staying inside its documented rate limits. OpenIndex later balked and called it intrusion.",
    works: {
      original: { title: "OpenIndex", kind: "code", caption: "Research-access platform", year: 2242 },
      accused: { title: "Sol's sanctioned pull", kind: "form", caption: "Access under a research grant", year: YEAR },
    },
    registration: reg("OpenIndex (grantor)", "AC-2245-0425", YEAR),
    claim: { text: "Sol worked inside OpenIndex's own research-access program, on the credentials it issued — an authorization the platform itself extended." },
    ...defense,
  },
  {
    id: "L28-S33",
    caption: "SyncStore v. Integrator Bex",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Bex built an integration on SyncStore's documented partner API, using the OAuth grant SyncStore issued and honoring every scope. A new executive got cold feet and cried 'unauthorized access.' It was contracted access.",
    works: {
      original: { title: "SyncStore API", kind: "code", caption: "Documented partner API", year: 2240 },
      accused: { title: "Bex's integration", kind: "form", caption: "Access under an OAuth grant", year: YEAR },
    },
    registration: reg("SyncStore (grantor)", "AC-2245-0433", YEAR),
    claim: { text: "Bex's integration ran on the OAuth grant SyncStore issued, inside every scope it defined — the access was authorized by the very party now complaining." },
    ...defense,
  },
  {
    id: "L28-S34",
    caption: "CloudRoster v. Contractor Ives",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Ives accessed CloudRoster's tenant under a support contract that named those systems and granted the login. When the renewal soured, CloudRoster recast contracted support work as a computer intrusion.",
    works: {
      original: { title: "CloudRoster Tenant", kind: "code", caption: "Managed tenant environment", year: 2241 },
      accused: { title: "Ives' support access", kind: "form", caption: "Access under a support contract", year: YEAR },
    },
    registration: reg("CloudRoster (grantor)", "AC-2245-0441", YEAR),
    claim: { text: "Ives' support contract named these systems and issued the login — the access was authorized, not a breach, whatever the renewal fight." },
    ...defense,
  },
  {
    id: "L28-S35",
    caption: "TermsData v. Licensee Rho",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Rho pulled TermsData's records under a signed data-license that expressly authorizes automated collection of those very fields. TermsData disliked Rho's later pivot and called the licensed pulls 'unauthorized access.'",
    works: {
      original: { title: "TermsData", kind: "code", caption: "Licensed records service", year: 2239 },
      accused: { title: "Rho's licensed pulls", kind: "form", caption: "Automated collection under license", year: YEAR },
    },
    registration: reg("Rho (licensee)", "AC-2245-0449", YEAR),
    claim: { text: "Rho's signed license expressly authorized automated collection of these fields — the access was granted, so an authorization defense controls." },
    ...defense,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ==========================
  // protectability (copyrightable:false) — pure open web, no access hook at all → CFAA-COVERAGE.
  {
    id: "L28-S36",
    caption: "PlainPage v. Reader Finn",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "PlainPage is a single static, login-free site. Finn simply loaded its pages in a browser and saved them — no barrier, no credential, no block. An open web page is not a protected computer under the Act.",
    works: {
      original: { title: "PlainPage", kind: "code", caption: "Static, login-free site", year: 2241 },
      accused: { title: "Finn's page saves", kind: "form", caption: "Open pages loaded and saved", year: YEAR },
    },
    ...clean,
    copyrightable: false,
    factorChips: cfaaChips(false, false, false, false, true, false),
    decisiveFactorKeys: ["cfaa.public", "cfaa.protected"],
    registration: reg("PlainPage (operator)", "AC-2245-0601", YEAR),
    claim: { text: "PlainPage calls loading its open pages 'hacking' — but a static site anyone can visit with no login is outside the CFAA entirely." },
    controllingPrecedentId: "CFAA-COVERAGE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L28-S37",
    caption: "FreeFacts v. Aggregator Lark",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "FreeFacts publishes an open dataset with no authentication and no access controls at all. Lark's bot fetched the same public files any browser fetches. There is no gate here to exceed — no protected computer.",
    works: {
      original: { title: "FreeFacts", kind: "code", caption: "Open, login-free dataset", year: 2240 },
      accused: { title: "Lark's fetch", kind: "form", caption: "Open files collected", year: YEAR },
    },
    ...clean,
    copyrightable: false,
    factorChips: cfaaChips(false, false, false, false, true, false),
    decisiveFactorKeys: ["cfaa.public", "cfaa.protected"],
    registration: reg("FreeFacts (operator)", "AC-2245-0609", YEAR),
    claim: { text: "FreeFacts says fetching its open files 'breaches' its site — but data behind no gate on an open server is not a protected computer." },
    controllingPrecedentId: "CFAA-COVERAGE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // validity (inPublicDomain:true) — authorized login, bad purpose only (Van Buren's gate) → van-buren.
  {
    id: "L28-S38",
    caption: "InsideDesk v. Clerk Ade",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Ade holds a full InsideDesk login and used it to read a coworker's private file out of sheer curiosity. No wall stood in her way — only an authorized user with an improper reason. Gates were up the whole time.",
    works: {
      original: { title: "InsideDesk", kind: "code", caption: "Internal records system", year: 2240 },
      accused: { title: "Ade's file read", kind: "form", caption: "An authorized login, wrong reason", year: YEAR },
    },
    ...clean,
    inPublicDomain: true,
    factorChips: cfaaChips(true, false, true, true, false, false),
    decisiveFactorKeys: ["cfaa.purpose-only", "cfaa.account"],
    registration: reg("InsideDesk (operator)", "AC-2245-0617", YEAR),
    claim: { text: "InsideDesk says a curious file-read 'exceeds access' — but Ade was authorized to that very screen; only her purpose, not any gate, was off." },
    controllingPrecedentId: "van-buren",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // ownership (ownershipValid:false) — plaintiff is not the operator → CFAA-STANDING.
  {
    id: "L28-S39",
    caption: "BrandHold v. Scraper Ines",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "BrandHold sues over access to a platform it neither owns nor operates — the servers belong to a vendor that has filed nothing. Only the system's actual operator can raise a computer-access complaint.",
    works: {
      original: { title: "Vendor Platform", kind: "code", caption: "A third party's servers", year: 2239 },
      accused: { title: "Ines' access", kind: "form", caption: "Access to a system BrandHold doesn't run", year: YEAR },
    },
    ...clean,
    ownershipValid: false,
    factorChips: cfaaChips(false, true, false, true, false, false),
    decisiveFactorKeys: ["cfaa.account"],
    registration: reg("HostVendor (true operator)", "AC-2245-0625", YEAR),
    claim: { text: "BrandHold sues over servers a vendor owns and runs — it is not the operator, and only the operator has standing to bring this claim." },
    controllingPrecedentId: "CFAA-STANDING",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L28-S40",
    caption: "Holdings Group v. Intruder Kade",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Holdings Group claims a breach of 'its' platform, but the system is run by a subsidiary it sold last year. The party on the caption no longer owns or operates the computer at issue.",
    works: {
      original: { title: "Subsidiary Platform", kind: "code", caption: "A divested subsidiary's system", year: 2238 },
      accused: { title: "Kade's access", kind: "form", caption: "Access to a system since sold off", year: YEAR },
    },
    ...clean,
    ownershipValid: false,
    factorChips: cfaaChips(false, true, false, true, false, true),
    decisiveFactorKeys: ["cfaa.account"],
    registration: reg("Divested Sub (true operator)", "AC-2245-0633", YEAR),
    claim: { text: "Holdings sold the subsidiary that runs this platform — it is no longer the operator, and the operator alone may sue for computer access." },
    controllingPrecedentId: "CFAA-STANDING",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // priority (accusedPredatesOriginal:true) — access predates any restriction → CFAA-PRIOR.
  {
    id: "L28-S41",
    caption: "LateGate v. User Bram",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Bram pulled the dataset in 2237, back when LateGate's endpoint was wide open to all. LateGate didn't add a login wall until 2243. When he accessed it, there was no gate to cross.",
    works: {
      original: { title: "LateGate Endpoint", kind: "code", caption: "An endpoint later locked down", year: 2243 },
      accused: { title: "Bram's 2237 pull", kind: "form", caption: "Data taken before any restriction", year: 2237 },
    },
    ...clean,
    accusedPredatesOriginal: true,
    factorChips: cfaaChips(true, false, false, true, false, false),
    decisiveFactorKeys: ["cfaa.gate"],
    registration: reg("LateGate (operator)", "AC-2245-0641", YEAR),
    claim: { text: "LateGate didn't wall its endpoint until 2243, yet sues over a 2237 pull — when Bram accessed it, no restriction existed to exceed." },
    controllingPrecedentId: "CFAA-PRIOR",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // venue (wrongBodyOfLaw:true) — really a copyright / trade-secret gripe → CFAA-VENUE.
  {
    id: "L28-S42",
    caption: "SongScrape v. Downloader Ono",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "SongScrape's real grievance is that Ono redistributed its music catalog after collecting it. That is a copyright complaint dressed as a scraping case — this division hears computer-access only.",
    works: {
      original: { title: "SongScrape Catalog", kind: "album", caption: "A licensed music catalog", year: 2237 },
      accused: { title: "Ono's redistribution", kind: "form", caption: "Copies shared onward", year: YEAR },
    },
    ...clean,
    wrongBodyOfLaw: true,
    factorChips: cfaaChips(true, false, true, true, false, false),
    decisiveFactorKeys: ["cfaa.purpose-only"],
    registration: reg("SongScrape (operator)", "AC-2245-0649", YEAR),
    claim: { text: "SongScrape's real gripe is that Ono re-shared its catalog — a copyright quarrel, not a computer-access one. Wrong division." },
    controllingPrecedentId: "CFAA-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L28-S43",
    caption: "FormulaFeed v. Analyst Dast",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "FormulaFeed complains that a departing analyst walked out with a confidential model he was cleared to view. That is a trade-secret dispute, not a computer break-in — the wrong body of law.",
    works: {
      original: { title: "FormulaFeed Vault", kind: "book", caption: "A confidential model store", year: 2238 },
      accused: { title: "Dast's model", kind: "form", caption: "A secret carried out the door", year: YEAR },
    },
    ...clean,
    wrongBodyOfLaw: true,
    factorChips: cfaaChips(true, false, true, true, false, false),
    decisiveFactorKeys: ["cfaa.purpose-only"],
    registration: reg("FormulaFeed (operator)", "AC-2245-0657", YEAR),
    claim: { text: "FormulaFeed says a cleared analyst misused a secret he could lawfully see — that sounds in trade secret, not computer access. Wrong division." },
    controllingPrecedentId: "CFAA-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // registration (forged access-authorization record) → CFAA-CREDENTIAL.
  {
    id: "L28-S44",
    caption: "AccessLog v. Ghost Record",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "AccessLog waves an access-authorization record 'proving' the defendant was barred — but its issue code is a format the registry never used, dated to a system that hadn't launched yet.",
    works: {
      original: { title: "AccessLog System", kind: "code", caption: "The system in dispute", year: 2241 },
      accused: { title: "The disputed session", kind: "form", caption: "A session under a bogus record", year: YEAR },
    },
    ...clean,
    factorChips: cfaaChips(false, true, false, true, false, false),
    decisiveFactorKeys: ["cfaa.account"],
    registration: reg("AccessLog (operator)", "AC-9999-XX-000", YEAR, false),
    claim: { text: "AccessLog's authorization record bears an impossible issue code and a launch date that never happened — the credential is forged on its face." },
    controllingPrecedentId: "CFAA-CREDENTIAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — litigant cites the wrong rule; the engine grades the true one ==
  {
    id: "L28-S45",
    caption: "OpenBoard v. Scraper Halim",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Halim scraped OpenBoard's public listing pages — no login, no wall — for an analytics feed. OpenBoard cites the Access Rule, insisting a C&D made the reads 'unauthorized.' But public data has no gate; the Public-Data Rule dismisses.",
    works: {
      original: { title: "OpenBoard", kind: "code", caption: "Open listings site", year: 2240 },
      accused: { title: "Halim's analytics feed", kind: "form", caption: "Public listings collected", year: YEAR },
    },
    ...doctrine,
    claim: {
      text: "OpenBoard cites the Access Rule, insisting its cease-and-desist made Halim's scraping 'without authorization' — but the Access Rule guards gated computers, and these pages were open to all.",
      citedPrecedentId: "CFAA-ACCESS",
      citedCorrectly: false,
    },
  },
  {
    id: "L28-S46",
    caption: "GatedList v. Bypasser Rune",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Rune cracked a login he was never issued to scrape GatedList's members-only directory, then cites the Public-Data Rule — 'it's just profiles!' But these profiles sat behind a real authentication wall he defeated. INFRINGES.",
    works: {
      original: { title: "GatedList", kind: "code", caption: "Login-only directory", year: 2239 },
      accused: { title: "Rune's cracked login", kind: "form", caption: "Members-only directory scraped", year: YEAR },
    },
    ...counter,
    claim: {
      text: "Rune cites the Public-Data Rule to excuse himself — but he forced a login he never held to reach a members-only directory, so the Access Rule controls: Unauthorized.",
      citedPrecedentId: "hiq-linkedin",
      citedCorrectly: false,
    },
  },
];

const boss: Case = {
  id: "L28-BOSS",
  caption: "hiQ Labs v. LinkedIn",
  era: ERA,
  ...AS("cfaa"),
  year: YEAR,
  summary:
    "A workforce-analytics startup, hiQ, built its business by scraping the public LinkedIn profiles anyone with a browser can read. LinkedIn sent a cease-and-desist and blocked hiQ's servers, then invoked the CFAA to stop the scraping — arguing that defying its C&D made every request 'access without authorization.'",
  works: {
    original: { title: "The LinkedIn Profiles", kind: "code", caption: "Publicly viewable member profiles", year: 2240 },
    accused: { title: "hiQ's Scraping", kind: "form", caption: "Public profiles collected after a C&D", year: YEAR },
  },
  factorChips: publicScrapeChips,
  decisiveFactorKeys: ["cfaa.public", "cfaa.gate"],
  ...clean,
  registration: reg("LinkedIn (operator)", "AC-2245-0001", YEAR),
  claim: {
    text: "LinkedIn insists that scraping profiles in defiance of its cease-and-desist and IP blocks is 'access without authorization' — but the profiles were open to any logged-out visitor; no login, no gate ever stood in hiQ's way.",
  },
  controllingPrecedentId: "hiq-linkedin",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "hiq-linkedin", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
  isBoss: true,
  epilogue: {
    realCase: "hiQ Labs, Inc. v. LinkedIn Corp. (9th Cir. 2022)",
    text: "hiQ Labs built a workforce-analytics business by scraping the public LinkedIn profiles anyone with a browser can read. When LinkedIn sent a cease-and-desist and blocked hiQ's servers, hiQ sued to preserve its access. The Ninth Circuit sided with hiQ — first in 2019, then again on remand in 2022 after a trip to the Supreme Court and back in the wake of Van Buren — holding that the CFAA's 'without authorization' bar likely does not reach data a site shows to the whole public, and that a terms-of-service violation is not hacking. The decision became the load-bearing precedent for the modern web-scraping industry, even as LinkedIn pressed on with its remaining contract and trespass theories.",
  },
};

const master: MasterModule = {
  chronoIndex: 22,
  precedent: {
    id: "hiq-linkedin",
    title: "The Public-Data Rule",
    era: ERA,
    baseline: false,
    ...AS("cfaa"),
    narrows: ["CFAA-ACCESS"],
    plainText:
      "Data a site shows to the entire public — profiles anyone can load with no login — is not gated. Scraping it is not access 'without authorization,' even after a cease-and-desist or an IP block. A terms-of-service breach is not hacking. No gate, no violation — DISMISS.",
    authenticText:
      "Under the CFAA, the 'without authorization' bar does not reach data a website makes available to the general public; collecting publicly viewable information implicates no access restriction, and a cease-and-desist letter or terms-of-service prohibition does not convert open data into a gated protected computer (18 U.S.C. §1030).",
    realCase: "hiQ Labs, Inc. v. LinkedIn Corp. (9th Cir. 2022)",
    year: 2022,
    realQuote:
      "When a computer network generally permits public access to its data, a user's accessing that publicly available data will not constitute access without authorization. — Berzon, J.",
  },
  level: {
    id: "L28",
    title: "The Public-Data Rule",
    era: ERA,
    ...AS("cfaa"),
    workingPrecedentId: "hiq-linkedin",
    canonizes: "hiq-linkedin",
    synopses,
    boss,
  },
};

export default master;
