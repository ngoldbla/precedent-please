/**
 * Master 19 — The Gates Rule (boss: Van Buren v. United States, 2021).
 *
 * Regime: CFAA (Computer Access Division). Doctrine taught: the Computer Fraud and
 * Abuse Act is about GATES, not purposes. You "exceed authorized access" only by
 * reaching into an area you were never permitted to enter — a gates-up-or-down
 * inquiry. Using an account you are allowed to use, for a reason you are not, is not
 * hacking. Authorized access misused for a bad purpose is NO violation — DISMISS.
 *
 * In the CFAA registry the working rule `van-buren` DOUBLES as the validity/gates
 * page (gateRuleId.validity = "van-buren"), so there is no separate validity baseline
 * page — the six ships-with grammar pages below are the anchor plus the other five
 * gates (this mirrors copyright's baker-selden double role, but on the validity gate).
 *
 * Skeleton (per docs/CASE_FACTORY.md §5, checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline INFRINGES, flip `van-buren` → DISMISS (authorized login, bad purpose).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (broke into an off-limits area → Unauthorized).
 *  - DEFENSE           → baseline FAIR_USE, no flip (access squarely within a license → Authorized).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded only in case-studies/json/45-van-buren-v-united-states.json.
 */

import type { Case, FactorChip, MasterModule, Precedent } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "2020s" as const;
const YEAR = 2244;

// --- Evidence chips (the CFAA vocabulary; `key` is stable, `value` varies per case) --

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

/** Insider with a valid login, only the purpose is off — no gate crossed. */
const insiderChips = cfaaChips(true, false, true, true, false, false);
/** True break-in: no account, a gate crossed, real loss. */
const unauthorizedChips = cfaaChips(false, true, false, true, false, true);
/** Access squarely within a license/permission. */
const authorizedChips = cfaaChips(true, false, false, true, false, false);

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) --------

/** Authorized login, forbidden PURPOSE: baseline INFRINGES, flips to DISMISS once the Gates Rule is in force. */
const doctrine = {
  ...clean,
  factorChips: insiderChips,
  decisiveFactorKeys: ["cfaa.purpose-only", "cfaa.gate"],
  controllingPrecedentId: "van-buren",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "van-buren", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
} satisfies Partial<Case>;

