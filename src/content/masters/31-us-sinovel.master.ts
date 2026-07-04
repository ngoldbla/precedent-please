/**
 * Master 31 — The Bribed-Insider Rule (boss: United States v. Sinovel Wind Group,
 * 2018).
 *
 * Regime: TRADE SECRET. Doctrine taught: you cannot buy a rival's secrets by paying the
 * rival's own trusted, still-employed insider to steal and smuggle them out. When a firm
 * procures a competitor's protected material by suborning an embedded insider — bribing
 * someone who stays at the victim and exfiltrates specific protected files or source — the
 * acquisition is misappropriation by improper means, however the buyer dresses it up as a
 * "license," a "consultant's know-how," or a "partner's specs." INFRINGES.
 *
 * This is distinct from the Recruited-Insider Rule (master 29): there a rival openly hires
 * away ex-employees to harvest what they remember; here the insider never leaves — they are
 * paid, in place, to smuggle out the protected files.
 *
 * This is a LATER trade-secret master: the regime's baseline grammar already ships from
 * master 24 (the always-in-play anchor TS-MISAPPROP + the six threshold-gate pages the
 * registry points every gate at). So this module OMITS `baselinePrecedents` entirely and
 * references those ids by string only.
 *
 * Skeleton (checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline FAIR_USE, flip `us-sinovel` → INFRINGES (a bribed-insider heist, framed as a legit deal).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (flagrant, undisguised theft — plain misappropriation).
 *  - DEFENSE           → baseline FAIR_USE, no flip (a real license / independent development / reverse engineering).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded in case-studies/json/34-united-states-v-sinovel-wind-group-co.json.
 */

import type { Case, FactorChip, MasterModule } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "2010s" as const;
const YEAR = 2242;

// --- Evidence-chip presets (the six trade-secret chips; override `value` per case) ----

const tsChips = (
  secret: boolean,
  value: boolean,
  measures: boolean,
  suborned: boolean,
  legitimate: boolean,
  reverse: boolean,
): FactorChip[] => [
  mkChip("ts.secret", "Genuinely kept secret?", "Not generally known", "favors-liability", secret),
  mkChip("ts.value", "Valuable because it's secret?", "Independent economic value", "favors-liability", value),
  mkChip("ts.measures", "Reasonable steps to guard it?", "Reasonable secrecy measures", "favors-liability", measures),
  mkChip("ts.suborned", "Bought by paying the rival's embedded insider to smuggle it out?", "Suborned insider — protected files exfiltrated by improper means", "favors-liability", suborned),
  mkChip("ts.legitimate", "Came from a lawful source — a real license or independent development?", "Legitimate acquisition / license / independent development", "favors-defense", legitimate),
  mkChip("ts.reverse", "Reverse-engineered from a publicly sold product?", "Reverse engineering", "favors-defense", reverse),
];

/** A rival buys the secret by bribing the victim's still-embedded insider to exfiltrate it. */
const suborned = tsChips(true, true, true, true, false, false);
/** Flagrant, undisguised theft — improper means never in doubt. */
const flagrant = tsChips(true, true, true, true, false, false);
/** A genuine arm's-length license, or an independent build — a lawful source. */
const legitDeal = tsChips(true, true, true, false, true, false);
/** Reverse-engineered from a publicly sold product. */
const reverseEng = tsChips(true, true, true, false, false, true);
/** Public / readily-ascertainable information — no secret at all. */
const publicInfo = tsChips(false, false, false, false, false, true);
/** A once-real secret that has since leaked to the public. */
const leakedSecret = tsChips(false, true, true, true, false, false);

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) ----------

/** Bribed-insider heist, framed as a legit deal: baseline FAIR_USE, flips to INFRINGES once the rule is in force. */
const doctrine = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: suborned,
  decisiveFactorKeys: ["ts.suborned"],
  controllingPrecedentId: "us-sinovel",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "us-sinovel", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Flagrant, undisguised theft — plain misappropriation, no flip needed. */
const plainMisapprop = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: flagrant,
  decisiveFactorKeys: ["ts.suborned"],
  controllingPrecedentId: "TS-MISAPPROP",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** A real license or an independent build — a complete answer. */
const defenseLegit = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: legitDeal,
  decisiveFactorKeys: ["ts.legitimate"],
  controllingPrecedentId: "TS-MISAPPROP",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

