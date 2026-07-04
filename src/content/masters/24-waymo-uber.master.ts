/**
 * Master 18 — The Improper-Means Rule (boss: Waymo LLC v. Uber Technologies, 2018).
 *
 * Regime: TRADE SECRET. Doctrine taught: an employee may carry the general skill in
 * their head to a new job — but not the files. A departing employee's wholesale copying
 * of confidential material, in breach of a duty of confidentiality, is misappropriation
 * by improper means, independent of any later use. INFRINGES.
 *
 * Because this is the first trade-secret master, it ships the regime's baseline grammar
 * (`baselinePrecedents`, docs/CASE_FACTORY.md §3a): the always-in-play anchor TS-MISAPPROP
 * plus the six threshold-gate pages the registry (`regimes.ts`) points every gate at.
 *
 * Skeleton (checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline FAIR_USE, flip `waymo-uber` → INFRINGES (files, not skills).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (outright theft — improper means never in doubt).
 *  - DEFENSE           → baseline FAIR_USE, no flip (reverse-engineered / independently developed).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded in case-studies/json/09-waymo-llc-v-uber-technologies-inc.json.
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
  improper: boolean,
  independent: boolean,
  reverse: boolean,
): FactorChip[] => [
  mkChip("ts.secret", "Genuinely kept secret?", "Not generally known", "favors-liability", secret),
  mkChip("ts.value", "Valuable because it's secret?", "Independent economic value", "favors-liability", value),
  mkChip("ts.measures", "Reasonable steps to guard it?", "Reasonable secrecy measures", "favors-liability", measures),
  mkChip("ts.improper", "Taken by improper means?", "Improper means / breach of duty", "favors-liability", improper),
  mkChip("ts.independent", "Built it on their own?", "Independent development", "favors-defense", independent),
  mkChip("ts.reverse", "Reverse-engineered from a public product?", "Reverse engineering", "favors-defense", reverse),
];

/** Departing employee walks out with the files → improper means. */
const departing = tsChips(true, true, true, true, false, false);
/** Outright theft / bribery / hacking → improper means never in doubt. */
const misappropriated = tsChips(true, true, true, true, false, false);
/** Independently developed with no access. */
const fairMeansIndep = tsChips(true, true, true, false, true, false);
/** Reverse-engineered from a publicly sold product. */
const fairMeansReverse = tsChips(true, true, true, false, false, true);
/** Public / readily-ascertainable information — no secret at all. */
const publicInfo = tsChips(false, false, false, false, false, true);
/** A once-real secret that has since leaked to the public. */
const leakedSecret = tsChips(false, true, true, true, false, false);

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) --------

/** Departing-employee copying: baseline FAIR_USE, flips to INFRINGES once the Improper-Means Rule is in force. */
const doctrine = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: departing,
  decisiveFactorKeys: ["ts.improper"],
  controllingPrecedentId: "waymo-uber",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "waymo-uber", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Outright theft / bribery / hacking — plain misappropriation, no flip needed. */
const plainMisapprop = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: misappropriated,
  decisiveFactorKeys: ["ts.improper"],
  controllingPrecedentId: "TS-MISAPPROP",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Independent development — a complete answer. */
const defenseIndep = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: fairMeansIndep,
  decisiveFactorKeys: ["ts.independent"],
  controllingPrecedentId: "waymo-uber",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