/** Broke into an area they were never given → an ordinary unauthorized-access case → INFRINGES. */
const counter = {
  ...clean,
  factorChips: unauthorizedChips,
  decisiveFactorKeys: ["cfaa.gate", "cfaa.account"],
  controllingPrecedentId: "CFAA-ACCESS",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Access within a license/permission → an affirmative authorization defense controls → FAIR_USE. */
const defense = {
  ...clean,
  factorChips: authorizedChips,
  decisiveFactorKeys: ["cfaa.account", "cfaa.purpose-only"],
  controllingPrecedentId: "CFAA-ACCESS",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — same system, "MedVault", opposite stamp ======================
  {
    id: "L25-S1",
    caption: "MedVault v. Nurse Okonkwo",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Okonkwo had a full clinical login for MedVault and used it to pull a pop star's chart out of pure gossip. No wall was ever climbed — she just opened a door she holds a key to.",
    works: {
      original: { title: "MedVault Records System", kind: "code", caption: "Hospital records platform", year: 2240 },
      accused: { title: "Okonkwo's chart pulls", kind: "form", caption: "A patient file read for gossip", year: YEAR },
    },
    registration: reg("MedVault (operator)", "AC-2244-0117", YEAR),
    claim: { text: "MedVault says a nurse reading a chart 'for no clinical reason' is 'a hacker in scrubs' who 'exceeded her access.'" },
    ...doctrine,
  },
  {
    id: "L25-S2",
    caption: "MedVault v. Intruder Sloane",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Sloane never had a MedVault account at all. He phished a doctor's password, then escalated into the admin console and siphoned the whole patient index. A gate he was never handed.",
    works: {
      original: { title: "MedVault Records System", kind: "code", caption: "Hospital records platform", year: 2240 },
      accused: { title: "Sloane's admin breach", kind: "form", caption: "A siphoned patient index", year: YEAR },
    },
    registration: reg("MedVault (operator)", "AC-2244-0118", YEAR),
    claim: { text: "Sloane phished a login he was never issued and climbed into the admin area — an area flatly off-limits to him." },
    ...counter,
  },

  // === ON-DOCTRINE — authorized login, forbidden purpose → DISMISS under the Gates Rule
  {
    id: "L25-S3",
    caption: "PlateNet v. Deputy Marlowe",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Deputy Marlowe ran a license-plate lookup on a woman he'd met at a bar — a personal errand on a database he queries all day at work. The account was his; the reason was not.",
    works: {
      original: { title: "PlateNet Lookup", kind: "code", caption: "Law-enforcement plate database", year: 2239 },
      accused: { title: "Marlowe's off-duty query", kind: "form", caption: "A plate run for personal reasons", year: YEAR },
    },
    registration: reg("PlateNet (operator)", "AC-2244-0203", YEAR),
    claim: { text: "PlateNet insists that querying 'for a non-work reason' means Marlowe 'exceeded authorized access' the instant he typed the plate." },
    ...doctrine,
  },
  {
    id: "L25-S4",
    caption: "FirstLedger v. Teller Ramos",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Teller Ramos peeked at her ex-husband's checking balance out of spite, using the same terminal she serves customers on. Nosy, against policy — but no gate stood between her and the screen.",
    works: {
      original: { title: "FirstLedger Core", kind: "code", caption: "Retail banking terminal", year: 2238 },
      accused: { title: "Ramos' balance peek", kind: "form", caption: "An account viewed out of spite", year: YEAR },
    },
    registration: reg("FirstLedger (operator)", "AC-2244-0231", YEAR),
    claim: { text: "FirstLedger calls a spiteful balance-peek 'digital trespass,' insisting a policy against snooping is a 'locked gate' she smashed." },
    ...doctrine,
  },
  {
    id: "L25-S5",
    caption: "DataHarvest v. Analyst Pike",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Pike could see every customer record in his BI dashboard — that was his job. He exported a slice to shop it to a broker, which his contract forbids. A misuse of data he was cleared to view.",
    works: {
      original: { title: "DataHarvest BI", kind: "code", caption: "Internal analytics dashboard", year: 2240 },
      accused: { title: "Pike's export", kind: "form", caption: "Records he could see, sold on", year: YEAR },
    },
    registration: reg("DataHarvest (operator)", "AC-2244-0244", YEAR),
    claim: { text: "DataHarvest says an analyst who exports what he's cleared to see 'hacks his own dashboard' the moment he breaks a use policy." },
    ...doctrine,
  },
  {
    id: "L25-S6",
    caption: "CampusReg v. Registrar Adeyemi",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Adeyemi looked up a rival colleague's transcript to win an argument in the faculty lounge. Registrars open transcripts all day; she opened one for the wrong reason, not the wrong record.",
    works: {
      original: { title: "CampusReg", kind: "code", caption: "University registrar system", year: 2237 },
      accused: { title: "Adeyemi's transcript pull", kind: "book", caption: "A colleague's record, read for spite", year: YEAR },
    },
    registration: reg("CampusReg (operator)", "AC-2244-0258", YEAR),
    claim: { text: "CampusReg brands a nosy transcript pull 'unauthorized access,' as if a bad motive relocks a door she plainly holds the key to." },
    ...doctrine,
  },
  {
    id: "L25-S7",
    caption: "HelpDesk Pro v. Agent Voss",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Support agent Voss browsed a celebrity's open ticket just to read the drama. Every agent can see every ticket; the tool put no wall in his way. He simply looked for fun.",
    works: {
      original: { title: "HelpDesk Pro", kind: "code", caption: "Customer support console", year: 2241 },
      accused: { title: "Voss' ticket snoop", kind: "form", caption: "A ticket opened for entertainment", year: YEAR },
    },
    registration: reg("HelpDesk Pro (operator)", "AC-2244-0269", YEAR),
    claim: { text: "HelpDesk Pro insists an agent who reads a ticket 'he had no business reading' has 'exceeded access' — never mind that the console let him." },
    ...doctrine,
  },
  {
    id: "L25-S8",
    caption: "TransitFare v. Clerk Dubois",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Fare clerk Dubois pulled a passenger's travel history to satisfy a jealous partner. The history sits in a table she queries every shift — no barrier, just a forbidden purpose.",
    works: {
      original: { title: "TransitFare DB", kind: "code", caption: "Transit fare-card system", year: 2239 },
      accused: { title: "Dubois' history query", kind: "form", caption: "Travel logs pulled for a partner", year: YEAR },
    },
    registration: reg("TransitFare (operator)", "AC-2244-0277", YEAR),
    claim: { text: "TransitFare says a clerk's jealousy 'converts a routine query into a felony,' recasting policy as a technical gate." },
    ...doctrine,
  },
  {
    id: "L25-S9",
    caption: "RxChain v. Pharmacist Nolan",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Nolan checked a neighbor's prescription list to feed a rumor, using the same system he fills scripts on. He crossed a line of etiquette, not a line of access.",
    works: {
      original: { title: "RxChain", kind: "code", caption: "Pharmacy dispensing system", year: 2240 },
      accused: { title: "Nolan's Rx lookup", kind: "form", caption: "A neighbor's list read for gossip", year: YEAR },
    },
    registration: reg("RxChain (operator)", "AC-2244-0288", YEAR),
    claim: { text: "RxChain calls a gossip-driven lookup 'unauthorized access,' pretending a professional-conduct rule is a padlock." },
    ...doctrine,
  },
  {
    id: "L25-S10",
    caption: "FleetTrack v. Dispatcher Ivo",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Dispatcher Ivo tailed his own teenager's location through the company's driver-GPS console. The console shows him every unit; he just watched one he shouldn't have, for a private reason.",
    works: {
      original: { title: "FleetTrack GPS", kind: "code", caption: "Fleet location console", year: 2241 },
      accused: { title: "Ivo's GPS tail", kind: "form", caption: "A private tail on company GPS", year: YEAR },
    },
    registration: reg("FleetTrack (operator)", "AC-2244-0296", YEAR),
    claim: { text: "FleetTrack argues that watching the 'wrong dot for the wrong reason' is 'exceeding access,' though every dot is his to see." },
    ...doctrine,
  },
  {
    id: "L25-S11",
    caption: "GovBenefits v. Caseworker Shah",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Caseworker Shah opened an ex's benefits file to see if they'd remarried. Caseworkers open files all day; Shah opened one out of curiosity, breaking a use rule, not a lock.",
    works: {
      original: { title: "GovBenefits Portal", kind: "code", caption: "Public-benefits case system", year: 2238 },
      accused: { title: "Shah's file peek", kind: "form", caption: "An ex's file read from curiosity", year: YEAR },
    },
    registration: reg("GovBenefits (operator)", "AC-2244-0304", YEAR),
    claim: { text: "GovBenefits insists 'curiosity is not a permitted purpose,' so opening the file 'exceeded authorized access.'" },
    ...doctrine,
  },
  {
    id: "L25-S12",
    caption: "ShopLoyal v. Rep Tanaka",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Loyalty rep Tanaka scrolled a customer's purchase history to settle a bet with a coworker. The history is on every rep's screen — no gate broken, just a rule about why you look.",
    works: {
      original: { title: "ShopLoyal CRM", kind: "code", caption: "Loyalty-program CRM", year: 2242 },
      accused: { title: "Tanaka's history scroll", kind: "form", caption: "Buy history read to win a bet", year: YEAR },
    },
    registration: reg("ShopLoyal (operator)", "AC-2244-0311", YEAR),
    claim: { text: "ShopLoyal says a bet-driven scroll is 'unauthorized,' as if a coworker's dare could lock the rep out of his own CRM." },
    ...doctrine,
  },
  {
    id: "L25-S13",
    caption: "MeterGrid v. Technician Boyd",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Utility tech Boyd pulled a rival landlord's smart-meter usage to gossip about a vacant unit. He reads meters all day; this read served a busybody's purpose, not a break-in.",
    works: {
      original: { title: "MeterGrid", kind: "code", caption: "Smart-meter management system", year: 2240 },
      accused: { title: "Boyd's usage pull", kind: "form", caption: "Meter data read out of nosiness", year: YEAR },
    },
    registration: reg("MeterGrid (operator)", "AC-2244-0319", YEAR),
    claim: { text: "MeterGrid claims a busybody read 'exceeds access,' pretending its no-snooping memo is a sealed gate." },
    ...doctrine,
  },
  {
    id: "L25-S14",
    caption: "ClaimsCore v. Adjuster Reyes",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Adjuster Reyes looked at a famous claimant's accident file just to see the photos. Adjusters open claim files constantly; she opened this one for a thrill, not by defeating any control.",
    works: {
      original: { title: "ClaimsCore", kind: "code", caption: "Insurance claims platform", year: 2239 },
      accused: { title: "Reyes' file view", kind: "form", caption: "A claim opened for the photos", year: YEAR },
    },
    registration: reg("ClaimsCore (operator)", "AC-2244-0327", YEAR),
    claim: { text: "ClaimsCore says an adjuster who opens a file 'for kicks' has 'exceeded access,' collapsing purpose into permission." },
    ...doctrine,
  },
  {
    id: "L25-S15",
    caption: "VoterRoll v. Clerk Amara",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Election clerk Amara looked up a date's registration address using the same roll she certifies. Against policy, sure — but the record was always hers to open. Wrong reason, right key.",
    works: {
      original: { title: "VoterRoll", kind: "code", caption: "Voter registration database", year: 2237 },
      accused: { title: "Amara's address lookup", kind: "form", caption: "A voter record read for dating", year: YEAR },
    },
    registration: reg("VoterRoll (operator)", "AC-2244-0335", YEAR),
    claim: { text: "VoterRoll insists a personal lookup 'exceeds authorization,' treating an internal-use rule as a criminal wall." },
    ...doctrine,
  },
  {
    id: "L25-S16",
    caption: "AdVantage v. Manager Cole",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Sales manager Cole exported a client roster on her last day to take to a competitor. She had full CRM rights the whole time; the roster was always in view. A disloyal use, not a break-in.",
    works: {
      original: { title: "AdVantage CRM", kind: "code", caption: "Ad-sales client system", year: 2241 },
      accused: { title: "Cole's roster export", kind: "form", caption: "A client list taken on exit", year: YEAR },
    },
    registration: reg("AdVantage (operator)", "AC-2244-0342", YEAR),
    claim: { text: "AdVantage says an exiting manager who exports what she could always see 'exceeded her access' by planning to use it for a rival." },
    ...doctrine,
  },
  {
    id: "L25-S17",
    caption: "ParkPass v. Officer Devlin",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Parking officer Devlin traced a neighbor's car through the permit database to win a driveway feud. He runs plates all shift; this run just served his grudge, crossing no technical control.",
    works: {
      original: { title: "ParkPass DB", kind: "code", caption: "Parking permit database", year: 2238 },
      accused: { title: "Devlin's permit trace", kind: "form", caption: "A neighbor traced over a feud", year: YEAR },
    },
    registration: reg("ParkPass (operator)", "AC-2244-0350", YEAR),
    claim: { text: "ParkPass argues a grudge 'unlocks the felony,' insisting a permitted query becomes a break-in the moment the motive turns petty." },
    ...doctrine,
  },
  {
    id: "L25-S18",
    caption: "TalentBase v. Recruiter Finch",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Recruiter Finch pulled a former flame's salary history from the applicant system just to see it. Recruiters open profiles all day; he opened one for a private curiosity, defeating nothing.",
    works: {
      original: { title: "TalentBase", kind: "code", caption: "Applicant tracking system", year: 2240 },
      accused: { title: "Finch's profile pull", kind: "form", caption: "A salary history read privately", year: YEAR },
    },
    registration: reg("TalentBase (operator)", "AC-2244-0358", YEAR),
    claim: { text: "TalentBase says a private curiosity 'exceeds authorized access,' as though a nosy motive re-locks a profile he can open at will." },
    ...doctrine,
  },
  {
    id: "L25-S19",
    caption: "CareLink v. Coordinator Pace",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Care coordinator Pace read a coworker's therapy notes to spread a rumor. She routes notes across the whole clinic; here she read one for gossip, not by breaching a barrier.",
    works: {
      original: { title: "CareLink", kind: "code", caption: "Clinic care-coordination system", year: 2241 },
      accused: { title: "Pace's note read", kind: "form", caption: "Therapy notes read to gossip", year: YEAR },
    },
    registration: reg("CareLink (operator)", "AC-2244-0366", YEAR),
    claim: { text: "CareLink calls a gossip-driven read 'unauthorized access,' pretending its confidentiality policy is a locked gate she picked." },
    ...doctrine,
  },
  {
    id: "L25-S20",
    caption: "GridOps v. Operator Salazar",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Control-room operator Salazar pulled a competitor plant's telemetry he's cleared to monitor and slipped it to a friend. He viewed exactly what his console shows — the wrong use of a right he holds.",
    works: {
      original: { title: "GridOps Console", kind: "code", caption: "Power-grid telemetry console", year: 2239 },
      accused: { title: "Salazar's telemetry leak", kind: "form", caption: "Monitored data passed to a friend", year: YEAR },
    },
    registration: reg("GridOps (operator)", "AC-2244-0374", YEAR),
    claim: { text: "GridOps says an operator who leaks what he's cleared to watch 'exceeded his access,' folding a bad use into a broken gate." },
    ...doctrine,
  },
  {
    id: "L25-S21",
    caption: "BureauNet v. Analyst Kwan",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Intelligence analyst Kwan queried a celebrity's travel record 'just to check' — an idle personal search on a database she works daily. No credential defeated, only a purpose broken.",
    works: {
      original: { title: "BureauNet", kind: "code", caption: "Agency records database", year: 2238 },
      accused: { title: "Kwan's idle query", kind: "form", caption: "A travel record checked idly", year: YEAR },
    },
    registration: reg("BureauNet (operator)", "AC-2244-0382", YEAR),
    claim: { text: "BureauNet insists an 'idle' query is 'exceeding authorized access,' equating a wandering purpose with an unopened door." },
    ...doctrine,
  },

  // === COUNTER — true unauthorized access → INFRINGES ==============================
  {
    id: "L25-S22",
    caption: "VaultBank v. Cracker Odom",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Odom held no account of any kind. He stuffed stolen credential lists against VaultBank's login until one hit, then drained a stranger's account. A gate he was never given, forced open.",
    works: {
      original: { title: "VaultBank Login", kind: "code", caption: "Online banking gateway", year: 2240 },
      accused: { title: "Odom's credential stuffing", kind: "form", caption: "A stranger's account drained", year: YEAR },
    },
    registration: reg("VaultBank (operator)", "AC-2244-0401", YEAR),
    claim: { text: "Odom had no login of his own — he broke in with someone else's stolen credentials and took what was behind a gate closed to him." },
    ...counter,
  },
  {
    id: "L25-S23",
    caption: "CoreSys v. Ex-employee Bram",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Fired on Monday, Bram's access was revoked the same hour. On Tuesday he tunneled back through a forgotten VPN port into the servers. Whatever key he once held, the gate was shut to him now.",
    works: {
      original: { title: "CoreSys Servers", kind: "code", caption: "Corporate application servers", year: 2239 },
      accused: { title: "Bram's VPN re-entry", kind: "form", caption: "Access after revocation", year: YEAR },
    },
    registration: reg("CoreSys (operator)", "AC-2244-0409", YEAR),
    claim: { text: "Bram's access was revoked at termination, yet he tunneled back in through a stale port — entering an area now flatly off-limits to him." },
    ...counter,
  },
  {
    id: "L25-S24",
    caption: "TenantPortal v. Escalator Nguyen",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Nguyen's tenant login let him see only his own lease. He exploited a bug to escalate to landlord privileges and roam every tenant's file — an admin area he was never permitted to reach.",
    works: {
      original: { title: "TenantPortal", kind: "code", caption: "Property tenant portal", year: 2241 },
      accused: { title: "Nguyen's privilege climb", kind: "form", caption: "Landlord files reached by exploit", year: YEAR },
    },
    registration: reg("TenantPortal (operator)", "AC-2244-0417", YEAR),
    claim: { text: "Nguyen's login reached only his lease — he exploited a flaw to escalate into the landlord console, an area walled off from his account." },
    ...counter,
  },
  {
    id: "L25-S25",
    caption: "SecureMail v. Phisher Cato",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Cato spun up a look-alike login page, harvested an executive's password, and read a mailbox that was never his. He held no authorization at all — just a stolen key to a locked door.",
    works: {
      original: { title: "SecureMail", kind: "code", caption: "Corporate email system", year: 2240 },
      accused: { title: "Cato's mailbox raid", kind: "form", caption: "An executive inbox read by theft", year: YEAR },
    },
    registration: reg("SecureMail (operator)", "AC-2244-0425", YEAR),
    claim: { text: "Cato phished an executive's password and read a mailbox he had no account for — reaching into a space entirely off-limits to him." },
    ...counter,
  },
  {
    id: "L25-S26",
    caption: "LabNet v. Intruder Fross",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Fross was a stranger to LabNet. He brute-forced a service account, slipped past the firewall, and copied unreleased research from a partition no outsider is allowed near.",
    works: {
      original: { title: "LabNet", kind: "code", caption: "Research lab network", year: 2238 },
      accused: { title: "Fross' research grab", kind: "form", caption: "Sealed research copied by breach", year: YEAR },
    },
    registration: reg("LabNet (operator)", "AC-2244-0433", YEAR),
    claim: { text: "Fross brute-forced a service account and crossed the firewall into a research partition no outsider may enter — a plain break-in." },
    ...counter,
  },
  {
    id: "L25-S27",
    caption: "CityPermits v. Backdoor Reyes",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Reyes, with no city credentials, found a hard-coded backdoor account and used it to alter permit records. He entered through a door built for no one, into a system closed to the public.",
    works: {
      original: { title: "CityPermits", kind: "code", caption: "Municipal permit system", year: 2239 },
      accused: { title: "Reyes' backdoor edits", kind: "form", caption: "Permit records altered by breach", year: YEAR },
    },
    registration: reg("CityPermits (operator)", "AC-2244-0441", YEAR),
    claim: { text: "Reyes had no credentials at all — he slipped in through a hidden backdoor and altered records in a system sealed off from him." },
    ...counter,
  },

  // === DEFENSE — access squarely within a license/permission → FAIR_USE (Authorized) =
  {
    id: "L25-S28",
    caption: "MapFeed v. Developer Studio Ilex",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Studio Ilex pulled MapFeed's data through the public API exactly as the terms allow — rate-limited, keyed, within quota. MapFeed sued because it later disliked the app. Access was licensed all along.",
    works: {
      original: { title: "MapFeed API", kind: "code", caption: "Licensed mapping data API", year: 2241 },
      accused: { title: "Ilex's API calls", kind: "form", caption: "Calls made within the terms", year: YEAR },
    },
    registration: reg("Studio Ilex (licensee)", "AC-2244-0501", YEAR),
    claim: { text: "Ilex used MapFeed's own keyed API within its published quota and terms — access MapFeed licensed, not access it barred." },
    ...defense,
  },
  {
    id: "L25-S29",
    caption: "SafeHold v. Pen-tester Vireo",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Vireo probed SafeHold's servers under a signed penetration-test contract, inside the agreed scope and window. When a new CISO got cold feet, the company cried 'hacking.' It was contracted access.",
    works: {
      original: { title: "SafeHold Servers", kind: "code", caption: "Contracted-test target servers", year: 2240 },
      accused: { title: "Vireo's authorized test", kind: "form", caption: "A scoped, signed engagement", year: YEAR },
    },
    registration: reg("SafeHold (grantor)", "AC-2244-0509", YEAR),
    claim: { text: "Vireo held a signed pen-test authorization covering exactly these systems and this window — every probe was permission granted in writing." },
    ...defense,
  },
  {
    id: "L25-S30",
    caption: "OpenBounty v. Researcher Sol",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Sol reported a flaw found strictly within OpenBounty's published bug-bounty scope, using only the test accounts the program hands out. The program later balked at paying and called it intrusion.",
    works: {
      original: { title: "OpenBounty Platform", kind: "code", caption: "Bug-bounty test environment", year: 2242 },
      accused: { title: "Sol's in-scope finding", kind: "form", caption: "A flaw reported within scope", year: YEAR },
    },
    registration: reg("OpenBounty (grantor)", "AC-2244-0517", YEAR),
    claim: { text: "Sol worked inside OpenBounty's own published bounty scope, on the test accounts it issued — an authorization the program itself extended." },
    ...defense,
  },
  {
    id: "L25-S31",
    caption: "DataStream v. Subscriber Corvid",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Corvid ingested DataStream's feed under a paid license permitting exactly that ingestion. A pricing dispute followed, and DataStream reframed a contract quarrel as a computer break-in. It was licensed access.",
    works: {
      original: { title: "DataStream Feed", kind: "code", caption: "Licensed data feed", year: 2241 },
      accused: { title: "Corvid's ingestion", kind: "form", caption: "Feed pulled under license", year: YEAR },
    },
    registration: reg("Corvid (licensee)", "AC-2244-0525", YEAR),
    claim: { text: "Corvid ingested the feed under a paid license that expressly authorized this pull — a billing dispute, not unauthorized access." },
    ...defense,
  },
  {
    id: "L25-S32",
    caption: "InfraCorp v. Sysadmin Bellamy",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Bellamy is InfraCorp's own sysadmin. She logged into the root console she is explicitly authorized to hold to patch a live outage. A political rival on the board branded her routine work 'access abuse.'",
    works: {
      original: { title: "InfraCorp Root Console", kind: "code", caption: "Administrative root console", year: 2239 },
      accused: { title: "Bellamy's patch session", kind: "form", caption: "Authorized admin maintenance", year: YEAR },
    },
    registration: reg("InfraCorp (grantor)", "AC-2244-0533", YEAR),
    claim: { text: "Bellamy holds standing root authorization as the admin — patching an outage from her own console is the access she was granted, not a breach." },
    ...defense,
  },
  {
    id: "L25-S33",
    caption: "CloudVault v. Contractor Wren",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Wren accessed a CloudVault tenant under a support contract that named those very systems and granted the credentials. When the renewal soured, CloudVault recast contracted support as intrusion.",
    works: {
      original: { title: "CloudVault Tenant", kind: "code", caption: "Managed tenant environment", year: 2242 },
      accused: { title: "Wren's support access", kind: "form", caption: "Access under a support contract", year: YEAR },
    },
    registration: reg("CloudVault (grantor)", "AC-2244-0541", YEAR),
    claim: { text: "Wren's support contract named these systems and issued the credentials — the access was authorized by the very party now complaining." },
    ...defense,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ==========================
  // validity (inPublicDomain:true) — the Gates Rule as a gate: authorized access, purpose-only.
  {
    id: "L25-S34",
    caption: "PayrollHub v. Clerk Ferro",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Ferro holds a full payroll login and used it to read a coworker's salary out of sheer curiosity. There is no wall here at all — only an authorized user with an improper reason. Gates were up.",
    works: {
      original: { title: "PayrollHub", kind: "code", caption: "Company payroll system", year: 2240 },
      accused: { title: "Ferro's salary read", kind: "form", caption: "A coworker's pay read for curiosity", year: YEAR },
    },
    ...clean,
    inPublicDomain: true,
    factorChips: cfaaChips(true, false, true, true, false, false),
    decisiveFactorKeys: ["cfaa.purpose-only", "cfaa.account"],
    registration: reg("PayrollHub (operator)", "AC-2244-0601", YEAR),
    claim: { text: "PayrollHub says a curious salary-peek 'exceeds access' — but Ferro was authorized to the very screen; only her purpose, not any gate, was off." },
    controllingPrecedentId: "van-buren",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // protectability (copyrightable:false) — public data on an open site → CFAA-COVERAGE.
  {
    id: "L25-S35",
    caption: "PublicWiki v. Scraper Lark",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Lark scraped PublicWiki's fully public, no-login pages — data any browser can load. There is no access restriction to exceed; an open site is not a protected computer under the Act.",
    works: {
      original: { title: "PublicWiki", kind: "code", caption: "Open, login-free website", year: 2241 },
      accused: { title: "Lark's page scrape", kind: "form", caption: "Public pages collected", year: YEAR },
    },
    ...clean,
    copyrightable: false,
    factorChips: cfaaChips(false, false, false, false, true, false),
    decisiveFactorKeys: ["cfaa.public", "cfaa.protected"],
    registration: reg("PublicWiki (operator)", "AC-2244-0609", YEAR),
    claim: { text: "PublicWiki calls a scrape of its open pages 'hacking' — but data anyone can load without a login sits outside the Act entirely." },
    controllingPrecedentId: "CFAA-COVERAGE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L25-S36",
    caption: "ListingBoard v. Aggregator Finn",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Finn's bot collected job posts from ListingBoard's public front page — no account, no password, no barrier. Gathering openly-posted data from an open site is not a computer-access violation.",
    works: {
      original: { title: "ListingBoard", kind: "code", caption: "Public listings front page", year: 2240 },
      accused: { title: "Finn's aggregator", kind: "form", caption: "Openly posted listings gathered", year: YEAR },
    },
    ...clean,
    copyrightable: false,
    factorChips: cfaaChips(false, false, false, false, true, false),
    decisiveFactorKeys: ["cfaa.public", "cfaa.protected"],
    registration: reg("ListingBoard (operator)", "AC-2244-0617", YEAR),
    claim: { text: "ListingBoard says aggregating its public posts 'breaches' its site — but public data behind no gate is not a protected computer." },
    controllingPrecedentId: "CFAA-COVERAGE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // ownership (ownershipValid:false) — plaintiff is not the operator → CFAA-STANDING.
  {
    id: "L25-S37",
    caption: "BrandCo v. Tester Ives",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "BrandCo sues over access to a hosting platform it neither owns nor operates — the servers belong to a vendor that has filed nothing. Only the system's operator can bring this complaint.",
    works: {
      original: { title: "Vendor Host Platform", kind: "code", caption: "A third party's servers", year: 2239 },
      accused: { title: "Ives' access", kind: "form", caption: "Access to a system BrandCo doesn't run", year: YEAR },
    },
    ...clean,
    ownershipValid: false,
    factorChips: cfaaChips(false, true, false, true, false, false),
    decisiveFactorKeys: ["cfaa.account"],
    registration: reg("HostVendor (true operator)", "AC-2244-0625", YEAR),
    claim: { text: "BrandCo sues over servers a vendor owns and runs — it is not the operator, and only the operator has standing to raise a computer-access claim." },
    controllingPrecedentId: "CFAA-STANDING",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L25-S38",
    caption: "Holdings LLC v. Intruder Pell",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Holdings LLC claims a breach of 'its' database, but the system is operated by a subsidiary it sold last year. The party on the caption no longer owns or runs the computer at issue.",
    works: {
      original: { title: "Subsidiary DB", kind: "code", caption: "A divested subsidiary's system", year: 2238 },
      accused: { title: "Pell's access", kind: "form", caption: "Access to a system since sold off", year: YEAR },
    },
    ...clean,
    ownershipValid: false,
    factorChips: cfaaChips(false, true, false, true, false, true),
    decisiveFactorKeys: ["cfaa.account"],
    registration: reg("Divested Sub (true operator)", "AC-2244-0633", YEAR),
    claim: { text: "Holdings sold the subsidiary that runs this database — it is no longer the operator, and the operator alone may sue for computer access." },
    controllingPrecedentId: "CFAA-STANDING",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // priority (accusedPredatesOriginal:true) — access predates any restriction → CFAA-PRIOR.
  {
    id: "L25-S39",
    caption: "GateGuard v. User Amaru",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Amaru pulled the dataset in 2236, back when the endpoint was wide open. GateGuard didn't add a login wall until 2242. When he accessed it, there was no gate to cross.",
    works: {
      original: { title: "GateGuard Endpoint", kind: "code", caption: "An endpoint later locked down", year: 2242 },
      accused: { title: "Amaru's 2236 pull", kind: "form", caption: "Data taken before any restriction", year: 2236 },
    },
    ...clean,
    accusedPredatesOriginal: true,
    factorChips: cfaaChips(true, false, false, true, false, false),
    decisiveFactorKeys: ["cfaa.gate"],
    registration: reg("GateGuard (operator)", "AC-2244-0641", YEAR),
    claim: { text: "GateGuard didn't wall the endpoint until 2242, yet sues over a 2236 pull — when Amaru accessed it, there was no restriction in place to exceed." },
    controllingPrecedentId: "CFAA-PRIOR",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // venue (wrongBodyOfLaw:true) — really a copyright / trade-secret gripe → CFAA-VENUE.
  {
    id: "L25-S40",
    caption: "SongVault v. Downloader Ono",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "SongVault's real grievance is that Ono redistributed its music library. That is a copyright complaint dressed as a hacking case — this division hears computer-access only.",
    works: {
      original: { title: "SongVault Library", kind: "book", caption: "A licensed music catalog", year: 2237 },
      accused: { title: "Ono's redistribution", kind: "form", caption: "Copies shared onward", year: YEAR },
    },
    ...clean,
    wrongBodyOfLaw: true,
    factorChips: cfaaChips(true, false, true, true, false, false),
    decisiveFactorKeys: ["cfaa.purpose-only"],
    registration: reg("SongVault (operator)", "AC-2244-0649", YEAR),
    claim: { text: "SongVault's real gripe is that Ono re-shared its catalog — a copyright quarrel, not a computer-access one. Wrong division." },
    controllingPrecedentId: "CFAA-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L25-S41",
    caption: "FormulaWorks v. Chemist Dast",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "FormulaWorks complains that a departing chemist walked out with a secret recipe he was cleared to see. That is a trade-secret dispute, not a computer break-in — the wrong body of law.",
    works: {
      original: { title: "FormulaWorks Vault", kind: "book", caption: "A confidential formula store", year: 2238 },
      accused: { title: "Dast's recipe", kind: "form", caption: "A secret carried out the door", year: YEAR },
    },
    ...clean,
    wrongBodyOfLaw: true,
    factorChips: cfaaChips(true, false, true, true, false, false),
    decisiveFactorKeys: ["cfaa.purpose-only"],
    registration: reg("FormulaWorks (operator)", "AC-2244-0657", YEAR),
    claim: { text: "FormulaWorks says a cleared chemist misused a secret he could lawfully see — that sounds in trade secret, not computer access. Wrong division." },
    controllingPrecedentId: "CFAA-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // registration (forged access-authorization record) → CFAA-CREDENTIAL.
  {
    id: "L25-S42",
    caption: "AccessCorp v. Ghost Login",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "AccessCorp waves an access-authorization record 'proving' the defendant was barred — but its issue code is a format the registry never used, dated to a system that hadn't launched.",
    works: {
      original: { title: "AccessCorp System", kind: "code", caption: "The system in dispute", year: 2241 },
      accused: { title: "The disputed session", kind: "form", caption: "A session under a bogus record", year: YEAR },
    },
    ...clean,
    factorChips: cfaaChips(false, true, false, true, false, false),
    decisiveFactorKeys: ["cfaa.account"],
    registration: reg("AccessCorp (operator)", "AC-9999-XX-000", YEAR, false),
    claim: { text: "AccessCorp's authorization record bears an impossible issue code and a launch date that never happened — the credential is forged on its face." },
    controllingPrecedentId: "CFAA-CREDENTIAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L25-S43",
    caption: "PortalPlus v. Null Record",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "PortalPlus produces an authorization certificate to prove its access rules — but the seal is void and the record number is all zeroes, a form the registry could never issue.",
    works: {
      original: { title: "PortalPlus", kind: "code", caption: "The portal in dispute", year: 2240 },
      accused: { title: "The disputed access", kind: "form", caption: "Access under a null record", year: YEAR },
    },
    ...clean,
    factorChips: cfaaChips(false, true, false, true, false, false),
    decisiveFactorKeys: ["cfaa.account"],
    registration: reg("PortalPlus (operator)", "AC-0000-00-000", YEAR, false),
    claim: { text: "PortalPlus' authorization record carries a void seal and an all-zero number the registry never issues — invalid on its face." },
    controllingPrecedentId: "CFAA-CREDENTIAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — litigant cites the wrong rule; the engine grades the true one ==
  {
    id: "L25-S44",
    caption: "RecordsCo v. Clerk Halim",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Halim, with a valid records login, read a file for a personal reason. RecordsCo cites the Access Rule — 'she wasn't allowed to use it that way!' — but she crossed no gate; the Gates Rule dismisses.",
    works: {
      original: { title: "RecordsCo System", kind: "code", caption: "Records management system", year: 2240 },
      accused: { title: "Halim's file read", kind: "form", caption: "An authorized login, wrong reason", year: YEAR },
    },
    ...doctrine,
    claim: {
      text: "RecordsCo cites the Access Rule, insisting a forbidden purpose made Halim's login 'unauthorized' — but the Access Rule is about crossing a gate, and she crossed none.",
      citedPrecedentId: "CFAA-ACCESS",
      citedCorrectly: false,
    },
  },
  {
    id: "L25-S45",
    caption: "ArchiveNet v. Aide Ospro",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Aide Ospro pulled a record she's cleared to open, for a purpose she isn't. ArchiveNet cites the Access Rule as if a bad motive were a breached wall. Under the Gates Rule it isn't — DISMISS.",
    works: {
      original: { title: "ArchiveNet", kind: "code", caption: "Document archive system", year: 2241 },
      accused: { title: "Ospro's record pull", kind: "form", caption: "A cleared record, wrong purpose", year: YEAR },
    },
    ...doctrine,
    claim: {
      text: "ArchiveNet cites the Access Rule to brand a purpose-only misuse a break-in — but Ospro opened a record she holds the key to, so the Gates Rule controls and dismisses.",
      citedPrecedentId: "CFAA-ACCESS",
      citedCorrectly: false,
    },
  },
  {
    id: "L25-S46",
    caption: "SentinelDB v. Breacher Kade",
    era: ERA,
    ...AS("cfaa"),
    year: YEAR,
    summary:
      "Kade brute-forced an admin account and roamed a partition he was never issued a key to — then cites the Gates Rule, claiming 'I was authorized somewhere.' He wasn't; he crossed a real gate.",
    works: {
      original: { title: "SentinelDB", kind: "code", caption: "Secured database cluster", year: 2239 },
      accused: { title: "Kade's admin breach", kind: "form", caption: "A partition reached by force", year: YEAR },
    },
    ...counter,
    claim: {
      text: "Kade cites the Gates Rule to excuse himself — but he held no account and forced his way into an admin partition off-limits to him, so the Access Rule controls: Unauthorized.",
      citedPrecedentId: "van-buren",
      citedCorrectly: false,
    },
  },
];

const boss: Case = {
  id: "L25-BOSS",
  caption: "Van Buren v. United States",
  era: ERA,
  ...AS("cfaa"),
  year: YEAR,
  summary:
    "A police officer with full, authorized access to a law-enforcement license-plate database ran a search for a private reason — money — on behalf of an acquaintance. He is charged with 'exceeding authorized access,' the government arguing that a forbidden purpose alone breaks the Act.",
  works: {
    original: { title: "The Plate Database", kind: "code", caption: "A law-enforcement records system", year: 2240 },
    accused: { title: "The Personal Search", kind: "form", caption: "An authorized login, an improper purpose", year: YEAR },
  },
  factorChips: insiderChips,
  decisiveFactorKeys: ["cfaa.purpose-only", "cfaa.gate"],
  ...clean,
  registration: reg("The Department (operator)", "AC-2244-0001", YEAR),
  claim: {
    text: "The prosecution insists that using an authorized database 'for the wrong reason' is itself 'exceeding authorized access' — but the officer opened only records his credentials already reached; nothing walled him out.",
  },
  controllingPrecedentId: "van-buren",
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: "van-buren", ruling: "DISMISS" }],
  intendedRuling: "DISMISS",
  isBoss: true,
  epilogue: {
    realCase: "Van Buren v. United States (2021)",
    text: "Nathan Van Buren, a Georgia police sergeant, ran a license-plate search for a man who paid him — using a database he was authorized to use, for a purpose he was not. Charged under the CFAA for 'exceeding authorized access,' he was convicted. In 2021 the Supreme Court reversed, 6-3: Justice Barrett's majority adopted a 'gates-up-or-down' reading, holding that one exceeds authorized access only by entering areas of a computer that are off-limits — not by misusing access one already has. The ruling sharply narrowed the CFAA, sparing the millions who breach terms of service or workplace-use policies every day from a federal felony.",
  },
};

const baselinePrecedents: Precedent[] = [
  {
    id: "CFAA-ACCESS",
    title: "The Access Rule",
    era: ERA,
    ...AS("cfaa"),
    baseline: true,
    plainText:
      "Reaching into a protected computer you were never permitted to enter — forcing a gate you hold no key to — is a violation. Unauthorized access: INFRINGES.",
    authenticText:
      "Under the CFAA, accessing a protected computer without authorization — obtaining or altering information in an area to which one has no right of entry — is a violation of 18 U.S.C. §1030(a)(2). Liability turns on whether a gate stood closed to the actor, not on how the actor later used what lay behind an open one.",
  },
  {
    id: "CFAA-COVERAGE",
    title: "The Coverage Rule",
    era: ERA,
    ...AS("cfaa"),
    baseline: true,
    plainText:
      "Public data on an open site, loadable by anyone with no login, is not a protected computer under the Act. There is no gate to exceed. DISMISS.",
    authenticText:
      "Information a site makes available to the general public without any authentication gate is not access-restricted for CFAA purposes; scraping or collecting openly-published data implicates no 'without authorization' or 'exceeds authorized access' prohibition. The Act reaches gated systems, not the open web.",
  },
  {
    id: "CFAA-STANDING",
    title: "The Operator Rule",
    era: ERA,
    ...AS("cfaa"),
    baseline: true,
    plainText:
      "Only the owner or operator of the system accessed may bring a computer-access complaint. A stranger to the machine has no standing. DISMISS.",
    authenticText:
      "A CFAA claim belongs to the party that owns or operates the protected computer at issue. A plaintiff who neither owns nor controls the system — a divested parent, an unrelated brand — lacks standing to allege that its access was exceeded, and the claim fails at the threshold.",
  },
  {
    id: "CFAA-PRIOR",
    title: "The Prior-Access Rule",
    era: ERA,
    ...AS("cfaa"),
    baseline: true,
    plainText:
      "Access that happened before any restriction existed had no gate to cross. If the wall went up only later, the earlier entry violated nothing. DISMISS.",
    authenticText:
      "Where the alleged access predates the imposition of any access control, there was no closed gate to exceed at the time of entry. A restriction added afterward cannot retroactively render lawful, unrestricted access a violation of the Act.",
  },
  {
    id: "CFAA-VENUE",
    title: "The Division Rule",
    era: ERA,
    ...AS("cfaa"),
    baseline: true,
    plainText:
      "This division hears computer-access only. A complaint that is really about copied works or a stolen secret belongs to another body of law. DISMISS.",
    authenticText:
      "The CFAA governs access to protected computers, not the downstream use of the content obtained. A grievance sounding in copyright infringement or trade-secret misappropriation states no computer-access claim and must be dismissed for want of subject-matter — it is the wrong division.",
  },
  {
    id: "CFAA-CREDENTIAL",
    title: "The Credential Rule",
    era: ERA,
    ...AS("cfaa"),
    baseline: true,
    plainText:
      "An access-authorization record that is forged or invalid on its face proves nothing about who could enter. A bogus credential cannot carry the claim. DISMISS.",
    authenticText:
      "Where the authorization record offered to establish the access rules is forged or facially invalid — an impossible issue code, a void seal, a date the system could not bear — it fails as proof of the parties' access rights, and a claim resting on it is dismissed.",
  },
];

const master: MasterModule = {
  chronoIndex: 19,
  precedent: {
    id: "van-buren",
    title: "The Gates Rule",
    era: ERA,
    baseline: false,
    ...AS("cfaa"),
    narrows: ["CFAA-ACCESS"],
    plainText:
      "Using an account you're allowed to use, for a reason you're not, is not hacking. The Act is about GATES, not purposes: you violate it only by reaching into an area you were never permitted to enter. Authorized access misused for a bad purpose is NO violation — DISMISS.",
    authenticText:
      "Under the CFAA, one 'exceeds authorized access' only by accessing areas of a computer that are off-limits to them (a gates-up-or-down inquiry); using authorized access for an improper purpose does not violate the statute (18 U.S.C. §1030).",
    realCase: "Van Buren v. United States (2021)",
    year: 2021,
    realQuote: "An individual 'exceeds authorized access' … by accessing areas that are off limits to him. — Barrett, J.",
  },
  level: {
    id: "L25",
    title: "The Gates Rule",
    era: ERA,
    ...AS("cfaa"),
    workingPrecedentId: "van-buren",
    canonizes: "van-buren",
    synopses,
    boss,
  },
  baselinePrecedents,
};

export default master;