/** Reverse engineering of a publicly sold product — fair means. */
const defenseReverse = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: reverseEng,
  decisiveFactorKeys: ["ts.reverse"],
  controllingPrecedentId: "us-sinovel",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — same turbine maker (GaleWorks), opposite stamp ================
  {
    id: "L31-S1",
    caption: "GaleWorks v. Crossgale Energy",
    era: ERA,
    year: YEAR,
    summary:
      "Crossgale's rival turbines suddenly ran GaleWorks's exact ride-through control code. Crossgale says 'a consultant brought us the know-how' — but that consultant was still on GaleWorks's payroll, paid to smuggle the source out.",
    works: {
      original: { title: "Ride-Through Control Source", kind: "code", caption: "GaleWorks's confidential turbine firmware", year: 2240 },
      accused: { title: "Crossgale's control stack", kind: "code", caption: "Running GaleWorks's exfiltrated source", year: 2242 },
    },
    registration: reg("GaleWorks", "NDA-2240-118", 2240),
    claim: { text: "GaleWorks traces the code to a payment its own embedded engineer took to smuggle out the source; Crossgale calls it 'know-how a consultant lawfully shared.'" },
    ...doctrine,
  },
  {
    id: "L31-S2",
    caption: "GaleWorks v. OpenGale Labs",
    era: ERA,
    year: YEAR,
    summary:
      "OpenGale licensed GaleWorks's control library in a signed, arm's-length deal — royalties paid, terms on file. GaleWorks now sues the very licensee it took the money from.",
    works: {
      original: { title: "GaleWorks Control Library", kind: "code", caption: "Licensed under a signed agreement", year: 2239 },
      accused: { title: "OpenGale's licensed build", kind: "code", caption: "The library used under license", year: 2242 },
    },
    registration: reg("GaleWorks", "NDA-2239-204", 2239),
    claim: { text: "GaleWorks cries theft, but OpenGale holds a signed license and the paid royalties to match — a genuine arm's-length deal, not a heist." },
    ...defenseLegit,
  },

  // === ON-DOCTRINE — the secret bought by suborning the victim's embedded insider =====
  {
    id: "L31-S3",
    caption: "ZephyrDyne v. Cygnus Wind",
    era: ERA,
    year: YEAR,
    summary:
      "Cygnus's turbines gained ZephyrDyne's low-voltage ride-through overnight. Cygnus says 'we licensed it from a partner' — but the files came from a ZephyrDyne engineer paid, in place, to leak them.",
    works: {
      original: { title: "Low-Voltage Ride-Through Firmware", kind: "code", caption: "ZephyrDyne's confidential control code", year: 2240 },
      accused: { title: "Cygnus's ride-through module", kind: "code", caption: "Built on the leaked firmware", year: 2242 },
    },
    registration: reg("ZephyrDyne", "NDA-2240-331", 2240),
    claim: { text: "ZephyrDyne shows a wire transfer to its own still-employed engineer for the firmware; Cygnus insists it 'licensed the technology from a partner.'" },
    ...doctrine,
  },
  {
    id: "L31-S4",
    caption: "TurbaCore v. Halyard Power",
    era: ERA,
    year: YEAR,
    summary:
      "Halyard's new pitch-control system matched TurbaCore's line for line. Halyard says 'a joint-venture partner contributed the specs' — but the specs were smuggled out by a TurbaCore designer on Halyard's secret payroll.",
    works: {
      original: { title: "Pitch-Control Specs", kind: "form", caption: "TurbaCore's confidential blade-pitch design", year: 2239 },
      accused: { title: "Halyard's pitch system", kind: "form", caption: "Built on the smuggled specs", year: 2242 },
    },
    registration: reg("TurbaCore", "NDA-2239-556", 2239),
    claim: { text: "TurbaCore shows its own designer taking Halyard's cash to slip out the pitch specs; Halyard says a 'JV partner shared them fair and square.'" },
    ...doctrine,
  },
  {
    id: "L31-S5",
    caption: "RotorLine v. Windward Dynamics",
    era: ERA,
    year: YEAR,
    summary:
      "Windward's yaw-control code was RotorLine's, to the comment lines. Windward says 'a consultant delivered the module' — the consultant being a RotorLine coder paid to exfiltrate it while still badged in.",
    works: {
      original: { title: "Yaw-Control Code", kind: "code", caption: "RotorLine's confidential source", year: 2240 },
      accused: { title: "Windward's yaw module", kind: "code", caption: "The exfiltrated code, lightly renamed", year: 2242 },
    },
    registration: reg("RotorLine", "NDA-2240-770", 2240),
    claim: { text: "RotorLine matches the comment lines and shows the payment to its badged-in coder; Windward maintains 'a consultant simply delivered a module.'" },
    ...doctrine,
  },
  {
    id: "L31-S6",
    caption: "NacelleWorks v. Trawind Energy",
    era: ERA,
    year: YEAR,
    summary:
      "Trawind's converter firmware booted with NacelleWorks's signature. Trawind says 'we bought a license' — but there is no licensor, only a NacelleWorks technician paid to copy the firmware to a drive.",
    works: {
      original: { title: "Converter Firmware", kind: "code", caption: "NacelleWorks's confidential power code", year: 2239 },
      accused: { title: "Trawind's converter build", kind: "code", caption: "The copied firmware, reflashed", year: 2242 },
    },
    registration: reg("NacelleWorks", "NDA-2239-889", 2239),
    claim: { text: "NacelleWorks shows no licensor exists — only a paid technician who copied the firmware to a drive; Trawind insists it 'holds a valid license.'" },
    ...doctrine,
  },
  {
    id: "L31-S7",
    caption: "PitchGrid v. Skarn Turbines",
    era: ERA,
    year: YEAR,
    summary:
      "Skarn's blade-pitch algorithm was PitchGrid's crown jewel. Skarn says 'a partner contributed it' — the partner being a PitchGrid mathematician paid to email the algorithm out before anyone noticed.",
    works: {
      original: { title: "Blade-Pitch Algorithm", kind: "code", caption: "PitchGrid's confidential control math", year: 2240 },
      accused: { title: "Skarn's pitch algorithm", kind: "code", caption: "The emailed-out algorithm", year: 2242 },
    },
    registration: reg("PitchGrid", "NDA-2240-140", 2240),
    claim: { text: "PitchGrid produces the outbound email its paid mathematician sent Skarn; Skarn says the algorithm 'came from a technology partner.'" },
    ...doctrine,
  },
  {
    id: "L31-S8",
    caption: "StatorCore v. Boreas Power",
    era: ERA,
    year: YEAR,
    summary:
      "Boreas's generator control matched StatorCore's protected source. Boreas says 'an outside consultant wrote it' — but the consultant was a StatorCore engineer, still employed, paid to hand over the repository.",
    works: {
      original: { title: "Generator Control Source", kind: "code", caption: "StatorCore's confidential source", year: 2239 },
      accused: { title: "Boreas's generator stack", kind: "code", caption: "Built on the handed-over repository", year: 2242 },
    },
    registration: reg("StatorCore", "NDA-2239-451", 2239),
    claim: { text: "StatorCore shows its still-employed engineer paid to hand Boreas the whole repository; Boreas insists 'an independent consultant authored the code.'" },
    ...doctrine,
  },
  {
    id: "L31-S9",
    caption: "GustDynamics v. Cygnet Wind",
    era: ERA,
    year: YEAR,
    summary:
      "Cygnet's grid-sync firmware was GustDynamics's, checksum for checksum. Cygnet says 'we licensed it from an integrator' — the integrator being cover for a GustDynamics insider paid to leak the build.",
    works: {
      original: { title: "Grid-Sync Firmware", kind: "code", caption: "GustDynamics's confidential control code", year: 2240 },
      accused: { title: "Cygnet's sync module", kind: "code", caption: "The leaked build, checksum-identical", year: 2242 },
    },
    registration: reg("GustDynamics", "NDA-2240-448", 2240),
    claim: { text: "GustDynamics matches the checksum and traces Cygnet's payment to its own insider; Cygnet says the firmware 'came through a licensed integrator.'" },
    ...doctrine,
  },
  {
    id: "L31-S10",
    caption: "MistralGrid v. Anvil Energy",
    era: ERA,
    year: YEAR,
    summary:
      "Anvil's SCADA platform was MistralGrid's confidential control code. Anvil says 'a partner shared the platform' — but the code walked out on a drive carried by a MistralGrid operator on Anvil's secret retainer.",
    works: {
      original: { title: "SCADA Control Code", kind: "code", caption: "MistralGrid's confidential platform", year: 2239 },
      accused: { title: "Anvil's SCADA build", kind: "code", caption: "The code carried out on a drive", year: 2242 },
    },
    registration: reg("MistralGrid", "NDA-2239-661", 2239),
    claim: { text: "MistralGrid shows its operator on Anvil's secret retainer walking the code out on a drive; Anvil says a 'partner shared the platform openly.'" },
    ...doctrine,
  },
  {
    id: "L31-S11",
    caption: "Spindrift Energy v. Kestrel Turbines",
    era: ERA,
    year: YEAR,
    summary:
      "Kestrel's drivetrain control was Spindrift's protected source. Kestrel says 'a consultant brought it in' — the consultant being a Spindrift developer paid to clone the repository the week before.",
    works: {
      original: { title: "Drivetrain Control Source", kind: "code", caption: "Spindrift's confidential source", year: 2240 },
      accused: { title: "Kestrel's drivetrain stack", kind: "code", caption: "The cloned repository", year: 2242 },
    },
    registration: reg("Spindrift Energy", "NDA-2240-662", 2240),
    claim: { text: "Spindrift shows the clone log and the developer's payout from Kestrel; Kestrel insists 'a consultant lawfully brought the module in.'" },
    ...doctrine,
  },
  {
    id: "L31-S12",
    caption: "HelixWind v. Torrent Power",
    era: ERA,
    year: YEAR,
    summary:
      "Torrent's converter code was HelixWind's, to the byte. Torrent says 'we acquired it in a technology deal' — but the only deal on record is the bribe HelixWind's firmware lead took to leak the source.",
    works: {
      original: { title: "Converter Code", kind: "code", caption: "HelixWind's confidential power-electronics source", year: 2239 },
      accused: { title: "Torrent's converter", kind: "code", caption: "The leaked source, byte-identical", year: 2242 },
    },
    registration: reg("HelixWind", "NDA-2239-330", 2239),
    claim: { text: "HelixWind shows the bribe its firmware lead took; Torrent says the code 'came in through a legitimate technology transaction.'" },
    ...doctrine,
  },
  {
    id: "L31-S13",
    caption: "DraftWorks v. Cirrus Dynamics",
    era: ERA,
    year: YEAR,
    summary:
      "Cirrus's turbine-monitoring firmware was DraftWorks's. Cirrus says 'a partner delivered the design' — the design being pulled out by a DraftWorks technician paid to keep his badge and empty the vault.",
    works: {
      original: { title: "Monitoring Firmware", kind: "code", caption: "DraftWorks's confidential telemetry code", year: 2240 },
      accused: { title: "Cirrus's monitor build", kind: "code", caption: "The emptied-out firmware", year: 2242 },
    },
    registration: reg("DraftWorks", "NDA-2240-337", 2240),
    claim: { text: "DraftWorks shows the paid technician who kept his badge and emptied the vault; Cirrus insists a 'partner delivered the design in the ordinary way.'" },
    ...doctrine,
  },
  {
    id: "L31-S14",
    caption: "CurrentForge v. Solent Wind",
    era: ERA,
    year: YEAR,
    summary:
      "Solent's power-electronics source was CurrentForge's protected code. Solent says 'we bought it under license' — but the license is fiction; a CurrentForge engineer was paid to exfiltrate the source in place.",
    works: {
      original: { title: "Power-Electronics Source", kind: "code", caption: "CurrentForge's confidential source", year: 2239 },
      accused: { title: "Solent's inverter stack", kind: "code", caption: "The exfiltrated source", year: 2242 },
    },
    registration: reg("CurrentForge", "NDA-2239-514", 2239),
    claim: { text: "CurrentForge shows the license does not exist and the engineer's payout does; Solent maintains it 'acquired the source under a valid license.'" },
    ...doctrine,
  },
  {
    id: "L31-S15",
    caption: "PylonWorks v. Zephyra Energy",
    era: ERA,
    year: YEAR,
    summary:
      "Zephyra's inverter firmware was PylonWorks's, to the last register. Zephyra says 'a consultant supplied it' — the consultant being a PylonWorks insider paid to smuggle out the build while still on staff.",
    works: {
      original: { title: "Inverter Firmware", kind: "code", caption: "PylonWorks's confidential control code", year: 2240 },
      accused: { title: "Zephyra's inverter", kind: "code", caption: "The smuggled-out build", year: 2242 },
    },
    registration: reg("PylonWorks", "NDA-2240-773", 2240),
    claim: { text: "PylonWorks shows the insider still on staff and paid to smuggle out the build; Zephyra says 'a consultant supplied the firmware lawfully.'" },
    ...doctrine,
  },
  {
    id: "L31-S16",
    caption: "KilowattWorks v. Marrow Turbines",
    era: ERA,
    year: YEAR,
    summary:
      "Marrow's control-loop source was KilowattWorks's crown jewel. Marrow says 'a JV partner shared it' — but the source came off a KilowattWorks server, copied by an engineer Marrow had quietly bought.",
    works: {
      original: { title: "Control-Loop Source", kind: "code", caption: "KilowattWorks's confidential source", year: 2239 },
      accused: { title: "Marrow's control loop", kind: "code", caption: "The copied source", year: 2242 },
    },
    registration: reg("KilowattWorks", "NDA-2239-119", 2239),
    claim: { text: "KilowattWorks shows the server copy by the engineer Marrow quietly bought; Marrow insists 'a joint-venture partner shared the source.'" },
    ...doctrine,
  },
  {
    id: "L31-S17",
    caption: "TorqueLine v. Gustav Power",
    era: ERA,
    year: YEAR,
    summary:
      "Gustav's gearbox-control code was TorqueLine's. Gustav says 'licensed from a vendor' — but the vendor is a shell, and the code was leaked by a TorqueLine engineer paid to keep working and keep leaking.",
    works: {
      original: { title: "Gearbox-Control Code", kind: "code", caption: "TorqueLine's confidential source", year: 2240 },
      accused: { title: "Gustav's gearbox stack", kind: "code", caption: "The leaked code", year: 2242 },
    },
    registration: reg("TorqueLine", "NDA-2240-208", 2240),
    claim: { text: "TorqueLine shows the vendor is a shell and the engineer was paid to keep leaking; Gustav says it 'licensed the code from a vendor in good faith.'" },
    ...doctrine,
  },
  {
    id: "L31-S18",
    caption: "FluxGale v. Corvus Wind",
    era: ERA,
    year: YEAR,
    summary:
      "Corvus's ride-through firmware was FluxGale's, unmistakably. Corvus says 'a partner brought the design' — the design being exfiltrated by a FluxGale insider Corvus had put on a monthly envelope.",
    works: {
      original: { title: "Ride-Through Firmware", kind: "code", caption: "FluxGale's confidential control code", year: 2239 },
      accused: { title: "Corvus's ride-through build", kind: "code", caption: "The exfiltrated firmware", year: 2242 },
    },
    registration: reg("FluxGale", "NDA-2239-140", 2239),
    claim: { text: "FluxGale shows the monthly envelopes Corvus paid its insider; Corvus insists a 'partner brought the design through proper channels.'" },
    ...doctrine,
  },
  {
    id: "L31-S19",
    caption: "AnemoLabs v. Nimbus Energy",
    era: ERA,
    year: YEAR,
    summary:
      "Nimbus's turbine operating system was AnemoLabs's protected source. Nimbus says 'a consultant delivered it' — the consultant being an AnemoLabs developer paid to smuggle out the OS while still badged.",
    works: {
      original: { title: "Turbine OS Source", kind: "code", caption: "AnemoLabs's confidential operating system", year: 2240 },
      accused: { title: "Nimbus's turbine OS", kind: "code", caption: "The smuggled-out source", year: 2242 },
    },
    registration: reg("AnemoLabs", "NDA-2240-909", 2240),
    claim: { text: "AnemoLabs shows the badged developer paid to smuggle out the OS; Nimbus says 'a consultant delivered the operating system lawfully.'" },
    ...doctrine,
  },
  {
    id: "L31-S20",
    caption: "CycloneCore v. Tramontane Power",
    era: ERA,
    year: YEAR,
    summary:
      "Tramontane's converter control was CycloneCore's protected source. Tramontane says 'acquired via license' — but the license is a fig leaf over the bribe a CycloneCore engineer took to leak the source.",
    works: {
      original: { title: "Converter Control Source", kind: "code", caption: "CycloneCore's confidential source", year: 2239 },
      accused: { title: "Tramontane's converter control", kind: "code", caption: "The leaked source", year: 2242 },
    },
    registration: reg("CycloneCore", "NDA-2239-118", 2239),
    claim: { text: "CycloneCore shows the license is a fig leaf over an engineer's bribe; Tramontane insists it 'acquired the control source under license.'" },
    ...doctrine,
  },

  // === DEFENSE — a real license / independent build / reverse engineering → FAIR MEANS ==
  {
    id: "L31-S21",
    caption: "ZephyrDyne v. Teardown Turbines",
    era: ERA,
    year: YEAR,
    summary:
      "Teardown bought a ZephyrDyne turbine at retail, unbolted the nacelle, and measured the controller's behavior itself. No insider, no files — a hoist, a scope, and patience.",
    works: {
      original: { title: "ZephyrDyne turbine unit", kind: "form", caption: "A turbine sold on the open market", year: 2239 },
      accused: { title: "Teardown's controller", kind: "form", caption: "Rebuilt from a purchased unit", year: 2242 },
    },
    registration: reg("ZephyrDyne", "NDA-2239-556", 2239),
    claim: { text: "ZephyrDyne cries theft, but Teardown bought the turbine and reverse-engineered the controller off it — a lawful route to a secret a product wears in its behavior." },
    ...defenseReverse,
  },
  {
    id: "L31-S22",
    caption: "TurbaCore v. Freewind Research",
    era: ERA,
    year: YEAR,
    summary:
      "Freewind built its pitch-control stack from published grid-code standards and its own bench work, with a team that never touched TurbaCore. A clean-room log shows every source.",
    works: {
      original: { title: "TurbaCore pitch stack", kind: "code", caption: "TurbaCore's confidential control code", year: 2240 },
      accused: { title: "Freewind stack", kind: "code", caption: "Built from public standards", year: 2242 },
    },
    registration: reg("TurbaCore", "NDA-2240-331", 2240),
    claim: { text: "TurbaCore insists 'nobody builds pitch control that well without us,' but Freewind's clean-room log shows a from-scratch build on public standards — independent development." },
    ...defenseLegit,
  },
  {
    id: "L31-S23",
    caption: "RotorLine v. Cleanroom Dynamics",
    era: ERA,
    year: YEAR,
    summary:
      "Cleanroom's yaw controller was designed a year earlier by a walled-off team with no access to RotorLine, documented commit by commit. Parallel invention, not a heist.",
    works: {
      original: { title: "RotorLine yaw code", kind: "code", caption: "RotorLine's confidential source", year: 2240 },
      accused: { title: "Cleanroom yaw controller", kind: "code", caption: "An earlier, independent design", year: 2242 },
    },
    registration: reg("RotorLine", "NDA-2240-770", 2240),
    claim: { text: "RotorLine says the controllers are 'too alike to be chance,' but Cleanroom's dated commit history shows an earlier, independent build — no secret changed hands." },
    ...defenseLegit,
  },
  {
    id: "L31-S24",
    caption: "NacelleWorks v. Bench Turbines",
    era: ERA,
    year: YEAR,
    summary:
      "Bench bought a NacelleWorks nacelle on the open market, stripped the converter, and read its firmware off the chip with a debugger. Everything it learned, the sold unit revealed.",
    works: {
      original: { title: "NacelleWorks nacelle", kind: "form", caption: "A unit sold on the open market", year: 2239 },
      accused: { title: "Bench's converter", kind: "form", caption: "Derived from a purchased nacelle", year: 2242 },
    },
    registration: reg("NacelleWorks", "NDA-2239-889", 2239),
    claim: { text: "NacelleWorks calls the firmware 'stolen,' but Bench bought the nacelle and read the firmware off the chip — reverse engineering of a public product." },
    ...defenseReverse,
  },
  {
    id: "L31-S25",
    caption: "PitchGrid v. Lawful Wind",
    era: ERA,
    year: YEAR,
    summary:
      "Lawful Wind holds a signed, royalty-bearing license to PitchGrid's blade-pitch library — negotiated at arm's length, countersigned by PitchGrid's own counsel. It used exactly what it paid for.",
    works: {
      original: { title: "Blade-Pitch Library", kind: "code", caption: "Licensed under a signed agreement", year: 2240 },
      accused: { title: "Lawful Wind's build", kind: "code", caption: "The library used under license", year: 2242 },
    },
    registration: reg("PitchGrid", "NDA-2240-448", 2240),
    claim: { text: "PitchGrid sues its own licensee, but Lawful Wind's signed license and paid royalties are on file — a genuine arm's-length acquisition, not a misappropriation." },
    ...defenseLegit,
  },
  {
    id: "L31-S26",
    caption: "StatorCore v. Salvage Energy",
    era: ERA,
    year: YEAR,
    summary:
      "Salvage bought a decommissioned StatorCore turbine at public auction and reverse-engineered its generator controller from the salvaged hardware. No insider ever touched it.",
    works: {
      original: { title: "Decommissioned StatorCore unit", kind: "form", caption: "Bought at public auction", year: 2239 },
      accused: { title: "Salvage's controller", kind: "form", caption: "Rebuilt from salvaged hardware", year: 2242 },
    },
    registration: reg("StatorCore", "NDA-2239-451", 2239),
    claim: { text: "StatorCore cries theft, but Salvage bought the retired unit at auction and reverse-engineered the controller from it — a lawful way to learn what the hardware carries." },
    ...defenseReverse,
  },

  // === COUNTER-EXAMPLES — flagrant, undisguised theft → INFRINGES ======================
  {
    id: "L31-S27",
    caption: "GustDynamics v. NightGale",
    era: ERA,
    year: YEAR,
    summary:
      "NightGale breached GustDynamics's servers after hours and exfiltrated the control source. No insider, no deal, no cover story — a straight break-in.",
    works: {
      original: { title: "Control Source", kind: "code", caption: "GustDynamics's confidential code", year: 2240 },
      accused: { title: "NightGale dump", kind: "code", caption: "Stolen in an after-hours breach", year: 2242 },
    },
    registration: reg("GustDynamics", "NDA-2240-448", 2240),
    claim: { text: "GustDynamics's intrusion logs show NightGale breaching its servers and exfiltrating the source — a naked hack. Improper means could not be plainer." },
    ...plainMisapprop,
  },
  {
    id: "L31-S28",
    caption: "MistralGrid v. GraftGrid",
    era: ERA,
    year: YEAR,
    summary:
      "GraftGrid paid a MistralGrid technician to walk the SCADA source out the front door and hand it over in a parking lot. No pretense of a license — just cash for files.",
    works: {
      original: { title: "SCADA Source", kind: "code", caption: "MistralGrid's confidential platform", year: 2239 },
      accused: { title: "GraftGrid copy", kind: "code", caption: "Bought outright in a parking lot", year: 2242 },
    },
    registration: reg("MistralGrid", "NDA-2239-661", 2239),
    claim: { text: "MistralGrid produces the parking-lot handoff and the cash: GraftGrid bought the source outright, no story attached. Acquisition by bribery is misappropriation, full stop." },
    ...plainMisapprop,
  },
  {
    id: "L31-S29",
    caption: "Spindrift Energy v. PhantomWind",
    era: ERA,
    year: YEAR,
    summary:
      "PhantomWind spoofed a login page, harvested a Spindrift engineer's credentials, and downloaded the drivetrain source under a stolen identity.",
    works: {
      original: { title: "Drivetrain Source", kind: "code", caption: "Spindrift's confidential code", year: 2240 },
      accused: { title: "PhantomWind copy", kind: "code", caption: "Downloaded on phished credentials", year: 2242 },
    },
    registration: reg("Spindrift Energy", "NDA-2240-662", 2240),
    claim: { text: "Spindrift shows a phishing page and a session under stolen credentials. Grabbing the source by deception is acquisition by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L31-S30",
    caption: "HelixWind v. Backhaul Labs",
    era: ERA,
    year: YEAR,
    summary:
      "Backhaul Labs planted malware on a HelixWind build server and quietly siphoned the converter firmware over months. There was never any authorization to speak of.",
    works: {
      original: { title: "Converter Firmware", kind: "code", caption: "HelixWind's confidential code", year: 2239 },
      accused: { title: "Backhaul exfiltration", kind: "code", caption: "Siphoned by planted malware", year: 2242 },
    },
    registration: reg("HelixWind", "NDA-2239-330", 2239),
    claim: { text: "HelixWind's forensic report shows Backhaul's malware quietly draining the firmware. Acquisition by intrusion tooling is misappropriation by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L31-S31",
    caption: "CurrentForge v. BreachGale",
    era: ERA,
    year: YEAR,
    summary:
      "BreachGale agents physically broke into CurrentForge's engineering lab overnight and carried off the drives holding the power-electronics source. No login, no insider — a burglary.",
    works: {
      original: { title: "Power-Electronics Source", kind: "code", caption: "CurrentForge's confidential code", year: 2240 },
      accused: { title: "BreachGale haul", kind: "code", caption: "Taken in a physical break-in", year: 2242 },
    },
    registration: reg("CurrentForge", "NDA-2240-514", 2240),
    claim: { text: "CurrentForge shows the forced door and the missing drives. Physically breaking in to carry off the source is acquisition by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L31-S32",
    caption: "PylonWorks v. MoleWorks",
    era: ERA,
    year: YEAR,
    summary:
      "A planted mole inside PylonWorks copied the inverter firmware to order and sold it to MoleWorks, which knew exactly what it was buying — a copy, plainly stolen.",
    works: {
      original: { title: "Inverter Firmware", kind: "code", caption: "PylonWorks's confidential code", year: 2239 },
      accused: { title: "MoleWorks copy", kind: "code", caption: "Bought from a planted mole", year: 2242 },
    },
    registration: reg("PylonWorks", "NDA-2239-773", 2239),
    claim: { text: "PylonWorks traces the firmware to a mole who copied it on demand and sold it. A buyer who knew it was stolen took it by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L31-S33",
    caption: "KilowattWorks v. SpyMast",
    era: ERA,
    year: YEAR,
    summary:
      "SpyMast planted a hidden camera over KilowattWorks's assembly line and filmed the guarded control-board layout it was barred from seeing. Espionage, plain and simple.",
    works: {
      original: { title: "Control-Board Layout", kind: "form", caption: "KilowattWorks's guarded design", year: 2240 },
      accused: { title: "SpyMast footage", kind: "film", caption: "Captured by a hidden camera", year: 2242 },
    },
    registration: reg("KilowattWorks", "NDA-2240-119", 2240),
    claim: { text: "KilowattWorks found the camera SpyMast hid over its line. Surreptitious surveillance to steal a guarded design is textbook improper means." },
    ...plainMisapprop,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ============================
  // Not a secret at all (public / readily ascertainable) — TS-SECRECY.
  {
    id: "L31-S34",
    caption: "TorqueLine v. Openrotor",
    era: ERA,
    year: YEAR,
    summary:
      "TorqueLine sues over a 'secret' gearbox-control method — but the very method is laid out, step for step, in TorqueLine's own published patent.",
    works: {
      original: { title: "Gearbox-Control Method", kind: "form", caption: "Described in a published patent", year: 2236 },
      accused: { title: "Openrotor's method", kind: "form", caption: "The same published method", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("TorqueLine", "NDA-2236-118", 2236),
    claim: { text: "TorqueLine calls the method 'our crown-jewel secret,' but it is spelled out in TorqueLine's own published patent. Public knowledge is not a trade secret." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L31-S35",
    caption: "FluxGale v. Commons Wind",
    era: ERA,
    year: YEAR,
    summary:
      "FluxGale claims a 'secret' ride-through parameter set — but the identical parameters are a free download from a public grid-code standards portal.",
    works: {
      original: { title: "Ride-Through Parameters", kind: "form", caption: "Freely downloadable from a public portal", year: 2237 },
      accused: { title: "Commons parameter set", kind: "form", caption: "The same public download", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("FluxGale", "NDA-2237-140", 2237),
    claim: { text: "FluxGale insists the parameters are 'proprietary,' but anyone can download the very same file from the public grid-code portal. Readily ascertainable — no secret." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Secrecy since lost (disclosed to the public) — TS-PUBLIC.
  {
    id: "L31-S36",
    caption: "AnemoLabs v. Latewind Energy",
    era: ERA,
    year: YEAR,
    summary:
      "AnemoLabs's converter formula was once a real secret — until AnemoLabs itself published it in a peer-reviewed journal two years ago. The cat is out of the bag.",
    works: {
      original: { title: "Converter Formula", kind: "form", caption: "Published by AnemoLabs in 2240", year: 2240 },
      accused: { title: "Latewind build", kind: "form", caption: "Built from the published paper", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    inPublicDomain: true,
    factorChips: leakedSecret,
    registration: reg("AnemoLabs", "NDA-2238-909", 2238),
    claim: { text: "AnemoLabs sues on a formula it printed in a journal two years back. Once disclosed to the public without restriction, a secret is gone for good." },
    controllingPrecedentId: "TS-PUBLIC",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Broken chain of ownership — TS-OWNERSHIP.
  {
    id: "L31-S37",
    caption: "CycloneCore v. Claimant Turbines",
    era: ERA,
    year: YEAR,
    summary:
      "CycloneCore sues over a converter-control secret — but its own paperwork shows it sold that secret, outright, to another firm three years ago.",
    works: {
      original: { title: "Converter-Control Secret", kind: "code", caption: "A secret CycloneCore already sold", year: 2238 },
      accused: { title: "Claimant's control code", kind: "code", caption: "The rival's accused build", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: flagrant,
    registration: reg("Squall Energy (assignee)", "NDA-2238-118", 2238),
    claim: { text: "CycloneCore sues on a control secret its own records show it sold to another firm three years ago. It no longer owns the secret. Broken chain of title." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L31-S38",
    caption: "GaleWorks v. Successor Wind",
    era: ERA,
    year: YEAR,
    summary:
      "GaleWorks claims a firmware secret it says it inherited in a merger — but the assignment was never completed, and the secret still belongs to the predecessor.",
    works: {
      original: { title: "Firmware Secret", kind: "code", caption: "A secret with an incomplete assignment", year: 2239 },
      accused: { title: "Successor's firmware", kind: "code", caption: "The rival's accused build", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: flagrant,
    registration: reg("Windmarrow Predecessor Co.", "NDA-2239-204", 2239),
    claim: { text: "GaleWorks says it inherited the secret in a merger, but the assignment was never completed — the predecessor still owns it. GaleWorks lacks standing." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Independent development, earlier — TS-PRIORITY.
  {
    id: "L31-S39",
    caption: "ZephyrDyne v. Priorgale Dynamics",
    era: ERA,
    year: YEAR,
    summary:
      "ZephyrDyne says Priorgale copied its ride-through firmware — but Priorgale demonstrably built and shipped that firmware three years before ZephyrDyne's ever existed.",
    works: {
      original: { title: "ZephyrDyne firmware", kind: "code", caption: "Built by ZephyrDyne in 2240", year: 2240 },
      accused: { title: "Priorgale firmware", kind: "code", caption: "Shipped independently in 2237", year: 2237 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: legitDeal,
    registration: reg("ZephyrDyne", "NDA-2240-331", 2240),
    claim: { text: "ZephyrDyne cries copying, but Priorgale's firmware shipped in 2237 — three years before ZephyrDyne's. The earlier, independent build took nothing." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L31-S40",
    caption: "TurbaCore v. Foregale Turbines",
    era: ERA,
    year: YEAR,
    summary:
      "TurbaCore accuses Foregale of lifting its pitch design — but Foregale's version-control history, dated and signed, shows the same design in use years earlier.",
    works: {
      original: { title: "TurbaCore pitch design", kind: "code", caption: "Documented by TurbaCore in 2240", year: 2240 },
      accused: { title: "Foregale pitch design", kind: "code", caption: "In Foregale's history since 2236", year: 2236 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: legitDeal,
    registration: reg("TurbaCore", "NDA-2240-556", 2240),
    claim: { text: "TurbaCore says Foregale copied its design, but Foregale's dated, signed commit history shows the same work years earlier. Independent development — and first." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Wrong division (really a patent gripe) — TS-VENUE.
  {
    id: "L31-S41",
    caption: "RotorLine v. Rival Turbines",
    era: ERA,
    year: YEAR,
    summary:
      "RotorLine's real complaint is that a rival's blade practices its patented aerofoil geometry. A published patent is the opposite of a secret — and this is the wrong division.",
    works: {
      original: { title: "Patented Aerofoil", kind: "form", caption: "A publicly patented invention", year: 2234 },
      accused: { title: "Rival's blade", kind: "form", caption: "Accused of practicing the patent", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    wrongBodyOfLaw: true,
    factorChips: flagrant,
    registration: reg("RotorLine", "—", 2234),
    claim: { text: "RotorLine says the rival copied its patented aerofoil geometry. Infringing a published patent is a patent matter — wrong division for the Trade Secrets desk." },
    controllingPrecedentId: "TS-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Forged confidentiality record — TS-SEAL.
  {
    id: "L31-S42",
    caption: "NacelleWorks v. Forged NDA",
    era: ERA,
    year: YEAR,
    summary:
      "NacelleWorks waves an NDA to prove the duty of confidence — but the certificate bears an impossible number format and a seal the registry never issued.",
    works: {
      original: { title: "Converter Secret", kind: "code", caption: "Allegedly under NDA", year: 2239 },
      accused: { title: "Accused converter", kind: "code", caption: "The rival's build", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    factorChips: flagrant,
    registration: reg("NacelleWorks", "NDA-9-XX-000-000", 2239, false),
    claim: { text: "NacelleWorks's NDA carries an impossible number and a seal the registry never issued. The confidentiality record is forged on its face — nothing supports the duty." },
    controllingPrecedentId: "TS-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — litigant cites the wrong rule; the engine grades the true one ====
  {
    id: "L31-S43",
    caption: "GaleWorks v. Lawgale Energy",
    era: ERA,
    year: YEAR,
    summary:
      "Lawgale holds a signed, arm's-length license to GaleWorks's control library and used only what it paid for. GaleWorks cites the Bribed-Insider Rule anyway, as if a paid licensee were a paid insider.",
    works: {
      original: { title: "GaleWorks Control Library", kind: "code", caption: "Licensed under a signed agreement", year: 2239 },
      accused: { title: "Lawgale's licensed build", kind: "code", caption: "The library used under license", year: 2242 },
    },
    ...defenseLegit,
    claim: {
      text: "GaleWorks cites the Bribed-Insider Rule to brand its own licensee a thief — but Lawgale holds a signed license and paid its royalties. A genuine arm's-length acquisition is no misappropriation.",
      citedPrecedentId: "us-sinovel",
      citedCorrectly: false,
    },
  },
  {
    id: "L31-S44",
    caption: "MistralGrid v. Republish Wind",
    era: ERA,
    year: YEAR,
    summary:
      "MistralGrid cites the Misappropriation Rule as if the data were stolen — but the 'secret' SCADA tag list has been public on an open grid registry all along. Nothing was ever a secret to take.",
    works: {
      original: { title: "Open SCADA Tag List", kind: "form", caption: "Public data, freely available", year: 2237 },
      accused: { title: "Republish dataset", kind: "form", caption: "The same public data", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("MistralGrid", "NDA-2237-661", 2237),
    claim: {
      text: "MistralGrid cites the Misappropriation Rule to cry theft — but the tag list has been public on an open grid registry all along. There is no secret to misappropriate.",
      citedPrecedentId: "TS-MISAPPROP",
      citedCorrectly: false,
    },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L31-S45",
    caption: "HelixWind v. Crowbar Wind",
    era: ERA,
    year: YEAR,
    summary:
      "Crowbar Wind never bought anyone — it broke into HelixWind's lab and walked out with the drives. HelixWind cites the Bribed-Insider Rule as if the question were a suborned insider; the plain Misappropriation Rule controls.",
    works: {
      original: { title: "HelixWind Source", kind: "code", caption: "HelixWind's confidential code", year: 2240 },
      accused: { title: "Crowbar haul", kind: "code", caption: "Taken in a physical break-in", year: 2242 },
    },
    ...plainMisapprop,
    claim: {
      text: "HelixWind cites the Bribed-Insider Rule as if an insider were suborned — but Crowbar bribed no one and simply broke in and took the drives. That is plain misappropriation by improper means. INFRINGES.",
      citedPrecedentId: "us-sinovel",
      citedCorrectly: false,
    },
  },
];

const boss: Case = {
  id: "L31-BOSS",
  caption: "United States v. Sinovel Wind Group",
  era: ERA,
  year: YEAR,
  summary:
    "A wind-turbine giant wanted the low-voltage ride-through control software its longtime supplier, AMSC, had built — without paying for it. So it put an AMSC insider on its own payroll, still employed at AMSC, and paid him to copy the protected source code and smuggle it out. The giant loaded the stolen software onto its turbines and cancelled its contracts. It says it merely obtained technology. AMSC says its own trusted engineer was bought to steal the crown jewels in place.",
  works: {
    original: { title: "The Ride-Through Source Code", kind: "code", caption: "AMSC's confidential turbine control software", year: 2240 },
    accused: { title: "Sinovel's turbine fleet", kind: "code", caption: "Running the exfiltrated source", year: 2242 },
  },
  ...AS("trade-secret"),
  ...clean,
  factorChips: suborned,
  decisiveFactorKeys: ["ts.suborned"],
  registration: reg("AMSC", "NDA-2240-001", 2240),
  claim: {
    text: "AMSC shows a still-employed engineer put on the rival's secret payroll to copy the protected source and smuggle it out; the rival insists it 'simply obtained the technology.' A rival's own bought insider stealing the code in place is misappropriation by improper means.",
  },
  controllingPrecedentId: "us-sinovel",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "us-sinovel", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "United States v. Sinovel Wind Group Co. (W.D. Wis. 2018)",
    text: "Sinovel Wind Group, then one of China's largest turbine makers, secretly recruited Dejan Karabasevic — an engineer still employed by AMSC's Austrian subsidiary — and paid him to steal the source code for AMSC's wind-turbine control software, including its low-voltage ride-through technology. Sinovel loaded the stolen code onto its turbines and cancelled its AMSC contracts, wiping out roughly $800 million in trade-secret value and some 90% of AMSC's revenue. A federal jury convicted Sinovel of conspiracy, theft of trade secrets, and wire fraud; the company paid $59 million in fines and restitution — the largest criminal trade-secret case of its kind. You cannot buy a rival's secrets by paying the rival's own insider to steal them.",
  },
};

const master: MasterModule = {
  chronoIndex: 25,
  precedent: {
    id: "us-sinovel",
    title: "The Bribed-Insider Rule",
    era: ERA,
    baseline: false,
    ...AS("trade-secret"),
    plainText:
      "You cannot buy a rival's secrets by paying the rival's own trusted, still-employed insider to steal and smuggle them out. Procuring protected material through a suborned insider is misappropriation by improper means, however the buyer dresses it up as a license, a consultant's know-how, or a partner's specs. INFRINGES.",
    authenticText:
      "Acquiring a trade secret by suborning the owner's own embedded insider — paying a still-employed, trusted person to exfiltrate protected files or source in place — is misappropriation by improper means, notwithstanding any pretextual license, consultancy, or partnership offered to disguise the transaction. The improper means lies in the bought betrayal of the duty of confidence, independent of the buyer's later characterization of the deal.",
    realCase: "United States v. Sinovel Wind Group (2018)",
    year: 2018,
    realQuote: "You cannot buy a rival's secrets by paying the rival's own insider to steal them.",
    narrows: ["TS-MISAPPROP"],
  },
  level: {
    id: "L31",
    title: "The Bribed-Insider Rule",
    era: ERA,
    ...AS("trade-secret"),
    workingPrecedentId: "us-sinovel",
    canonizes: "us-sinovel",
    synopses,
    boss,
  },
};

export default master;
