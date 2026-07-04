/**
 * Master 30 — The Credentialed-Access Rule (boss: Epic Systems Corp. v. Tata
 * Consultancy Services, 2016).
 *
 * Regime: TRADE SECRET. Doctrine taught: a contractor or vendor handed LIMITED portal
 * access for one narrow purpose does not get a license to strip-mine the whole vault.
 * Using valid credentials to download confidential material far outside the granted
 * scope is misappropriation — a password to fix one client's tickets is not a key to
 * the knowledge base. INFRINGES.
 *
 * This is a LATER trade-secret master: the regime's baseline grammar already ships from
 * master 24 (the always-in-play anchor TS-MISAPPROP + the six threshold-gate pages the
 * registry points every gate at). So this module OMITS `baselinePrecedents` entirely and
 * references those ids by string only.
 *
 * Skeleton (checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline FAIR_USE, flip `epic-tata` → INFRINGES (over-reach past the granted scope).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (flagrant theft — no credentials, no scope question).
 *  - DEFENSE           → baseline FAIR_USE, no flip (used the portal squarely within the licensed scope).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded in case-studies/json/39-epic-systems-corp-v-tata-consultancy-services.json.
 */

import type { Case, FactorChip, MasterModule } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "2010s" as const;
const YEAR = 2242;

// --- Evidence-chip presets (the six trade-secret chips; override `value` per case) ---

const tsChips = (
  secret: boolean,
  value: boolean,
  measures: boolean,
  overreach: boolean,
  access: boolean,
  scope: boolean,
): FactorChip[] => [
  mkChip("ts.secret", "Genuinely kept secret?", "Not generally known", "favors-liability", secret),
  mkChip("ts.value", "Valuable because it's secret?", "Independent economic value", "favors-liability", value),
  mkChip("ts.measures", "Reasonable steps to guard it?", "Reasonable secrecy measures", "favors-liability", measures),
  mkChip("ts.overreach", "Took beyond what the access was granted for?", "Access exceeded — took outside the granted scope", "favors-liability", overreach),
  mkChip("ts.access", "Logged in with its own valid credentials?", "Credentialed / authorized login", "favors-defense", access),
  mkChip("ts.scope", "Stayed within the licensed purpose?", "Within the granted scope", "favors-defense", scope),
];

/** Valid login, granted for one narrow job, then downloaded far beyond it → over-reach. */
const overreacher = tsChips(true, true, true, true, true, false);
/** Flagrant outright theft — no credentials, no scope to speak of. */
const flagrant = tsChips(true, true, true, true, false, false);
/** Used the portal squarely within the scope it was licensed for. */
const withinScope = tsChips(true, true, true, false, true, true);
/** Public / readily-ascertainable information — no secret at all. */
const publicInfo = tsChips(false, false, false, false, false, true);
/** A once-real secret that has since leaked to the public. */
const leakedSecret = tsChips(false, true, true, true, false, false);

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) --------

/** Credentialed over-reach: baseline FAIR_USE, flips to INFRINGES once the Credentialed-Access Rule is in force. */
const doctrine = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: overreacher,
  decisiveFactorKeys: ["ts.overreach"],
  controllingPrecedentId: "epic-tata",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "epic-tata", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Flagrant theft — plain misappropriation, no flip needed, no credentials in the picture. */
const plainMisapprop = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: flagrant,
  decisiveFactorKeys: ["ts.overreach"],
  controllingPrecedentId: "TS-MISAPPROP",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Portal used squarely within the licensed scope — a complete answer. */