/** Reverse engineering of a publicly sold product — fair means. */
const defenseReverse = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: fairMeansReverse,
  decisiveFactorKeys: ["ts.reverse"],
  controllingPrecedentId: "waymo-uber",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — same technology (a LiDAR unit), opposite stamp ===============
  {
    id: "L24-S1",
    caption: "WayForward Robotics v. Engineer Lasky",
    era: ERA,
    year: YEAR,
    summary:
      "The night before he quit to found a rival, Lasky synced 9,400 confidential LiDAR calibration files to a personal drive. He calls it 'just what I learned on the job.'",
    works: {
      original: { title: "LiDAR Calibration Suite", kind: "code", caption: "WayForward's confidential sensor files", year: 2240 },
      accused: { title: "Lumen Drive stack", kind: "code", caption: "Lasky's startup's suspiciously familiar build", year: 2242 },
    },
    registration: reg("WayForward Robotics", "NDA-2240-118", 2240),
    claim: { text: "WayForward says Lasky walked out with 9,400 calibration files on a personal drive; he shrugs that it is 'just skill in my head, mine to take.'" },
    ...doctrine,
  },
  {
    id: "L24-S2",
    caption: "WayForward Robotics v. TeardownLabs",
    era: ERA,
    year: YEAR,
    summary:
      "TeardownLabs bought a WayForward LiDAR unit at retail, unscrewed the housing, and measured the optics itself. No files, no insider — just a screwdriver and a caliper.",
    works: {
      original: { title: "WayForward LiDAR unit", kind: "form", caption: "A sensor sold on the open market", year: 2239 },
      accused: { title: "TeardownLabs clone", kind: "form", caption: "Rebuilt from a purchased, disassembled unit", year: 2242 },
    },
    registration: reg("WayForward Robotics", "NDA-2239-204", 2239),
    claim: { text: "WayForward cries theft, but TeardownLabs bought the unit fair and square and reverse-engineered it — a lawful way to learn a secret a product wears on its sleeve." },
    ...defenseReverse,
  },

  // === ON-DOCTRINE — a departing employee copies the files on the way out ===========
  {
    id: "L24-S3",
    caption: "DriveCore v. Architect Nunez",
    era: ERA,
    year: YEAR,
    summary:
      "Nunez cloned the entire path-planning repository to a thumb drive during his exit interview, then joined a competitor two days later.",
    works: {
      original: { title: "Path-Planning Source", kind: "code", caption: "DriveCore's confidential autonomy code", year: 2240 },
      accused: { title: "Nunez's 'new' planner", kind: "code", caption: "Shipped by his next employer", year: 2242 },
    },
    registration: reg("DriveCore", "NDA-2240-331", 2240),
    claim: { text: "DriveCore shows a thumb-drive log timestamped to his exit interview; Nunez insists a coder 'owns the code in his own head.'" },
    ...doctrine,
  },
  {
    id: "L24-S4",
    caption: "VoltCell v. Chemist Okoro",
    era: ERA,
    year: YEAR,
    summary:
      "Okoro emailed himself the cathode-formulation spec sheets the week he resigned. His new battery startup launched a strikingly similar cell within the year.",
    works: {
      original: { title: "Cathode Formulation Specs", kind: "form", caption: "VoltCell's guarded chemistry sheets", year: 2239 },
      accused: { title: "Okoro's cell chemistry", kind: "form", caption: "His startup's near-identical formula", year: 2242 },
    },
    registration: reg("VoltCell", "NDA-2239-556", 2239),
    claim: { text: "VoltCell produces the outbound email carrying its spec sheets; Okoro protests that formulas 'live in a chemist's memory, not a folder.'" },
    ...doctrine,
  },
  {
    id: "L24-S5",
    caption: "MapMesh v. Cartographer Pell",
    era: ERA,
    year: YEAR,
    summary:
      "Pell exported the company's proprietary high-definition map tiles the night before quitting — terabytes of them — and carried them to a rival mapping venture.",
    works: {
      original: { title: "HD Map Tiles", kind: "form", caption: "MapMesh's confidential survey data", year: 2240 },
      accused: { title: "Pell's rival atlas", kind: "form", caption: "Built on the exported tiles", year: 2242 },
    },
    registration: reg("MapMesh", "NDA-2240-770", 2240),
    claim: { text: "MapMesh's servers logged a terabyte-scale export at 2 a.m. on Pell's last night; he says the roads themselves 'belong to no one.'" },
    ...doctrine,
  },
  {
    id: "L24-S6",
    caption: "SiliconRoot v. Designer Vasquez",
    era: ERA,
    year: YEAR,
    summary:
      "Vasquez uploaded the full chip netlists to a personal cloud account before decamping to a competing fab. The layouts reappeared in her new employer's silicon.",
    works: {
      original: { title: "Chip Netlists", kind: "code", caption: "SiliconRoot's confidential layouts", year: 2239 },
      accused: { title: "Vasquez's new silicon", kind: "code", caption: "A rival chip with familiar geometry", year: 2242 },
    },
    registration: reg("SiliconRoot", "NDA-2239-889", 2239),
    claim: { text: "SiliconRoot traces the netlists to a personal cloud upload; Vasquez maintains a designer 'carries her craft, not her files' — but the files came too." },
    ...doctrine,
  },
  {
    id: "L24-S7",
    caption: "AeroNimbus v. Engineer Rhee",
    era: ERA,
    year: YEAR,
    summary:
      "Rhee copied the drone flight-control firmware to a memory card during his notice period, then handed his next employer a suspiciously mature autopilot.",
    works: {
      original: { title: "Flight-Control Firmware", kind: "code", caption: "AeroNimbus's confidential autopilot", year: 2240 },
      accused: { title: "Rhee's autopilot", kind: "code", caption: "His next employer's instant maturity", year: 2242 },
    },
    registration: reg("AeroNimbus", "NDA-2240-140", 2240),
    claim: { text: "AeroNimbus shows the firmware copied to a memory card during his notice period; Rhee says the knack for flight control 'is a skill, not a secret.'" },
    ...doctrine,
  },
  {
    id: "L24-S8",
    caption: "GridSense v. Analyst Cho",
    era: ERA,
    year: YEAR,
    summary:
      "Cho slipped the demand-forecast models onto a USB stick on her last Friday. Her new firm underbid GridSense on the very contracts those models were built to win.",
    works: {
      original: { title: "Demand-Forecast Models", kind: "form", caption: "GridSense's confidential models", year: 2239 },
      accused: { title: "Cho's forecasting service", kind: "form", caption: "A rival built on the copied models", year: 2242 },
    },
    registration: reg("GridSense", "NDA-2239-451", 2239),
    claim: { text: "GridSense recovered the USB write log from her last Friday; Cho says forecasting 'is expertise anyone develops with practice.'" },
    ...doctrine,
  },
  {
    id: "L24-S9",
    caption: "NeuroKnit v. Researcher Sato",
    era: ERA,
    year: YEAR,
    summary:
      "Sato downloaded the curated training datasets and the tuned model weights before resigning. His startup shipped a model that behaved uncannily like NeuroKnit's.",
    works: {
      original: { title: "Training Data & Weights", kind: "form", caption: "NeuroKnit's confidential corpus", year: 2240 },
      accused: { title: "Sato's model", kind: "code", caption: "An uncanny behavioral twin", year: 2242 },
    },
    registration: reg("NeuroKnit", "NDA-2240-662", 2240),
    claim: { text: "NeuroKnit logs a full download of its corpus and weights; Sato insists 'the intuition for training is mine to keep.' The datasets, though, were not." },
    ...doctrine,
  },
  {
    id: "L24-S10",
    caption: "FreightPath v. Engineer Duarte",
    era: ERA,
    year: YEAR,
    summary:
      "Duarte exported the routing-optimization engine to his laptop the week he founded a competing logistics startup that undercut FreightPath on speed.",
    works: {
      original: { title: "Routing Engine", kind: "code", caption: "FreightPath's confidential optimizer", year: 2239 },
      accused: { title: "Duarte's dispatcher", kind: "code", caption: "His startup's instant edge", year: 2242 },
    },
    registration: reg("FreightPath", "NDA-2239-773", 2239),
    claim: { text: "FreightPath shows the engine exported to his personal laptop; Duarte says routing know-how 'is general logistics skill.' The compiled optimizer is not." },
    ...doctrine,
  },
  {
    id: "L24-S11",
    caption: "BioSpindle v. Technician Marlowe",
    era: ERA,
    year: YEAR,
    summary:
      "Marlowe photographed the assay-protocol binder page by page on her phone the day she gave notice, then took a bench job at a rival lab.",
    works: {
      original: { title: "Assay Protocol Binder", kind: "book", caption: "BioSpindle's confidential procedures", year: 2240 },
      accused: { title: "Marlowe's rival assay", kind: "book", caption: "A near-copy of the procedures", year: 2242 },
    },
    registration: reg("BioSpindle", "NDA-2240-118", 2240),
    claim: { text: "BioSpindle produces phone photos of every binder page dated to her notice day; Marlowe says lab technique 'is learned, not owned.'" },
    ...doctrine,
  },
  {
    id: "L24-S12",
    caption: "HeliosOptics v. Engineer Fenn",
    era: ERA,
    year: YEAR,
    summary:
      "Fenn emailed himself the lens-coating recipe — deposition times, temperatures, the lot — before joining a competitor's coating line.",
    works: {
      original: { title: "Lens-Coating Recipe", kind: "form", caption: "HeliosOptics's confidential process", year: 2239 },
      accused: { title: "Fenn's coating line", kind: "form", caption: "A rival process, oddly identical", year: 2242 },
    },
    registration: reg("HeliosOptics", "NDA-2239-330", 2239),
    claim: { text: "Helios shows the recipe in an email to Fenn's personal account; he says coating 'is a craft any optician masters.' The precise recipe, though, he took." },
    ...doctrine,
  },
  {
    id: "L24-S13",
    caption: "TerraBore v. Driller Kade",
    era: ERA,
    year: YEAR,
    summary:
      "Kade downloaded the geothermal drill-bit design files and metallurgy specs during his final shift, then surfaced at a competing driller weeks later.",
    works: {
      original: { title: "Drill-Bit Design Files", kind: "form", caption: "TerraBore's confidential specs", year: 2240 },
      accused: { title: "Kade's rival bit", kind: "form", caption: "Built on the copied files", year: 2242 },
    },
    registration: reg("TerraBore", "NDA-2240-448", 2240),
    claim: { text: "TerraBore's access logs show the design files pulled on Kade's final shift; he says drilling 'is a trade you carry in your hands.'" },
    ...doctrine,
  },
  {
    id: "L24-S14",
    caption: "CipherVault v. Developer Ames",
    era: ERA,
    year: YEAR,
    summary:
      "Ames cloned the private key-rotation repository to a personal machine the day before quitting, then joined a rival security shop.",
    works: {
      original: { title: "Key-Rotation Repo", kind: "code", caption: "CipherVault's confidential source", year: 2239 },
      accused: { title: "Ames's rotation service", kind: "code", caption: "A rival product with the same guts", year: 2242 },
    },
    registration: reg("CipherVault", "NDA-2239-661", 2239),
    claim: { text: "CipherVault shows a full clone of its private repo to Ames's laptop; he says security engineering 'is general knowledge in the field.' The source is not." },
    ...doctrine,
  },
  {
    id: "L24-S15",
    caption: "PureBrew v. Chemist Idris",
    era: ERA,
    year: YEAR,
    summary:
      "Idris took the flavor-compound spec sheets — exact ratios and suppliers — on a USB when she left for a competing beverage maker.",
    works: {
      original: { title: "Flavor-Compound Specs", kind: "form", caption: "PureBrew's confidential ratios", year: 2240 },
      accused: { title: "Idris's flavor line", kind: "form", caption: "A rival's suspiciously exact match", year: 2242 },
    },
    registration: reg("PureBrew", "NDA-2240-208", 2240),
    claim: { text: "PureBrew recovers the spec sheets from a USB write log; Idris says a chemist's palate 'is a personal gift.' The exact ratios were on the stick." },
    ...doctrine,
  },
  {
    id: "L24-S16",
    caption: "OrbitRelay v. Engineer Voss",
    era: ERA,
    year: YEAR,
    summary:
      "Voss copied the phased-array antenna designs to a personal drive the week he resigned, then rebuilt them at a competing satellite firm.",
    works: {
      original: { title: "Antenna Designs", kind: "form", caption: "OrbitRelay's confidential designs", year: 2239 },
      accused: { title: "Voss's rival array", kind: "form", caption: "A near-copy at a new employer", year: 2242 },
    },
    registration: reg("OrbitRelay", "NDA-2239-119", 2239),
    claim: { text: "OrbitRelay shows the designs copied to Voss's personal drive; he says antenna work 'is textbook physics anyone knows.' These specific designs were not textbook." },
    ...doctrine,
  },
  {
    id: "L24-S17",
    caption: "AgriSeed v. Breeder Renn",
    era: ERA,
    year: YEAR,
    summary:
      "Renn downloaded the proprietary seed-genome database before leaving to found a competing seed company that fielded oddly familiar varieties.",
    works: {
      original: { title: "Seed-Genome Database", kind: "form", caption: "AgriSeed's confidential genetics", year: 2240 },
      accused: { title: "Renn's seed line", kind: "form", caption: "Varieties that echo AgriSeed's", year: 2242 },
    },
    registration: reg("AgriSeed", "NDA-2240-337", 2240),
    claim: { text: "AgriSeed logs a full pull of its genome database; Renn insists plant breeding 'is a skill grown over decades.' The database, though, he simply copied." },
    ...doctrine,
  },
  {
    id: "L24-S18",
    caption: "PixelForge Sensors v. Engineer Tran",
    era: ERA,
    year: YEAR,
    summary:
      "Tran exported the image-sensor calibration suite to a memory stick during her notice period, then handed it to a competing sensor maker.",
    works: {
      original: { title: "Sensor Calibration Suite", kind: "code", caption: "PixelForge's confidential tooling", year: 2239 },
      accused: { title: "Tran's calibration tool", kind: "code", caption: "A rival's instant capability", year: 2242 },
    },
    registration: reg("PixelForge Sensors", "NDA-2239-514", 2239),
    claim: { text: "PixelForge shows the suite exported to a memory stick in Tran's notice period; she says calibration 'is standard engineering practice.' The suite was not standard." },
    ...doctrine,
  },
  {
    id: "L24-S19",
    caption: "SwiftLoom v. Engineer Bex",
    era: ERA,
    year: YEAR,
    summary:
      "Bex copied the loom-automation firmware and the machine-tuning tables to a personal drive on his last day at SwiftLoom.",
    works: {
      original: { title: "Loom Automation Firmware", kind: "code", caption: "SwiftLoom's confidential control code", year: 2240 },
      accused: { title: "Bex's controller", kind: "code", caption: "A rival's near-identical firmware", year: 2242 },
    },
    registration: reg("SwiftLoom", "NDA-2240-773", 2240),
    claim: { text: "SwiftLoom shows the firmware copied on Bex's last day; he says machine tuning 'is a knack you develop by feel.' The tuning tables he took by copy." },
    ...doctrine,
  },
  {
    id: "L24-S20",
    caption: "MediScan v. Physicist Oro",
    era: ERA,
    year: YEAR,
    summary:
      "Oro downloaded the MRI reconstruction algorithm and its parameter files before joining a rival imaging company that soon matched MediScan's clarity.",
    works: {
      original: { title: "Reconstruction Algorithm", kind: "code", caption: "MediScan's confidential imaging code", year: 2239 },
      accused: { title: "Oro's imaging pipeline", kind: "code", caption: "A rival that suddenly caught up", year: 2242 },
    },
    registration: reg("MediScan", "NDA-2239-660", 2239),
    claim: { text: "MediScan logs the algorithm downloaded before Oro's departure; he says imaging physics 'is published science.' The tuned implementation was not published." },
    ...doctrine,
  },
  {
    id: "L24-S21",
    caption: "DeepDock v. Engineer Halloran",
    era: ERA,
    year: YEAR,
    summary:
      "Halloran cloned the autonomous-forklift control stack to a personal laptop the night before he left to found a warehouse-robotics startup.",
    works: {
      original: { title: "Forklift Control Stack", kind: "code", caption: "DeepDock's confidential autonomy code", year: 2240 },
      accused: { title: "Halloran's warehouse bot", kind: "code", caption: "His startup's familiar behavior", year: 2242 },
    },
    registration: reg("DeepDock", "NDA-2240-909", 2240),
    claim: { text: "DeepDock shows the control stack cloned to Halloran's laptop the night before he left; he says warehouse autonomy 'is skill anyone can build.' The stack he built by copying." },
    ...doctrine,
  },

  // === DEFENSE — reverse engineering / independent development → FAIR MEANS ==========
  {
    id: "L24-S22",
    caption: "VoltCell v. TeardownLabs",
    era: ERA,
    year: YEAR,
    summary:
      "TeardownLabs bought VoltCell battery packs off the shelf, dismantled them, and ran the chemistry itself. No insider, no files — a lab bench and patience.",
    works: {
      original: { title: "VoltCell pack", kind: "form", caption: "A battery sold on the open market", year: 2239 },
      accused: { title: "TeardownLabs cell", kind: "form", caption: "Rebuilt from purchased packs", year: 2242 },
    },
    registration: reg("VoltCell", "NDA-2239-556", 2239),
    claim: { text: "VoltCell calls it theft, but TeardownLabs bought the packs at retail and reverse-engineered the chemistry — a lawful route to a secret a product carries in it." },
    ...defenseReverse,
  },
  {
    id: "L24-S23",
    caption: "MapMesh v. Solis Geodata",
    era: ERA,
    year: YEAR,
    summary:
      "Solis built its map stack from scratch on public satellite imagery, with a team that never touched MapMesh. A clean-room log shows every source.",
    works: {
      original: { title: "MapMesh HD tiles", kind: "form", caption: "MapMesh's confidential survey data", year: 2240 },
      accused: { title: "Solis atlas", kind: "form", caption: "Built from public satellite imagery", year: 2242 },
    },
    registration: reg("MapMesh", "NDA-2240-770", 2240),
    claim: { text: "MapMesh insists 'nobody maps that well without our data,' but Solis's clean-room log shows a from-scratch build on public imagery — independent development." },
    ...defenseIndep,
  },
  {
    id: "L24-S24",
    caption: "SiliconRoot v. OpenChip",
    era: ERA,
    year: YEAR,
    summary:
      "OpenChip's team designed a similar chip a year earlier, with no access to SiliconRoot, documented commit by commit. Parallel invention, not theft.",
    works: {
      original: { title: "SiliconRoot layout", kind: "code", caption: "SiliconRoot's confidential netlists", year: 2240 },
      accused: { title: "OpenChip design", kind: "code", caption: "An earlier, independent layout", year: 2242 },
    },
    registration: reg("SiliconRoot", "NDA-2240-889", 2240),
    claim: { text: "SiliconRoot says the layouts are 'too alike to be chance,' but OpenChip's dated commit history shows an earlier, independent design — no secret changed hands." },
    ...defenseIndep,
  },
  {
    id: "L24-S25",
    caption: "HeliosOptics v. LensLab",
    era: ERA,
    year: YEAR,
    summary:
      "LensLab bought a HeliosOptics coated lens at retail and analyzed the coating with a spectrometer. Everything it learned, the sold product revealed.",
    works: {
      original: { title: "Helios coated lens", kind: "form", caption: "A lens sold on the open market", year: 2239 },
      accused: { title: "LensLab coating", kind: "form", caption: "Derived from a purchased lens", year: 2242 },
    },
    registration: reg("HeliosOptics", "NDA-2239-330", 2239),
    claim: { text: "Helios calls the coating 'stolen,' but LensLab bought the lens and read the coating off it with a spectrometer — reverse engineering of a public product." },
    ...defenseReverse,
  },
  {
    id: "L24-S26",
    caption: "FreightPath v. RouteWise",
    era: ERA,
    year: YEAR,
    summary:
      "RouteWise built its optimizer from published operations-research papers, with a team that never worked at FreightPath. The methods are all in the literature.",
    works: {
      original: { title: "FreightPath optimizer", kind: "code", caption: "FreightPath's confidential engine", year: 2240 },
      accused: { title: "RouteWise engine", kind: "code", caption: "Built from published papers", year: 2242 },
    },
    registration: reg("FreightPath", "NDA-2240-773", 2240),
    claim: { text: "FreightPath insists 'they must have copied us,' but RouteWise cites the public papers it built from — independent development from the literature." },
    ...defenseIndep,
  },

  // === COUNTER-EXAMPLES — outright theft: improper means never in doubt → INFRINGES ==
  {
    id: "L24-S27",
    caption: "DriveCore v. NightCopy",
    era: ERA,
    year: YEAR,
    summary:
      "NightCopy's operators breached DriveCore's servers after hours and exfiltrated the autonomy source. No employment, no purchase — a straight break-in.",
    works: {
      original: { title: "Autonomy Source", kind: "code", caption: "DriveCore's confidential code", year: 2240 },
      accused: { title: "NightCopy dump", kind: "code", caption: "Stolen in an after-hours breach", year: 2242 },
    },
    registration: reg("DriveCore", "NDA-2240-331", 2240),
    claim: { text: "DriveCore's intrusion logs show NightCopy breaching its servers and exfiltrating the source — a naked hack. Improper means could not be plainer." },
    ...plainMisapprop,
  },
  {
    id: "L24-S28",
    caption: "VoltCell v. Crossline Cells",
    era: ERA,
    year: YEAR,
    summary:
      "Crossline paid a VoltCell lab technician to slip out the cathode formulas. The bribe went to email; the formulas went to Crossline.",
    works: {
      original: { title: "Cathode Formulas", kind: "form", caption: "VoltCell's confidential chemistry", year: 2239 },
      accused: { title: "Crossline formula", kind: "form", caption: "Bought through a bribed insider", year: 2242 },
    },
    registration: reg("VoltCell", "NDA-2239-556", 2239),
    claim: { text: "VoltCell produces the payment trail: Crossline bribed a technician to hand over the formulas. Acquisition by bribery is misappropriation, full stop." },
    ...plainMisapprop,
  },
  {
    id: "L24-S29",
    caption: "MapMesh v. PhishFleet",
    era: ERA,
    year: YEAR,
    summary:
      "PhishFleet spoofed a login page, harvested a MapMesh engineer's credentials, and downloaded the HD map tiles under a stolen identity.",
    works: {
      original: { title: "HD Map Tiles", kind: "form", caption: "MapMesh's confidential data", year: 2240 },
      accused: { title: "PhishFleet copy", kind: "form", caption: "Downloaded on phished credentials", year: 2242 },
    },
    registration: reg("MapMesh", "NDA-2240-770", 2240),
    claim: { text: "MapMesh shows a phishing page and a session under stolen credentials. Grabbing the tiles by deception is acquisition by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L24-S30",
    caption: "NeuroKnit v. Insider Ring",
    era: ERA,
    year: YEAR,
    summary:
      "A planted mole inside NeuroKnit copied the training datasets to order and sold them to a buyer who knew exactly what they were paying for.",
    works: {
      original: { title: "Training Datasets", kind: "form", caption: "NeuroKnit's confidential corpus", year: 2239 },
      accused: { title: "The sold corpus", kind: "form", caption: "Stolen by a planted insider", year: 2242 },
    },
    registration: reg("NeuroKnit", "NDA-2239-662", 2239),
    claim: { text: "NeuroKnit traces the corpus to a planted mole who copied it on demand and sold it. A buyer who knew it was stolen took it by improper means." },
    ...plainMisapprop,
  },
  {
    id: "L24-S31",
    caption: "HeliosOptics v. SpyGlass",
    era: ERA,
    year: YEAR,
    summary:
      "SpyGlass planted a hidden camera over the HeliosOptics coating line and filmed the process it was barred from seeing. Espionage, plain and simple.",
    works: {
      original: { title: "Coating Process", kind: "form", caption: "HeliosOptics's guarded process", year: 2240 },
      accused: { title: "SpyGlass footage", kind: "form", caption: "Captured by a hidden camera", year: 2242 },
    },
    registration: reg("HeliosOptics", "NDA-2240-330", 2240),
    claim: { text: "Helios found the hidden camera SpyGlass planted over its line. Surreptitious surveillance to steal a guarded process is textbook improper means." },
    ...plainMisapprop,
  },
  {
    id: "L24-S32",
    caption: "CipherVault v. HackHive",
    era: ERA,
    year: YEAR,
    summary:
      "HackHive breached CipherVault's private network and dumped the entire key-rotation repository. No credentials, no consent — a break-in.",
    works: {
      original: { title: "Key-Rotation Repo", kind: "code", caption: "CipherVault's confidential source", year: 2239 },
      accused: { title: "HackHive dump", kind: "code", caption: "Exfiltrated in a network breach", year: 2242 },
    },
    registration: reg("CipherVault", "NDA-2239-661", 2239),
    claim: { text: "CipherVault's forensic report shows HackHive breaching its network and dumping the repo. Acquisition by hacking is misappropriation on its face." },
    ...plainMisapprop,
  },
  {
    id: "L24-S33",
    caption: "AgriSeed v. GateCrash",
    era: ERA,
    year: YEAR,
    summary:
      "GateCrash agents cut the lock on AgriSeed's research greenhouse and made off with proprietary seed stock and the breeding records beside it.",
    works: {
      original: { title: "Seed Stock & Records", kind: "form", caption: "AgriSeed's confidential genetics", year: 2240 },
      accused: { title: "GateCrash haul", kind: "form", caption: "Taken in a physical break-in", year: 2242 },
    },
    registration: reg("AgriSeed", "NDA-2240-337", 2240),
    claim: { text: "AgriSeed shows the cut lock and the missing stock. Physically breaking in to carry off the seed and its records is acquisition by improper means." },
    ...plainMisapprop,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ==========================
  // Not a secret at all (public / readily ascertainable) — weighted toward TS-SECRECY.
  {
    id: "L24-S34",
    caption: "DriveCore v. Openly",
    era: ERA,
    year: YEAR,
    summary:
      "DriveCore sues over a 'secret' sensor-fusion method — but the very method is laid out, step for step, in DriveCore's own published patent.",
    works: {
      original: { title: "Sensor-Fusion Method", kind: "form", caption: "Described in a published patent", year: 2236 },
      accused: { title: "Openly's fusion", kind: "form", caption: "The same published method", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("DriveCore", "NDA-2236-118", 2236),
    claim: { text: "DriveCore calls the method 'our crown-jewel secret,' but it is spelled out in DriveCore's own published patent. Public knowledge is not a trade secret." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L24-S35",
    caption: "MapMesh v. Commons Cartography",
    era: ERA,
    year: YEAR,
    summary:
      "MapMesh claims a 'secret' road-network dataset — but the identical data is a free download from a public government survey portal.",
    works: {
      original: { title: "Road-Network Data", kind: "form", caption: "Freely downloadable from a public portal", year: 2237 },
      accused: { title: "Commons dataset", kind: "form", caption: "The same public download", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("MapMesh", "NDA-2237-770", 2237),
    claim: { text: "MapMesh insists the dataset is 'proprietary,' but anyone can download the very same file from the public survey portal. Readily ascertainable — no secret." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L24-S43",
    caption: "PureBrew v. Common Cup",
    era: ERA,
    year: YEAR,
    summary:
      "PureBrew sues over a 'secret' brewing step that every trade manual describes and every brewer already knows. General knowledge dressed up as a secret.",
    works: {
      original: { title: "Brewing Step", kind: "book", caption: "Described in every trade manual", year: 2235 },
      accused: { title: "Common Cup method", kind: "book", caption: "The same well-known step", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("PureBrew", "NDA-2235-208", 2235),
    claim: { text: "PureBrew calls a standard brewing step 'our secret,' but it fills every trade manual and every brewer's head. General industry knowledge is not protectable." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Secrecy since lost (disclosed to the public) — TS-PUBLIC.
  {
    id: "L24-S36",
    caption: "VoltCell v. Latecomer Cells",
    era: ERA,
    year: YEAR,
    summary:
      "VoltCell's cathode formula was once a real secret — until VoltCell itself published it in a peer-reviewed journal two years ago. The cat is out of the bag.",
    works: {
      original: { title: "Cathode Formula", kind: "form", caption: "Published by VoltCell in 2240", year: 2240 },
      accused: { title: "Latecomer cell", kind: "form", caption: "Built from the published paper", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    inPublicDomain: true,
    factorChips: leakedSecret,
    registration: reg("VoltCell", "NDA-2238-556", 2238),
    claim: { text: "VoltCell sues on a formula it printed in a journal two years back. Once disclosed to the public without restriction, a secret is gone for good." },
    controllingPrecedentId: "TS-PUBLIC",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Broken chain of ownership — TS-OWNERSHIP.
  {
    id: "L24-S37",
    caption: "SiliconRoot v. Claimant Labs",
    era: ERA,
    year: YEAR,
    summary:
      "SiliconRoot sues over a layout secret — but its own paperwork shows it sold that secret, outright, to another firm three years ago.",
    works: {
      original: { title: "Layout Secret", kind: "code", caption: "A secret SiliconRoot already sold", year: 2238 },
      accused: { title: "Claimant's layout", kind: "code", caption: "The rival's accused design", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: misappropriated,
    registration: reg("Meridian Silicon (assignee)", "NDA-2238-889", 2238),
    claim: { text: "SiliconRoot sues on a layout secret its own records show it sold to another firm three years ago. It no longer owns the secret. Broken chain of title." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L24-S38",
    caption: "AeroNimbus v. Successor Air",
    era: ERA,
    year: YEAR,
    summary:
      "AeroNimbus claims a firmware secret it says it inherited in a merger — but the assignment was never completed, and the secret still belongs to the predecessor.",
    works: {
      original: { title: "Autopilot Secret", kind: "code", caption: "A secret with an incomplete assignment", year: 2239 },
      accused: { title: "Successor's autopilot", kind: "code", caption: "The rival's accused firmware", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: misappropriated,
    registration: reg("Skyward Predecessor Co.", "NDA-2239-140", 2239),
    claim: { text: "AeroNimbus says it inherited the secret in a merger, but the assignment was never completed — the predecessor still owns it. AeroNimbus lacks standing." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Independent development, earlier — TS-PRIORITY (weighted).
  {
    id: "L24-S39",
    caption: "GridSense v. Priorworks",
    era: ERA,
    year: YEAR,
    summary:
      "GridSense says Priorworks copied its demand model — but Priorworks demonstrably built and deployed that model three years before GridSense's ever existed.",
    works: {
      original: { title: "GridSense model", kind: "form", caption: "Built by GridSense in 2240", year: 2240 },
      accused: { title: "Priorworks model", kind: "form", caption: "Deployed independently in 2237", year: 2237 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: fairMeansIndep,
    registration: reg("GridSense", "NDA-2240-451", 2240),
    claim: { text: "GridSense cries copying, but Priorworks's model shipped in 2237 — three years before GridSense's. The earlier, independent build took nothing." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L24-S40",
    caption: "BioSpindle v. Elder Assays",
    era: ERA,
    year: YEAR,
    summary:
      "BioSpindle accuses Elder Assays of lifting its protocol — but Elder's lab notebooks, dated and witnessed, show the same protocol in use years earlier.",
    works: {
      original: { title: "BioSpindle protocol", kind: "book", caption: "Documented by BioSpindle in 2240", year: 2240 },
      accused: { title: "Elder protocol", kind: "book", caption: "In Elder's notebooks since 2236", year: 2236 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: fairMeansIndep,
    registration: reg("BioSpindle", "NDA-2240-118", 2240),
    claim: { text: "BioSpindle says Elder copied its protocol, but Elder's dated, witnessed notebooks show the same procedure years earlier. Independent development — and first." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Wrong division (really a patent gripe) — TS-VENUE.
  {
    id: "L24-S41",
    caption: "TerraBore v. Rival Drilling",
    era: ERA,
    year: YEAR,
    summary:
      "TerraBore's real complaint is that a rival's drill bit copies its patented cutting geometry. A published patent is the opposite of a secret — and this is the wrong division.",
    works: {
      original: { title: "Patented Drill Bit", kind: "form", caption: "A publicly patented invention", year: 2234 },
      accused: { title: "Rival's bit", kind: "form", caption: "Accused of practicing the patent", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    wrongBodyOfLaw: true,
    factorChips: misappropriated,
    registration: reg("TerraBore", "—", 2234),
    claim: { text: "TerraBore says the rival copied its patented drill geometry. Infringing a published patent is a patent matter — wrong division for the Trade Secrets desk." },
    controllingPrecedentId: "TS-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Forged confidentiality record — TS-SEAL.
  {
    id: "L24-S42",
    caption: "OrbitRelay v. Forged NDA",
    era: ERA,
    year: YEAR,
    summary:
      "OrbitRelay waves an NDA to prove the duty of confidence — but the certificate bears an impossible number format and a seal the registry never issued.",
    works: {
      original: { title: "Antenna Secret", kind: "form", caption: "Allegedly under NDA", year: 2239 },
      accused: { title: "Accused array", kind: "form", caption: "The rival's design", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    factorChips: misappropriated,
    registration: reg("OrbitRelay", "NDA-9-XX-000-000", 2239, false),
    claim: { text: "OrbitRelay's NDA carries an impossible number and a seal the registry never issued. The confidentiality record is forged on its face — nothing supports the duty." },
    controllingPrecedentId: "TS-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — litigant cites the wrong rule; the engine grades the true one ==
  {
    id: "L24-S44",
    caption: "HeliosOptics v. Optician Pyle",
    era: ERA,
    year: YEAR,
    summary:
      "Pyle left with nothing but the coating know-how in his own head — no files, no downloads. Helios cites the Improper-Means Rule anyway, calling his memory a 'secret he took.'",
    works: {
      original: { title: "Coating Know-How", kind: "form", caption: "General skill Pyle carries in his head", year: 2239 },
      accused: { title: "Pyle's new work", kind: "form", caption: "Built on remembered general skill", year: 2242 },
    },
    ...defenseIndep,
    claim: {
      text: "Helios cites the Improper-Means Rule to call Pyle's remembered skill a 'secret he carried out the door' — but he downloaded nothing. General knowledge and skill stay with the employee.",
      citedPrecedentId: "waymo-uber",
      citedCorrectly: false,
    },
  },
  {
    id: "L24-S45",
    caption: "MapMesh v. Republish Co.",
    era: ERA,
    year: YEAR,
    summary:
      "MapMesh cites the Misappropriation Rule as if the data were stolen — but the 'secret' data has been public on an open portal all along. Nothing was ever a secret to take.",
    works: {
      original: { title: "Open Portal Data", kind: "form", caption: "Public data, freely available", year: 2237 },
      accused: { title: "Republish dataset", kind: "form", caption: "The same public data", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("MapMesh", "NDA-2237-771", 2237),
    claim: {
      text: "MapMesh cites the Misappropriation Rule to cry theft — but the data has been public on an open portal all along. There is no secret to misappropriate.",
      citedPrecedentId: "TS-MISAPPROP",
      citedCorrectly: false,
    },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L24-S46",
    caption: "GridSense v. Analyst Roe",
    era: ERA,
    year: YEAR,
    summary:
      "Roe took only the general forecasting skill she honed on the job — no models, no files. GridSense cites the Improper-Means Rule to brand that skill a stolen secret.",
    works: {
      original: { title: "Forecasting Skill", kind: "form", caption: "General expertise Roe carries herself", year: 2239 },
      accused: { title: "Roe's new practice", kind: "form", caption: "Built on general skill, not files", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("GridSense", "NDA-2239-452", 2239),
    claim: {
      text: "GridSense cites the Improper-Means Rule to call Roe's honed forecasting skill a 'secret she took' — but she carried out no files, only her own general expertise, which is not a secret at all.",
      citedPrecedentId: "waymo-uber",
      citedCorrectly: false,
    },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
];

const boss: Case = {
  id: "L24-BOSS",
  caption: "Waymo v. Uber Technologies",
  era: ERA,
  year: YEAR,
  summary:
    "A star self-driving engineer downloaded some 14,000 confidential files — LiDAR designs, circuit schematics, testing documentation — in the weeks before leaving to found his own startup, which a ride-hailing giant promptly acquired. He says an engineer 'takes what he knows.' The company says he took the files.",
  works: {
    original: { title: "The 14,000 Files", kind: "form", caption: "Confidential self-driving & LiDAR documents", year: 2240 },
    accused: { title: "The startup's LiDAR program", kind: "code", caption: "Acquired by a ride-hailing giant", year: 2242 },
  },
  ...AS("trade-secret"),
  ...clean,
  factorChips: departing,
  decisiveFactorKeys: ["ts.improper"],
  registration: reg("Waymo LLC", "NDA-2240-001", 2240),
  claim: {
    text: "The company shows a forensic record of some 14,000 confidential files pulled to a personal device before the engineer walked; he insists he 'only took the general expertise any engineer carries.' The general skill was his — the 14,000 files were not.",
  },
  controllingPrecedentId: "waymo-uber",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "waymo-uber", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "Waymo LLC v. Uber Technologies, Inc. (2018)",
    text: "Anthony Levandowski downloaded roughly 14,000 confidential files from Google's self-driving project before founding Otto, which Uber acquired for some $680 million. After a single day of trial testimony laid bare the forensic evidence, Uber settled mid-trial for about $245 million in equity. Levandowski was later criminally charged under the Economic Espionage Act, pleaded guilty, and was sentenced to prison — before receiving a presidential pardon. The lesson stuck: you cannot take 14,000 files with you out the door.",
  },
};

const master: MasterModule = {
  chronoIndex: 18,
  precedent: {
    id: "waymo-uber",
    title: "The Improper-Means Rule",
    era: ERA,
    baseline: false,
    ...AS("trade-secret"),
    plainText:
      "An employee may carry the general skill in their head to a new job — but not the files. Downloading a trove of confidential material on the way out the door is misappropriation by improper means, even before a single secret is used. INFRINGES.",
    authenticText:
      "Acquisition of a trade secret by improper means — including a departing employee's wholesale copying of confidential files in breach of a duty of confidentiality — is misappropriation, independent of subsequent use. General knowledge and skill remain the employee's; documented secrets do not.",
    realCase: "Waymo LLC v. Uber Technologies (2018)",
    year: 2018,
    realQuote: "You cannot take 14,000 files with you out the door.",
    narrows: ["TS-SECRECY"],
  },
  level: {
    id: "L24",
    title: "The Improper-Means Rule",
    era: ERA,
    ...AS("trade-secret"),
    workingPrecedentId: "waymo-uber",
    canonizes: "waymo-uber",
    synopses,
    boss,
  },
  baselinePrecedents: [
    {
      id: "TS-MISAPPROP",
      title: "The Misappropriation Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trade-secret"),
      plainText:
        "A protected trade secret acquired or used by improper means — theft, bribery, hacking, or breach of a duty of confidence — is misappropriation. INFRINGES.",
      authenticText:
        "Misappropriation is the acquisition of a trade secret by one who knows or has reason to know it was obtained by improper means, or its use or disclosure in breach of a duty to maintain secrecy. Liability attaches on improper acquisition, independent of any later use.",
    },
    {
      id: "TS-SECRECY",
      title: "The Secrecy Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trade-secret"),
      plainText:
        "Information that is public knowledge or readily ascertainable is not a trade secret. There is nothing to protect. DISMISS.",
      authenticText:
        "A trade secret must derive independent economic value from not being generally known and not being readily ascertainable by proper means, and be the subject of reasonable secrecy measures. Information already public is unprotectable.",
    },
    {
      id: "TS-PUBLIC",
      title: "The Disclosure Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trade-secret"),
      plainText:
        "A secret that has since become public — published, leaked, or disclosed without restriction — is no longer protectable. DISMISS.",
      authenticText:
        "Trade-secret protection endures only so long as secrecy is maintained. Once the information is disclosed to the public without an obligation of confidence, the secret is extinguished and cannot be reclaimed.",
    },
    {
      id: "TS-OWNERSHIP",
      title: "The Secret-Ownership Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trade-secret"),
      plainText:
        "The plaintiff must actually own the secret, or hold a right that lets them sue on it. If the secret belongs to someone else, DISMISS.",
      authenticText:
        "Standing to sue for misappropriation requires ownership of, or a protectable interest in, the trade secret. A party without a valid claim of ownership or license — a broken chain of title, an incomplete assignment — cannot maintain the action.",
    },
    {
      id: "TS-PRIORITY",
      title: "The Independent-Development Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trade-secret"),
      plainText:
        "A defendant who developed the same thing on their own, and earlier, took nothing. No secret changed hands. DISMISS.",
      authenticText:
        "Independent development is a complete answer to misappropriation. Where the defendant arrived at the information by its own effort — and, on the record, earlier — no trade secret was acquired from the plaintiff.",
    },
    {
      id: "TS-VENUE",
      title: "The Division Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trade-secret"),
      plainText:
        "This division hears trade secrets only. A copyright or patent gripe is the wrong division — DISMISS.",
      authenticText:
        "Trade secret, copyright, and patent are distinct regimes. A complaint that in truth alleges copying of expression or the practicing of a published patent states no trade-secret claim and must be dismissed for want of subject-matter.",
    },
    {
      id: "TS-SEAL",
      title: "The Confidentiality-Seal Rule",
      era: "FOUNDATIONS",
      baseline: true,
      ...AS("trade-secret"),
      plainText:
        "A forged or facially invalid confidentiality certificate or NDA record cannot support the claim. If the seal is forged or the record impossible, DISMISS.",
      authenticText:
        "A confidentiality certificate or executed nondisclosure record is prima facie proof of the duty relied on. A forged seal or a facially impossible record rebuts that proof and leaves the asserted duty of confidence unsupported.",
    },
  ],
};

export default master;