const defenseScope = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: withinScope,
  decisiveFactorKeys: ["ts.scope"],
  controllingPrecedentId: "TS-MISAPPROP",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — same vendor (Banyan Consulting), opposite stamp ================
  {
    id: "L30-S1",
    caption: "CareVault v. Banyan Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Banyan's on-site consultants were handed a read-only ticket account to close one client's support cases. Over eleven months they bulk-downloaded CareVault's entire proprietary codebase instead.",
    works: {
      original: { title: "CareVault EHR Source", kind: "code", caption: "The confidential platform codebase", year: 2240 },
      accused: { title: "Banyan's export haul", kind: "code", caption: "Pulled on a read-only ticket login", year: 2242 },
    },
    registration: reg("CareVault", "NDA-2240-118", 2240),
    claim: { text: "CareVault's portal logs show a read-only ticket seat pulling the whole codebase; Banyan shrugs that its people 'had a valid login, so it was all fair game.'" },
    ...doctrine,
  },
  {
    id: "L30-S2",
    caption: "Almanac Health v. Banyan Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "On a different engagement, Banyan was retained to configure Almanac's billing module and pulled only the billing-module documents its statement of work licensed. Nothing else left the portal.",
    works: {
      original: { title: "Almanac Billing Docs", kind: "form", caption: "The one module Banyan was retained on", year: 2239 },
      accused: { title: "Banyan's configuration set", kind: "form", caption: "Exactly the licensed documents", year: 2242 },
    },
    registration: reg("Almanac Health", "NDA-2239-204", 2239),
    claim: { text: "Almanac cries theft, but Banyan took only the billing-module docs its statement of work covered — credentialed access used squarely inside the scope it was granted." },
    ...defenseScope,
  },

  // === ON-DOCTRINE — credentialed access, then over-reach far past the granted scope ==
  {
    id: "L30-S3",
    caption: "MedLattice v. Onsite Partners",
    era: ERA,
    year: YEAR,
    summary:
      "Onsite Partners held a configuration login for a single scheduling screen. It used it to clone the full production source archive to a personal repository.",
    works: {
      original: { title: "MedLattice Source Archive", kind: "code", caption: "MedLattice's confidential platform", year: 2240 },
      accused: { title: "Onsite's cloned repo", kind: "code", caption: "Cloned on a configuration login", year: 2242 },
    },
    registration: reg("MedLattice", "NDA-2240-331", 2240),
    claim: { text: "MedLattice traces the whole archive to a login scoped to one screen; Onsite insists 'a working password lets us look at whatever it opens.'" },
    ...doctrine,
  },
  {
    id: "L30-S4",
    caption: "LedgerLoom v. Delphi Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Delphi's support portal access covered one billing module. Its consultants siphoned every other module's design documents along the way.",
    works: {
      original: { title: "LedgerLoom Design Vault", kind: "form", caption: "Confidential specs for all modules", year: 2239 },
      accused: { title: "Delphi's document trove", kind: "form", caption: "Siphoned beyond the licensed module", year: 2242 },
    },
    registration: reg("LedgerLoom", "NDA-2239-556", 2239),
    claim: { text: "LedgerLoom's audit shows a one-module account touching every module's specs; Delphi says being 'inside the portal' licensed the whole thing." },
    ...doctrine,
  },
  {
    id: "L30-S5",
    caption: "BeaconEHR v. Summit Staffing",
    era: ERA,
    year: YEAR,
    summary:
      "Summit's placed staff had a training account meant for the sandbox. They walked out with the production design-document vault instead.",
    works: {
      original: { title: "BeaconEHR Design Docs", kind: "form", caption: "Beacon's confidential architecture", year: 2240 },
      accused: { title: "Summit's exported vault", kind: "form", caption: "Taken on a training account", year: 2242 },
    },
    registration: reg("BeaconEHR", "NDA-2240-770", 2240),
    claim: { text: "Beacon shows the design vault exported from a training login; Summit maintains a credential 'the client itself issued' can't be a trespass." },
    ...doctrine,
  },
  {
    id: "L30-S6",
    caption: "ChartSpring v. Keystone Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Keystone was engaged to triage one hospital's tickets. Its consultants downloaded thousands of ChartSpring internal specifications having nothing to do with that hospital.",
    works: {
      original: { title: "ChartSpring Internal Specs", kind: "form", caption: "Confidential platform documentation", year: 2239 },
      accused: { title: "Keystone's spec dump", kind: "form", caption: "Thousands of files past the remit", year: 2242 },
    },
    registration: reg("ChartSpring", "NDA-2239-889", 2239),
    claim: { text: "ChartSpring counts thousands of specs pulled by a ticket-triage account; Keystone says the portal 'never told us to stop, so we didn't.'" },
    ...doctrine,
  },
  {
    id: "L30-S7",
    caption: "ScribeWell v. Vantage Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Vantage held an API key issued only for billing calls. It scripted the key to scrape ScribeWell's entire internal knowledge base overnight.",
    works: {
      original: { title: "ScribeWell Knowledge Base", kind: "form", caption: "The confidential internal wiki", year: 2240 },
      accused: { title: "Vantage's scraped mirror", kind: "form", caption: "Harvested on a billing API key", year: 2242 },
    },
    registration: reg("ScribeWell", "NDA-2240-140", 2240),
    claim: { text: "ScribeWell shows the billing key hammering endpoints it was never issued for; Vantage insists 'the key worked, so we were authorized.'" },
    ...doctrine,
  },
  {
    id: "L30-S8",
    caption: "CliniCore v. Meridian Systems",
    era: ERA,
    year: YEAR,
    summary:
      "Meridian's sandbox credentials were for a scrubbed test database. Its people used them to reach and copy the live production schema secrets.",
    works: {
      original: { title: "CliniCore Production Schema", kind: "code", caption: "Confidential data-model internals", year: 2239 },
      accused: { title: "Meridian's schema copy", kind: "code", caption: "Reached from a sandbox login", year: 2242 },
    },
    registration: reg("CliniCore", "NDA-2239-451", 2239),
    claim: { text: "CliniCore's logs show sandbox creds reaching production; Meridian says a login 'the client set up for us' can't be over-reach." },
    ...doctrine,
  },
  {
    id: "L30-S9",
    caption: "SutureSoft v. Apex Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Apex had a helpdesk seat for password resets. Its consultants used it to pull the surgical-device firmware repository in full.",
    works: {
      original: { title: "SutureSoft Firmware Repo", kind: "code", caption: "Confidential device control code", year: 2240 },
      accused: { title: "Apex's firmware pull", kind: "code", caption: "Taken on a helpdesk seat", year: 2242 },
    },
    registration: reg("SutureSoft", "NDA-2240-662", 2240),
    claim: { text: "SutureSoft shows a password-reset seat cloning the firmware repo; Apex protests that 'access is access' once the client hands over a badge." },
    ...doctrine,
  },
  {
    id: "L30-S10",
    caption: "PatientKey v. Cornerstone Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Cornerstone's read access covered a public FAQ area. Its consultants navigated from there into the encryption-design documents and exfiltrated them.",
    works: {
      original: { title: "PatientKey Encryption Design", kind: "form", caption: "Confidential security architecture", year: 2239 },
      accused: { title: "Cornerstone's design copy", kind: "form", caption: "Reached from a FAQ login", year: 2242 },
    },
    registration: reg("PatientKey", "NDA-2239-773", 2239),
    claim: { text: "PatientKey shows a FAQ-only login wandering into the security vault; Cornerstone says nothing 'physically stopped' it, so it was allowed." },
    ...doctrine,
  },
  {
    id: "L30-S11",
    caption: "VitalStack v. Ironwood Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Ironwood's vendor portal existed to push software updates. It reversed the connection to download VitalStack's confidential algorithm library.",
    works: {
      original: { title: "VitalStack Algorithm Library", kind: "code", caption: "Confidential proprietary routines", year: 2240 },
      accused: { title: "Ironwood's library copy", kind: "code", caption: "Pulled through an update portal", year: 2242 },
    },
    registration: reg("VitalStack", "NDA-2240-118", 2240),
    claim: { text: "VitalStack shows an update channel running in reverse to drain the algorithm library; Ironwood insists a maintenance login 'covers maintenance work.'" },
    ...doctrine,
  },
  {
    id: "L30-S12",
    caption: "CoreChart v. Beltway Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Beltway's login was scoped to close a single migration ticket. Its consultants harvested CoreChart's entire document store before the ticket was even resolved.",
    works: {
      original: { title: "CoreChart Document Store", kind: "form", caption: "The confidential internal library", year: 2239 },
      accused: { title: "Beltway's harvested store", kind: "form", caption: "Taken on a one-ticket login", year: 2242 },
    },
    registration: reg("CoreChart", "NDA-2239-330", 2239),
    claim: { text: "CoreChart shows a one-ticket account draining the whole store; Beltway says the ticket 'gave us the run of the system' while it stayed open." },
    ...doctrine,
  },
  {
    id: "L30-S13",
    caption: "HealthKnot v. Halcyon Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Halcyon's config credentials were for a display setting. It used them to take HealthKnot's proprietary interoperability maps — the crown jewels.",
    works: {
      original: { title: "HealthKnot Interop Maps", kind: "form", caption: "Confidential integration internals", year: 2240 },
      accused: { title: "Halcyon's map copy", kind: "form", caption: "Taken on a display-setting login", year: 2242 },
    },
    registration: reg("HealthKnot", "NDA-2240-448", 2240),
    claim: { text: "HealthKnot shows a cosmetic-config login lifting the interoperability maps; Halcyon says the client 'trusted us with a password, so we used it.'" },
    ...doctrine,
  },
  {
    id: "L30-S14",
    caption: "RxMesh v. Provident Systems",
    era: ERA,
    year: YEAR,
    summary:
      "Provident's access was limited to the pharmacy module for one client. It pulled the full formulary engine and its tuning tables besides.",
    works: {
      original: { title: "RxMesh Formulary Engine", kind: "code", caption: "Confidential dispensing logic", year: 2239 },
      accused: { title: "Provident's engine copy", kind: "code", caption: "Pulled past the pharmacy module", year: 2242 },
    },
    registration: reg("RxMesh", "NDA-2239-661", 2239),
    claim: { text: "RxMesh shows a single-module account cloning the whole engine; Provident says once it was 'inside the portal' the rest was fair use of the login." },
    ...doctrine,
  },
  {
    id: "L30-S15",
    caption: "PortalWorks v. Northgate Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Northgate's integration login was for reading endpoint stubs. It siphoned PortalWorks's confidential routing internals instead.",
    works: {
      original: { title: "PortalWorks Routing Internals", kind: "code", caption: "Confidential message-routing code", year: 2240 },
      accused: { title: "Northgate's routing copy", kind: "code", caption: "Siphoned on an integration login", year: 2242 },
    },
    registration: reg("PortalWorks", "NDA-2240-208", 2240),
    claim: { text: "PortalWorks shows a stub-reading login draining the routing core; Northgate insists 'the credential opened the door, so we walked in.'" },
    ...doctrine,
  },
  {
    id: "L30-S16",
    caption: "ClaimHarbor v. Sable Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Sable's claims-desk access was for processing intake forms. It downloaded ClaimHarbor's confidential fraud-scoring model in full.",
    works: {
      original: { title: "ClaimHarbor Fraud Model", kind: "code", caption: "Confidential scoring algorithm", year: 2239 },
      accused: { title: "Sable's model copy", kind: "code", caption: "Taken on a claims-desk login", year: 2242 },
    },
    registration: reg("ClaimHarbor", "NDA-2239-119", 2239),
    claim: { text: "ClaimHarbor shows an intake account exporting the scoring model; Sable says the model 'was on a server we could reach, so reaching it was allowed.'" },
    ...doctrine,
  },
  {
    id: "L30-S17",
    caption: "DoseGrid v. Consultant Ferro",
    era: ERA,
    year: YEAR,
    summary:
      "Ferro, a placed consultant with a support login, copied DoseGrid's dosing-algorithm files during a routine ticket, weeks before decamping to a rival.",
    works: {
      original: { title: "DoseGrid Dosing Algorithm", kind: "code", caption: "DoseGrid's confidential logic", year: 2240 },
      accused: { title: "Ferro's algorithm copy", kind: "code", caption: "Taken during a routine ticket", year: 2242 },
    },
    registration: reg("DoseGrid", "NDA-2240-337", 2240),
    claim: { text: "DoseGrid shows the dosing files copied under Ferro's support login; he says a consultant 'may keep whatever the client let him see.'" },
    ...doctrine,
  },
  {
    id: "L30-S18",
    caption: "NurseNet v. Consultant Alvi",
    era: ERA,
    year: YEAR,
    summary:
      "Alvi had an onsite badge and a portal seat for shift-board fixes. He exported NurseNet's scheduling engine wholesale on his last week.",
    works: {
      original: { title: "NurseNet Scheduling Engine", kind: "code", caption: "NurseNet's confidential optimizer", year: 2239 },
      accused: { title: "Alvi's engine export", kind: "code", caption: "Taken on a shift-board login", year: 2242 },
    },
    registration: reg("NurseNet", "NDA-2239-514", 2239),
    claim: { text: "NurseNet shows the scheduling engine exported on Alvi's shift-board seat; he insists a login 'issued in his name is his to use however.'" },
    ...doctrine,
  },
  {
    id: "L30-S19",
    caption: "Pharos Records v. Redwood Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Redwood's support login covered document retrieval for one archive. It pulled the entire archival index — the confidential map of every record — instead.",
    works: {
      original: { title: "Pharos Archival Index", kind: "form", caption: "Confidential index of all records", year: 2240 },
      accused: { title: "Redwood's index copy", kind: "form", caption: "Pulled past the one archive", year: 2242 },
    },
    registration: reg("Pharos Records", "NDA-2240-773", 2240),
    claim: { text: "Pharos shows a single-archive login lifting the master index; Redwood says the index 'was retrievable, so retrieving it was within our rights.'" },
    ...doctrine,
  },
  {
    id: "L30-S20",
    caption: "TriageWorks v. Consultant Boyd",
    era: ERA,
    year: YEAR,
    summary:
      "Boyd's read-only triage account let him view acuity scores. He downloaded the confidential acuity model behind them and carried it to a competitor.",
    works: {
      original: { title: "TriageWorks Acuity Model", kind: "code", caption: "TriageWorks's confidential model", year: 2239 },
      accused: { title: "Boyd's model copy", kind: "code", caption: "Taken on a read-only account", year: 2242 },
    },
    registration: reg("TriageWorks", "NDA-2239-452", 2239),
    claim: { text: "TriageWorks shows the acuity model pulled under a view-only login; Boyd says 'if the screen showed it to me, it was mine to take.'" },
    ...doctrine,
  },
  {
    id: "L30-S21",
    caption: "LabLattice v. Granite Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Granite's lab-module portal seat was for connecting one analyzer. It siphoned LabLattice's full assay-pipeline source in the background.",
    works: {
      original: { title: "LabLattice Assay Pipeline", kind: "code", caption: "Confidential analysis source", year: 2240 },
      accused: { title: "Granite's pipeline copy", kind: "code", caption: "Siphoned on a lab-module login", year: 2242 },
    },
    registration: reg("LabLattice", "NDA-2240-909", 2240),
    claim: { text: "LabLattice shows a one-analyzer login draining the assay source; Granite insists the portal 'let us in, and the rest followed.'" },
    ...doctrine,
  },

  // === DEFENSE — the portal used squarely within the granted scope → FAIR MEANS =======
  {
    id: "L30-S22",
    caption: "MeadowMed v. Onsite Partners",
    era: ERA,
    year: YEAR,
    summary:
      "Onsite used its portal seat exactly as the contract described — reading and updating the two screens it was retained to maintain, and nothing beyond them.",
    works: {
      original: { title: "MeadowMed Screens", kind: "form", caption: "The two screens under contract", year: 2239 },
      accused: { title: "Onsite's work log", kind: "form", caption: "Exactly the licensed screens", year: 2242 },
    },
    registration: reg("MeadowMed", "NDA-2239-556", 2239),
    claim: { text: "MeadowMed calls it theft, but Onsite touched only the two screens its contract named — credentialed access used inside the very scope it was granted." },
    ...defenseScope,
  },
  {
    id: "L30-S23",
    caption: "Cardinal Charts v. Delphi Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Delphi pulled only the API documents it was explicitly authorized to read, logging each access against its ticket. The audit trail matches the statement of work line for line.",
    works: {
      original: { title: "Cardinal API Docs", kind: "form", caption: "The authorized documentation set", year: 2240 },
      accused: { title: "Delphi's reference set", kind: "form", caption: "Only the licensed API docs", year: 2242 },
    },
    registration: reg("Cardinal Charts", "NDA-2240-770", 2240),
    claim: { text: "Cardinal cries misappropriation, but Delphi's access log maps cleanly to the API docs its contract authorized — nothing taken outside the granted scope." },
    ...defenseScope,
  },
  {
    id: "L30-S24",
    caption: "Solace Health v. Keystone Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Keystone downloaded only the scrubbed sandbox sample data it was expressly granted for testing. It never touched a production record.",
    works: {
      original: { title: "Solace Sandbox Data", kind: "form", caption: "The granted test dataset", year: 2239 },
      accused: { title: "Keystone's test copy", kind: "form", caption: "Only the sandbox samples", year: 2242 },
    },
    registration: reg("Solace Health", "NDA-2239-889", 2239),
    claim: { text: "Solace sues over the sandbox pull, but that scrubbed sample set is exactly what Keystone's engagement authorized — access used within the licensed purpose." },
    ...defenseScope,
  },
  {
    id: "L30-S25",
    caption: "Willow EHR v. Vantage Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Vantage accessed only the module it was retained to maintain, working from the very credentials Willow issued for that module and no other.",
    works: {
      original: { title: "Willow Module", kind: "code", caption: "The one module under contract", year: 2240 },
      accused: { title: "Vantage's maintenance work", kind: "code", caption: "Confined to the retained module", year: 2242 },
    },
    registration: reg("Willow EHR", "NDA-2240-140", 2240),
    claim: { text: "Willow calls it a breach, but Vantage stayed inside the single module its credentials were scoped to — authorized access, used as authorized." },
    ...defenseScope,
  },
  {
    id: "L30-S26",
    caption: "Anchor Clinical v. Meridian Systems",
    era: ERA,
    year: YEAR,
    summary:
      "Meridian exported only what its statement of work licensed — the integration specs for one interface — with every file matched to an approved line item.",
    works: {
      original: { title: "Anchor Interface Specs", kind: "form", caption: "The licensed integration docs", year: 2239 },
      accused: { title: "Meridian's spec set", kind: "form", caption: "Only the approved line items", year: 2242 },
    },
    registration: reg("Anchor Clinical", "NDA-2239-330", 2239),
    claim: { text: "Anchor cries theft, but every file Meridian exported ties to an approved line item on the SOW — credentialed access kept inside the granted scope." },
    ...defenseScope,
  },
  {
    id: "L30-S27",
    caption: "Bramble Health v. Apex Integrators",
    era: ERA,
    year: YEAR,
    summary:
      "Apex worked entirely within its read-only scope, viewing what it needed to answer tickets and downloading nothing at all. There was no export.",
    works: {
      original: { title: "Bramble Support Portal", kind: "form", caption: "The read-only ticket view", year: 2240 },
      accused: { title: "Apex's ticket work", kind: "form", caption: "Viewed only, nothing taken", year: 2242 },
    },
    registration: reg("Bramble Health", "NDA-2240-118", 2240),
    claim: { text: "Bramble alleges misappropriation, but Apex only ever viewed tickets within its read-only grant and exported nothing — access used squarely within scope." },
    ...defenseScope,
  },

  // === COUNTER-EXAMPLES — flagrant theft: no credentials, no scope question → INFRINGES
  {
    id: "L30-S28",
    caption: "CareVault v. NightPort",
    era: ERA,
    year: YEAR,
    summary:
      "NightPort had no account of any kind. It breached CareVault's portal after hours and dumped the whole vault. No login, no consent — a straight break-in.",
    works: {
      original: { title: "CareVault Vault", kind: "code", caption: "CareVault's confidential store", year: 2240 },
      accused: { title: "NightPort dump", kind: "code", caption: "Exfiltrated in an after-hours breach", year: 2242 },
    },
    registration: reg("CareVault", "NDA-2240-118", 2240),
    claim: { text: "CareVault's intrusion logs show NightPort breaching the portal with no credentials and dumping the vault — a naked hack. Misappropriation could not be plainer." },
    ...plainMisapprop,
  },
  {
    id: "L30-S29",
    caption: "LedgerLoom v. Creddump",
    era: ERA,
    year: YEAR,
    summary:
      "Creddump phished an administrator's password, logged in under the stolen identity, and exfiltrated LedgerLoom's source. The credentials were never its own.",
    works: {
      original: { title: "LedgerLoom Source", kind: "code", caption: "LedgerLoom's confidential code", year: 2239 },
      accused: { title: "Creddump copy", kind: "code", caption: "Taken on phished credentials", year: 2242 },
    },
    registration: reg("LedgerLoom", "NDA-2239-556", 2239),
    claim: { text: "LedgerLoom shows the phishing page and a session under a stolen admin identity. Grabbing the source under someone else's password is misappropriation, full stop." },
    ...plainMisapprop,
  },
  {
    id: "L30-S30",
    caption: "BeaconEHR v. Bribeline",
    era: ERA,
    year: YEAR,
    summary:
      "Bribeline paid a Beacon employee to hand over the design documents. No portal, no login — cash for secrets.",
    works: {
      original: { title: "BeaconEHR Design Docs", kind: "form", caption: "Beacon's confidential architecture", year: 2240 },
      accused: { title: "Bribeline's copy", kind: "form", caption: "Bought through a bribed insider", year: 2242 },
    },
    registration: reg("BeaconEHR", "NDA-2240-770", 2240),
    claim: { text: "Beacon produces the payment trail: Bribeline bribed an employee to deliver the design docs. Acquisition by bribery is misappropriation on its face." },
    ...plainMisapprop,
  },
  {
    id: "L30-S31",
    caption: "RxMesh v. Backdoor Labs",
    era: ERA,
    year: YEAR,
    summary:
      "Backdoor Labs planted malware on an RxMesh server and quietly siphoned the formulary engine over months. There was never any authorization to exceed.",
    works: {
      original: { title: "RxMesh Formulary Engine", kind: "code", caption: "RxMesh's confidential logic", year: 2239 },
      accused: { title: "Backdoor's exfiltration", kind: "code", caption: "Siphoned by planted malware", year: 2242 },
    },
    registration: reg("RxMesh", "NDA-2239-661", 2239),
    claim: { text: "RxMesh's forensic report shows Backdoor's malware quietly draining the engine. Acquisition by intrusion tooling is misappropriation by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L30-S32",
    caption: "CliniCore v. Snoopware",
    era: ERA,
    year: YEAR,
    summary:
      "A planted mole inside CliniCore copied the production schema secrets to order and sold them to Snoopware, which knew exactly what it was buying.",
    works: {
      original: { title: "CliniCore Schema Secrets", kind: "code", caption: "CliniCore's confidential internals", year: 2240 },
      accused: { title: "Snoopware's copy", kind: "code", caption: "Bought from a planted mole", year: 2242 },
    },
    registration: reg("CliniCore", "NDA-2240-451", 2240),
    claim: { text: "CliniCore traces the schema to a mole who copied it on demand and sold it. A buyer who knew it was stolen took it by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L30-S33",
    caption: "HealthKnot v. CrashGate",
    era: ERA,
    year: YEAR,
    summary:
      "GateCrash physically broke into HealthKnot's server room overnight and walked out with the drives holding the interoperability maps.",
    works: {
      original: { title: "HealthKnot Interop Maps", kind: "form", caption: "HealthKnot's confidential internals", year: 2239 },
      accused: { title: "CrashGate haul", kind: "form", caption: "Taken in a physical break-in", year: 2242 },
    },
    registration: reg("HealthKnot", "NDA-2239-448", 2239),
    claim: { text: "HealthKnot shows the forced door and the missing drives. Physically breaking in to carry off the servers is acquisition by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L30-S34",
    caption: "PortalWorks v. SpoofGate",
    era: ERA,
    year: YEAR,
    summary:
      "SpoofGate stood up a fake login page, harvested a PortalWorks engineer's credentials, and pulled the routing internals under the spoofed session.",
    works: {
      original: { title: "PortalWorks Routing Internals", kind: "code", caption: "PortalWorks's confidential code", year: 2240 },
      accused: { title: "SpoofGate copy", kind: "code", caption: "Taken on spoofed credentials", year: 2242 },
    },
    registration: reg("PortalWorks", "NDA-2240-208", 2240),
    claim: { text: "PortalWorks shows the spoofed page and a session under stolen credentials. Grabbing the internals by deception is acquisition by improper means." },
    ...plainMisapprop,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ============================
  // Not a secret at all (public / readily ascertainable) — TS-SECRECY.
  {
    id: "L30-S35",
    caption: "CareVault v. OpenLedger",
    era: ERA,
    year: YEAR,
    summary:
      "CareVault sues over a 'secret' billing method — but that very method is laid out, step for step, in CareVault's own published patent.",
    works: {
      original: { title: "Billing Method", kind: "form", caption: "Described in a published patent", year: 2236 },
      accused: { title: "OpenLedger's method", kind: "form", caption: "The same published method", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("CareVault", "NDA-2236-118", 2236),
    claim: { text: "CareVault calls the method 'our crown-jewel secret,' but it is spelled out in CareVault's own published patent. Public knowledge is not a trade secret." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L30-S36",
    caption: "MedLattice v. Commons Health",
    era: ERA,
    year: YEAR,
    summary:
      "MedLattice claims a 'secret' data schema — but the identical schema is a free download from a public healthcare-interoperability standard.",
    works: {
      original: { title: "Data Schema", kind: "form", caption: "A public interoperability standard", year: 2237 },
      accused: { title: "Commons schema", kind: "form", caption: "The same public download", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("MedLattice", "NDA-2237-770", 2237),
    claim: { text: "MedLattice insists the schema is 'proprietary,' but anyone can download the very same standard for free. Readily ascertainable — no secret at all." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Secrecy since lost (disclosed to the public) — TS-PUBLIC.
  {
    id: "L30-S37",
    caption: "LedgerLoom v. Latecomer Systems",
    era: ERA,
    year: YEAR,
    summary:
      "LedgerLoom's routing formula was once a real secret — until LedgerLoom itself published it in a conference paper two years ago. The cat is out of the bag.",
    works: {
      original: { title: "Routing Formula", kind: "form", caption: "Published by LedgerLoom in 2240", year: 2240 },
      accused: { title: "Latecomer build", kind: "form", caption: "Built from the published paper", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    inPublicDomain: true,
    factorChips: leakedSecret,
    registration: reg("LedgerLoom", "NDA-2238-556", 2238),
    claim: { text: "LedgerLoom sues on a formula it printed in a conference paper two years back. Once disclosed to the public without restriction, a secret is gone for good." },
    controllingPrecedentId: "TS-PUBLIC",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Broken chain of ownership — TS-OWNERSHIP.
  {
    id: "L30-S38",
    caption: "ChartSpring v. Claimant Labs",
    era: ERA,
    year: YEAR,
    summary:
      "ChartSpring sues over a documentation secret — but its own paperwork shows it sold that asset, outright, to another firm three years ago.",
    works: {
      original: { title: "Documentation Secret", kind: "form", caption: "A secret ChartSpring already sold", year: 2238 },
      accused: { title: "Claimant's docs", kind: "form", caption: "The rival's accused material", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: flagrant,
    registration: reg("Meridian Health (assignee)", "NDA-2238-889", 2238),
    claim: { text: "ChartSpring sues on a secret its own records show it sold to another firm three years ago. It no longer owns it. Broken chain of title." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L30-S39",
    caption: "BeaconEHR v. Successor Systems",
    era: ERA,
    year: YEAR,
    summary:
      "Beacon claims a design secret it says it inherited in a merger — but the assignment was never completed, and the secret still belongs to the predecessor.",
    works: {
      original: { title: "Design Secret", kind: "form", caption: "A secret with an incomplete assignment", year: 2239 },
      accused: { title: "Successor's design", kind: "form", caption: "The rival's accused material", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: flagrant,
    registration: reg("Beacon Predecessor Co.", "NDA-2239-140", 2239),
    claim: { text: "Beacon says it inherited the secret in a merger, but the assignment was never completed — the predecessor still owns it. Beacon lacks standing." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Independent development, earlier — TS-PRIORITY.
  {
    id: "L30-S40",
    caption: "VitalStack v. Priorbuilt Systems",
    era: ERA,
    year: YEAR,
    summary:
      "VitalStack says Priorbuilt copied its algorithm library — but Priorbuilt demonstrably built and shipped that library three years before VitalStack's ever existed.",
    works: {
      original: { title: "VitalStack library", kind: "code", caption: "Built by VitalStack in 2240", year: 2240 },
      accused: { title: "Priorbuilt library", kind: "code", caption: "Shipped independently in 2237", year: 2237 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: withinScope,
    registration: reg("VitalStack", "NDA-2240-451", 2240),
    claim: { text: "VitalStack cries copying, but Priorbuilt's library shipped in 2237 — three years before VitalStack's. The earlier, independent build took nothing." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L30-S41",
    caption: "CliniCore v. Elder Systems",
    era: ERA,
    year: YEAR,
    summary:
      "CliniCore accuses Elder of lifting its data model — but Elder's version-control history, dated and signed, shows the same model in use years earlier.",
    works: {
      original: { title: "CliniCore model", kind: "code", caption: "Documented by CliniCore in 2240", year: 2240 },
      accused: { title: "Elder model", kind: "code", caption: "In Elder's history since 2236", year: 2236 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: withinScope,
    registration: reg("CliniCore", "NDA-2240-118", 2240),
    claim: { text: "CliniCore says Elder copied its model, but Elder's dated, signed commit history shows the same design years earlier. Independent development — and first." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Wrong division (really a patent gripe) — TS-VENUE.
  {
    id: "L30-S42",
    caption: "SutureSoft v. Rival Devices",
    era: ERA,
    year: YEAR,
    summary:
      "SutureSoft's real complaint is that a rival's surgical stapler practices its patented mechanism. A published patent is the opposite of a secret — and this is the wrong division.",
    works: {
      original: { title: "Patented Stapler", kind: "form", caption: "A publicly patented device", year: 2234 },
      accused: { title: "Rival's stapler", kind: "form", caption: "Accused of practicing the patent", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    wrongBodyOfLaw: true,
    factorChips: flagrant,
    registration: reg("SutureSoft", "—", 2234),
    claim: { text: "SutureSoft says the rival copied its patented stapler mechanism. Infringing a published patent is a patent matter — wrong division for the Trade Secrets desk." },
    controllingPrecedentId: "TS-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Forged confidentiality record — TS-SEAL.
  {
    id: "L30-S43",
    caption: "PatientKey v. Forged NDA",
    era: ERA,
    year: YEAR,
    summary:
      "PatientKey waves an NDA to prove the duty of confidence — but the certificate bears an impossible number format and a seal the registry never issued.",
    works: {
      original: { title: "Security Secret", kind: "form", caption: "Allegedly under NDA", year: 2239 },
      accused: { title: "Accused design", kind: "form", caption: "The rival's design", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    factorChips: flagrant,
    registration: reg("PatientKey", "NDA-9-XX-000-000", 2239, false),
    claim: { text: "PatientKey's NDA carries an impossible number and a seal the registry never issued. The confidentiality record is forged on its face — nothing supports the duty." },
    controllingPrecedentId: "TS-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — litigant cites the wrong rule; the engine grades the true one ===
  {
    id: "L30-S44",
    caption: "Cardinal Charts v. Ledger Consulting",
    era: ERA,
    year: YEAR,
    summary:
      "Ledger Consulting stayed squarely inside its licensed module, taking only the docs its contract named. Cardinal cites the Credentialed-Access Rule anyway, calling in-scope work an 'over-reach.'",
    works: {
      original: { title: "Cardinal Module Docs", kind: "form", caption: "The licensed documentation set", year: 2239 },
      accused: { title: "Ledger's reference set", kind: "form", caption: "Only the in-scope documents", year: 2242 },
    },
    ...defenseScope,
    claim: {
      text: "Cardinal cites the Credentialed-Access Rule to brand Ledger's in-scope work an over-reach — but Ledger took only what its contract licensed. Access used within the granted scope is no misappropriation.",
      citedPrecedentId: "epic-tata",
      citedCorrectly: false,
    },
  },
  {
    id: "L30-S45",
    caption: "RxMesh v. Republish Co.",
    era: ERA,
    year: YEAR,
    summary:
      "RxMesh cites the Misappropriation Rule as if the data were stolen — but the 'secret' formulary list has been public on an open drug registry all along. Nothing was ever a secret to take.",
    works: {
      original: { title: "Open Formulary List", kind: "form", caption: "Public data, freely available", year: 2237 },
      accused: { title: "Republish dataset", kind: "form", caption: "The same public data", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("RxMesh", "NDA-2237-661", 2237),
    claim: {
      text: "RxMesh cites the Misappropriation Rule to cry theft — but the formulary list has been public on an open registry all along. There is no secret to misappropriate.",
      citedPrecedentId: "TS-MISAPPROP",
      citedCorrectly: false,
    },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L30-S46",
    caption: "HealthKnot v. Breachwork",
    era: ERA,
    year: YEAR,
    summary:
      "Breachwork never held any credentials at all — it breached the network and dumped the vault. HealthKnot cites the Credentialed-Access Rule as if scope were the issue; the plain Misappropriation Rule controls.",
    works: {
      original: { title: "HealthKnot Vault", kind: "code", caption: "HealthKnot's confidential store", year: 2240 },
      accused: { title: "Breachwork dump", kind: "code", caption: "Exfiltrated in a network breach", year: 2242 },
    },
    ...plainMisapprop,
    claim: {
      text: "HealthKnot cites the Credentialed-Access Rule as if the question were scope — but Breachwork had no credentials at all and simply broke in. That is plain misappropriation by improper means. INFRINGES.",
      citedPrecedentId: "epic-tata",
      citedCorrectly: false,
    },
  },
];

const boss: Case = {
  id: "L30-BOSS",
  caption: "Epic Systems v. Tata Consultancy Services",
  era: ERA,
  year: YEAR,
  summary:
    "Consultants placed on-site were given credentialed access to a support portal to work their own clients' tickets. Over years, they used those logins to download thousands of confidential documents — trade secrets and proprietary healthcare-software documentation — far beyond any client's needs. They say they were authorized to log in. The company says a password to fix one client's tickets is not a license to strip-mine the vault.",
  works: {
    original: { title: "The UserWeb Downloads", kind: "form", caption: "Thousands of confidential documents", year: 2240 },
    accused: { title: "The consulting firm's trove", kind: "code", caption: "Pulled on credentialed portal access", year: 2242 },
  },
  ...AS("trade-secret"),
  ...clean,
  factorChips: overreacher,
  decisiveFactorKeys: ["ts.overreach"],
  registration: reg("Epic Systems Corporation", "NDA-2240-001", 2240),
  claim: {
    text: "The company shows a forensic record of thousands of confidential files pulled from its support portal by consultants whose credentials were scoped to a single client's tickets; they insist they 'were authorized to log in.' Authorization to log in was never authorization to take the vault.",
  },
  controllingPrecedentId: "epic-tata",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "epic-tata", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "Epic Systems Corp. v. Tata Consultancy Services (2016)",
    text: "A jury found that Tata Consultancy Services employees, placed on-site as consultants, used credentialed access to Epic's UserWeb support portal to download thousands of confidential documents — including trade secrets and proprietary healthcare-software documentation — far beyond any client's needs. The jury awarded Epic $940 million (later reduced by the court to $420 million), including punitive damages for willful and malicious misappropriation. Logging in with a valid password was never a license to take everything the portal held.",
  },
};

const master: MasterModule = {
  chronoIndex: 24,
  precedent: {
    id: "epic-tata",
    title: "The Credentialed-Access Rule",
    era: ERA,
    baseline: false,
    ...AS("trade-secret"),
    plainText:
      "A contractor granted limited portal access for one narrow purpose does not get to strip-mine the whole vault. Using valid credentials to download confidential material outside the granted scope is misappropriation — authorization to log in is not a license to take. INFRINGES.",
    authenticText:
      "Authorized credentialed access, granted for a defined and limited purpose, does not license the acquisition of trade secrets outside that scope. A contractor or vendor that exceeds the bounds of its permitted access to download confidential materials misappropriates them, notwithstanding that the login itself was authorized. General authorization to enter a system is not authorization to take what lies beyond the task it was granted for.",
    realCase: "Epic Systems Corp. v. Tata Consultancy Services (2016)",
    year: 2016,
    realQuote: "A password to fix one client's tickets is not a key to the whole vault.",
    narrows: ["TS-MISAPPROP"],
  },
  level: {
    id: "L30",
    title: "The Credentialed-Access Rule",
    era: ERA,
    ...AS("trade-secret"),
    workingPrecedentId: "epic-tata",
    canonizes: "epic-tata",
    synopses,
    boss,
  },
};

export default master;
