/**
 * Master 23 — The Recruited-Insider Rule (boss: E.I. du Pont de Nemours v. Kolon
 * Industries, 2011).
 *
 * Regime: TRADE SECRET. Doctrine taught: hiring a rival's talent is ordinarily lawful —
 * an engineer's general skill travels with them. But a *systematic campaign* to recruit a
 * competitor's ex-employees and consultants in order to harvest their documented process
 * secrets is acquisition by improper means. The targeting is the tell: when the point of
 * the hiring is the secrets in the files, not the skill in the heads, it INFRINGES.
 *
 * This is a second trade-secret master; it reuses master 24's baseline grammar
 * (`TS-MISAPPROP` + the six threshold-gate pages) BY STRING and omits `baselinePrecedents`.
 *
 * Skeleton (per docs/CASE_FACTORY.md §5, checked by src/engine/evaluate.test.ts):
 *  - ON-DOCTRINE flip  → baseline FAIR_USE, flip `dupont-kolon` → INFRINGES (a targeted raid).
 *  - COUNTER-EXAMPLE   → baseline INFRINGES, no flip (direct documented theft — plain misappropriation).
 *  - DEFENSE           → baseline FAIR_USE, no flip (one ordinary hire for general skills, no secrets).
 *  - THRESHOLD gate    → baseline DISMISS, no flip (all six trade-secret DISMISS gates rotated).
 *  - MIS-CITATION      → a litigant cites a rule that does not control; the engine grades the true one.
 *
 * Grounded only in case-studies/json/10-ei-du-pont-de-nemours-v-kolon-industries.json.
 */

import type { Case, FactorChip, MasterModule } from "../authoring";
import { AS, clean, mkChip, reg } from "../authoring";

const ERA = "2010s" as const;
const YEAR = 2242;

// --- Evidence-chip presets (six trade-secret chips; override `value` per case) --------

const tsChips = (
  secret: boolean,
  value: boolean,
  measures: boolean,
  campaign: boolean,
  harvest: boolean,
  ordinary: boolean,
): FactorChip[] => [
  mkChip("ts.secret", "Genuinely kept secret?", "Not generally known", "favors-liability", secret),
  mkChip("ts.value", "Valuable because it's secret?", "Independent economic value", "favors-liability", value),
  mkChip("ts.measures", "Reasonable steps to guard it?", "Reasonable secrecy measures", "favors-liability", measures),
  mkChip("ts.campaign", "A targeted campaign to hire the rival's insiders?", "Systematic recruitment of insiders", "favors-liability", campaign),
  mkChip("ts.harvest", "Documented secrets harvested from them?", "Process secrets extracted, not just skill", "favors-liability", harvest),
  mkChip("ts.ordinary", "Just one ordinary hire for general skills?", "Ordinary lateral hire", "favors-defense", ordinary),
];

/** A systematic raid on the rival's people to harvest their documented secrets. */
const recruited = tsChips(true, true, true, true, true, false);
/** Direct documented theft — improper means never in doubt. */
const plainTheft = tsChips(true, true, true, false, true, false);
/** One ordinary lateral hire for general skill; no targeting, no secrets taken. */
const ordinaryHire = tsChips(true, true, true, false, false, true);
/** Public / readily-ascertainable information — no secret at all. */
const publicInfo = tsChips(false, false, false, false, false, false);
/** A once-real secret that has since leaked to the public. */
const leakedSecret = tsChips(false, true, true, false, false, false);

// --- Skeleton helpers (prose varies; the machine-checked answer key does not) --------

/** A recruited-insider raid: baseline FAIR_USE, flips to INFRINGES once the rule is in force. */
const doctrine = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: recruited,
  decisiveFactorKeys: ["ts.campaign"],
  controllingPrecedentId: "dupont-kolon",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "dupont-kolon", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** Direct documented theft — plain misappropriation, no flip needed. */
const plainMisapprop = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: plainTheft,
  decisiveFactorKeys: ["ts.harvest"],
  controllingPrecedentId: "TS-MISAPPROP",
  baselineRuling: "INFRINGES",
  intendedRuling: "INFRINGES",
} satisfies Partial<Case>;

/** One ordinary hire — a complete defense (general skill travels; no secret was taken). */
const defenseOrdinary = {
  ...clean,
  ...AS("trade-secret"),
  factorChips: ordinaryHire,
  decisiveFactorKeys: ["ts.ordinary"],
  controllingPrecedentId: "dupont-kolon",
  baselineRuling: "FAIR_USE",
  intendedRuling: "FAIR_USE",
} satisfies Partial<Case>;

const synopses: Case[] = [
  // === CONTRAST PAIR — same fiber maker, opposite stamp ==============================
  {
    id: "L29-S1",
    caption: "AramidCore v. Halcyon Fibers",
    era: ERA,
    year: YEAR,
    summary:
      "Over eighteen months Halcyon hired nine of AramidCore's spinning-line engineers — one after another — and each arrived with a binder of AramidCore's confidential process sheets. A hiring spree, or a harvest?",
    works: {
      original: { title: "Spinning-Line Process Sheets", kind: "form", caption: "AramidCore's confidential fiber process", year: 2240 },
      accused: { title: "Halcyon's fiber line", kind: "form", caption: "Stood up in months on the recruited sheets", year: 2242 },
    },
    registration: reg("AramidCore", "NDA-2240-118", 2240),
    claim: { text: "AramidCore maps a hire-by-hire campaign that pulled nine engineers and their process binders; Halcyon shrugs that it 'just hired the best people in the field.'" },
    ...doctrine,
  },
  {
    id: "L29-S2",
    caption: "AramidCore v. Chemist Dane",
    era: ERA,
    year: YEAR,
    summary:
      "AramidCore hired away one polymer chemist for her general expertise. She brought no files, joined no scheme, and AramidCore never asked her to. A single ordinary hire.",
    works: {
      original: { title: "Aramid Chemistry Know-How", kind: "form", caption: "General skill Dane carries in her head", year: 2239 },
      accused: { title: "Dane's new bench work", kind: "form", caption: "Built on general expertise, not files", year: 2242 },
    },
    registration: reg("AramidCore", "NDA-2239-204", 2239),
    claim: { text: "A rival calls Dane's hire 'the theft of our whole program,' but she took no documents and joined no campaign — one lateral hire for the skill in her head." },
    ...defenseOrdinary,
  },

  // === ON-DOCTRINE — a systematic raid to harvest documented process secrets =========
  {
    id: "L29-S3",
    caption: "PolyStrand v. Vantar Composites",
    era: ERA,
    year: YEAR,
    summary:
      "Vantar's recruiters worked down a roster of PolyStrand's process team, hiring seven in a year, each debriefed on the extrusion recipe within a week of starting.",
    works: {
      original: { title: "Extrusion Recipe Dossier", kind: "form", caption: "PolyStrand's confidential process", year: 2240 },
      accused: { title: "Vantar's extrusion line", kind: "form", caption: "Built on the debriefed recipes", year: 2242 },
    },
    registration: reg("PolyStrand", "NDA-2240-331", 2240),
    claim: { text: "PolyStrand shows a targeted roster and debrief memos; Vantar insists it merely 'competed for scarce talent.' The debriefs harvested the recipe, not the talent." },
    ...doctrine,
  },
  {
    id: "L29-S4",
    caption: "FiberForge v. Cordell Industries",
    era: ERA,
    year: YEAR,
    summary:
      "Cordell hired FiberForge's departing line supervisors in a wave, then had each reconstruct the heat-draw schedule from memory into a shared 'onboarding' document.",
    works: {
      original: { title: "Heat-Draw Schedule", kind: "form", caption: "FiberForge's confidential parameters", year: 2239 },
      accused: { title: "Cordell's draw line", kind: "form", caption: "Rebuilt from the reconstructed schedule", year: 2242 },
    },
    registration: reg("FiberForge", "NDA-2239-556", 2239),
    claim: { text: "FiberForge produces the 'onboarding' file where each new hire wrote out its heat-draw numbers; Cordell says it only 'documented what its staff knew.'" },
    ...doctrine,
  },
  {
    id: "L29-S5",
    caption: "ThermoCast v. Meridian Materials",
    era: ERA,
    year: YEAR,
    summary:
      "Meridian recruited a cluster of ThermoCast's kiln operators and a former consultant, all onto one project, all tasked with rebuilding ThermoCast's firing curve.",
    works: {
      original: { title: "Kiln Firing Curve", kind: "form", caption: "ThermoCast's confidential ceramics process", year: 2240 },
      accused: { title: "Meridian's kiln program", kind: "form", caption: "Assembled from the recruited cluster", year: 2242 },
    },
    registration: reg("ThermoCast", "NDA-2240-770", 2240),
    claim: { text: "ThermoCast traces a cluster of operators plus its old consultant, all pointed at one firing curve; Meridian calls it 'assembling a qualified team.'" },
    ...doctrine,
  },
  {
    id: "L29-S6",
    caption: "CarbonWeave v. Crossraid Labs",
    era: ERA,
    year: YEAR,
    summary:
      "Crossraid's headhunters targeted CarbonWeave's weave-pattern group by name, hiring five, and debriefed each on the loom-tension tables their first week.",
    works: {
      original: { title: "Loom-Tension Tables", kind: "form", caption: "CarbonWeave's confidential weave data", year: 2239 },
      accused: { title: "Crossraid's weave line", kind: "form", caption: "Tuned to the harvested tables", year: 2242 },
    },
    registration: reg("CarbonWeave", "NDA-2239-889", 2239),
    claim: { text: "CarbonWeave shows a by-name target list and week-one debriefs; Crossraid says a company is 'free to hire whom it likes.' The debriefs took the tables." },
    ...doctrine,
  },
  {
    id: "L29-S7",
    caption: "AlloyArc v. Enticet Metals",
    era: ERA,
    year: YEAR,
    summary:
      "Enticet ran a quiet campaign to peel off AlloyArc's melt-shop crew, hiring six, each asked to hand over their old alloy-composition logs 'for reference.'",
    works: {
      original: { title: "Alloy-Composition Logs", kind: "book", caption: "AlloyArc's confidential metallurgy", year: 2240 },
      accused: { title: "Enticet's melt shop", kind: "book", caption: "Working from the surrendered logs", year: 2242 },
    },
    registration: reg("AlloyArc", "NDA-2240-140", 2240),
    claim: { text: "AlloyArc shows the request that each hire bring their composition logs 'for reference'; Enticet says onboarding paperwork 'is routine.' The logs were the point." },
    ...doctrine,
  },
  {
    id: "L29-S8",
    caption: "CeramCoat v. Sway Ceramics",
    era: ERA,
    year: YEAR,
    summary:
      "Sway recruited CeramCoat's coating chemists one per quarter for two years, each debriefed on the deposition schedule, until Sway's line matched CeramCoat's.",
    works: {
      original: { title: "Deposition Schedule", kind: "form", caption: "CeramCoat's confidential coating process", year: 2239 },
      accused: { title: "Sway's coating line", kind: "form", caption: "Converged on the debriefed schedule", year: 2242 },
    },
    registration: reg("CeramCoat", "NDA-2239-330", 2239),
    claim: { text: "CeramCoat charts a steady, deliberate poaching of its coating chemists; Sway says it 'grew a team the honest way.' The quarterly debriefs say otherwise." },
    ...doctrine,
  },
  {
    id: "L29-S9",
    caption: "NanoMesh v. Siphon Nano",
    era: ERA,
    year: YEAR,
    summary:
      "Siphon set out to hire NanoMesh's entire deposition team, landed eight, and had them jointly rebuild the reactor-timing recipe into a shared internal wiki.",
    works: {
      original: { title: "Reactor-Timing Recipe", kind: "form", caption: "NanoMesh's confidential nanofilm process", year: 2240 },
      accused: { title: "Siphon's reactor wiki", kind: "code", caption: "The rebuilt recipe, shared internally", year: 2242 },
    },
    registration: reg("NanoMesh", "NDA-2240-662", 2240),
    claim: { text: "NanoMesh shows the internal wiki its eight ex-staff filled with the reactor recipe; Siphon calls it 'capturing institutional knowledge.' That knowledge was NanoMesh's secret." },
    ...doctrine,
  },
  {
    id: "L29-S10",
    caption: "ResinReach v. Poachwell Resins",
    era: ERA,
    year: YEAR,
    summary:
      "Poachwell targeted ResinReach's cure-cycle engineers, hiring five in a coordinated sweep, each asked to reproduce the epoxy cure table from memory on arrival.",
    works: {
      original: { title: "Epoxy Cure Table", kind: "form", caption: "ResinReach's confidential cure cycle", year: 2239 },
      accused: { title: "Poachwell's cure program", kind: "form", caption: "Built on the reproduced tables", year: 2242 },
    },
    registration: reg("ResinReach", "NDA-2239-773", 2239),
    claim: { text: "ResinReach shows a coordinated sweep and the reproduced cure tables; Poachwell insists it 'valued their experience, not their paperwork.' The tables came anyway." },
    ...doctrine,
  },
  {
    id: "L29-S11",
    caption: "FoundryLine v. Headwater Casting",
    era: ERA,
    year: YEAR,
    summary:
      "Headwater recruited FoundryLine's mold-design team wholesale and a former process consultant, all directed to reconstruct the sand-binder formula.",
    works: {
      original: { title: "Sand-Binder Formula", kind: "form", caption: "FoundryLine's confidential casting mix", year: 2240 },
      accused: { title: "Headwater's binder", kind: "form", caption: "Reconstructed by the recruited team", year: 2242 },
    },
    registration: reg("FoundryLine", "NDA-2240-448", 2240),
    claim: { text: "FoundryLine shows the whole mold team plus its old consultant, all rebuilding one formula; Headwater says it 'staffed up in a tight market.' The formula was the harvest." },
    ...doctrine,
  },
  {
    id: "L29-S12",
    caption: "SpindleWorks v. Reelin Fibers",
    era: ERA,
    year: YEAR,
    summary:
      "Reelin worked through SpindleWorks's spinning crew name by name, hiring seven, each debriefed on the draw-ratio settings within days of joining.",
    works: {
      original: { title: "Draw-Ratio Settings", kind: "form", caption: "SpindleWorks's confidential spin parameters", year: 2239 },
      accused: { title: "Reelin's spin line", kind: "form", caption: "Set to the debriefed ratios", year: 2242 },
    },
    registration: reg("SpindleWorks", "NDA-2239-514", 2239),
    claim: { text: "SpindleWorks shows a name-by-name hiring list and the draw-ratio debriefs; Reelin says it 'recruited openly and fairly.' The debriefs harvested the settings." },
    ...doctrine,
  },
  {
    id: "L29-S13",
    caption: "GlassGrain v. Tempt Glassworks",
    era: ERA,
    year: YEAR,
    summary:
      "Tempt targeted GlassGrain's tempering line, hiring six operators in a season, then had them jointly rebuild the quench-timing chart that GlassGrain guarded.",
    works: {
      original: { title: "Quench-Timing Chart", kind: "form", caption: "GlassGrain's confidential tempering data", year: 2240 },
      accused: { title: "Tempt's tempering line", kind: "form", caption: "Rebuilt from the recruited crew", year: 2242 },
    },
    registration: reg("GlassGrain", "NDA-2240-208", 2240),
    claim: { text: "GlassGrain shows a season-long raid on its tempering line and the rebuilt quench chart; Tempt says it 'hired qualified glassmakers.' It hired them for the chart." },
    ...doctrine,
  },
  {
    id: "L29-S14",
    caption: "FlexShield v. Raider Armor",
    era: ERA,
    year: YEAR,
    summary:
      "Raider set a goal of hiring FlexShield's laminate team and met it, landing five, each asked to hand over their ply-stacking specs 'to get up to speed.'",
    works: {
      original: { title: "Ply-Stacking Specs", kind: "form", caption: "FlexShield's confidential laminate layup", year: 2239 },
      accused: { title: "Raider's armor panel", kind: "form", caption: "Laid up on the surrendered specs", year: 2242 },
    },
    registration: reg("FlexShield", "NDA-2239-119", 2239),
    claim: { text: "FlexShield shows the internal goal to hire its laminate team and the specs each surrendered; Raider says onboarding 'always gathers references.' These references were secrets." },
    ...doctrine,
  },
  {
    id: "L29-S15",
    caption: "GrapheneGrid v. Coax Carbon",
    era: ERA,
    year: YEAR,
    summary:
      "Coax quietly hired GrapheneGrid's synthesis chemists in sequence, six over a year, each debriefed on the furnace-gas recipe before their badges were cold.",
    works: {
      original: { title: "Furnace-Gas Recipe", kind: "form", caption: "GrapheneGrid's confidential synthesis", year: 2240 },
      accused: { title: "Coax's synthesis line", kind: "form", caption: "Running the debriefed recipe", year: 2242 },
    },
    registration: reg("GrapheneGrid", "NDA-2240-773", 2240),
    claim: { text: "GrapheneGrid shows a sequenced hire of its chemists and immediate recipe debriefs; Coax says it 'invested in people.' It invested in the recipe those people carried." },
    ...doctrine,
  },
  {
    id: "L29-S16",
    caption: "MoltenMark v. Wooing Metals",
    era: ERA,
    year: YEAR,
    summary:
      "Wooing courted MoltenMark's continuous-casting crew as a group, hiring seven, and had them jointly write out the mold-flux formula MoltenMark treated as its crown jewel.",
    works: {
      original: { title: "Mold-Flux Formula", kind: "book", caption: "MoltenMark's confidential casting flux", year: 2239 },
      accused: { title: "Wooing's caster", kind: "book", caption: "Fed by the written-out formula", year: 2242 },
    },
    registration: reg("MoltenMark", "NDA-2239-451", 2239),
    claim: { text: "MoltenMark shows the crew hired as a bloc and the formula they wrote out together; Wooing says it 'assembled expertise.' The assembly reproduced the secret." },
    ...doctrine,
  },
  {
    id: "L29-S17",
    caption: "StrandLoom v. Beckon Textiles",
    era: ERA,
    year: YEAR,
    summary:
      "Beckon targeted StrandLoom's weave engineers by name, hiring five, each asked in their first week to reconstruct the pick-density tables from memory.",
    works: {
      original: { title: "Pick-Density Tables", kind: "form", caption: "StrandLoom's confidential weave settings", year: 2240 },
      accused: { title: "Beckon's fabric line", kind: "form", caption: "Woven to the reconstructed tables", year: 2242 },
    },
    registration: reg("StrandLoom", "NDA-2240-337", 2240),
    claim: { text: "StrandLoom shows a targeted list and the week-one reconstructions; Beckon says it 'hired experienced weavers.' The reconstructions were the density tables, verbatim." },
    ...doctrine,
  },
  {
    id: "L29-S18",
    caption: "HydroCure v. Overtar Chemicals",
    era: ERA,
    year: YEAR,
    summary:
      "Overtar ran a campaign against HydroCure's process group, hiring six chemists and a departed consultant, all pointed at rebuilding the catalyst-loading sheet.",
    works: {
      original: { title: "Catalyst-Loading Sheet", kind: "form", caption: "HydroCure's confidential catalysis data", year: 2239 },
      accused: { title: "Overtar's reactor", kind: "form", caption: "Loaded per the rebuilt sheet", year: 2242 },
    },
    registration: reg("HydroCure", "NDA-2239-660", 2239),
    claim: { text: "HydroCure shows a campaign, six chemists, and its old consultant, all rebuilding one loading sheet; Overtar says it 'competed for talent.' The sheet was the objective." },
    ...doctrine,
  },
  {
    id: "L29-S19",
    caption: "PressForge v. Entice Forging",
    era: ERA,
    year: YEAR,
    summary:
      "Entice hired PressForge's die-design team in a coordinated wave, each debriefed on the forging-temperature ladder within a week, until Entice's dies matched.",
    works: {
      original: { title: "Forging-Temperature Ladder", kind: "form", caption: "PressForge's confidential forging schedule", year: 2240 },
      accused: { title: "Entice's die line", kind: "form", caption: "Forged on the debriefed ladder", year: 2242 },
    },
    registration: reg("PressForge", "NDA-2240-909", 2240),
    claim: { text: "PressForge shows the coordinated wave and the temperature-ladder debriefs; Entice says it 'grew its die team.' The debriefs harvested the schedule, not the team." },
    ...doctrine,
  },
  {
    id: "L29-S20",
    caption: "LatticeLab v. Recruital Structures",
    era: ERA,
    year: YEAR,
    summary:
      "Recruital set out to hire LatticeLab's lattice-printing engineers and did, five of them, each asked to reconstruct the print-path parameters into a shared file.",
    works: {
      original: { title: "Print-Path Parameters", kind: "code", caption: "LatticeLab's confidential print settings", year: 2239 },
      accused: { title: "Recruital's printer", kind: "code", caption: "Driven by the reconstructed parameters", year: 2242 },
    },
    registration: reg("LatticeLab", "NDA-2239-771", 2239),
    claim: { text: "LatticeLab shows a deliberate hire of its print team and the shared file they reconstructed; Recruital says it 'onboarded engineers.' The file was the parameter set." },
    ...doctrine,
  },
  {
    id: "L29-S21",
    caption: "AeroLaminate v. Talonhire Composites",
    era: ERA,
    year: YEAR,
    summary:
      "Talonhire targeted AeroLaminate's autoclave crew, hiring six, each debriefed on the cure-pressure profile their first week, until Talonhire's panels matched.",
    works: {
      original: { title: "Cure-Pressure Profile", kind: "form", caption: "AeroLaminate's confidential autoclave data", year: 2240 },
      accused: { title: "Talonhire's panel line", kind: "form", caption: "Cured to the debriefed profile", year: 2242 },
    },
    registration: reg("AeroLaminate", "NDA-2240-118", 2240),
    claim: { text: "AeroLaminate shows the targeted autoclave crew and the week-one pressure debriefs; Talonhire says it 'hired qualified people.' It hired them for the profile." },
    ...doctrine,
  },
  {
    id: "L29-S22",
    caption: "TitanTemper v. Poachmont Alloys",
    era: ERA,
    year: YEAR,
    summary:
      "Poachmont recruited TitanTemper's heat-treat engineers in sequence, seven over eighteen months, each asked to bring their quench-and-temper logs 'for continuity.'",
    works: {
      original: { title: "Quench-and-Temper Logs", kind: "book", caption: "TitanTemper's confidential heat-treat data", year: 2239 },
      accused: { title: "Poachmont's heat-treat line", kind: "book", caption: "Run from the surrendered logs", year: 2242 },
    },
    registration: reg("TitanTemper", "NDA-2239-330", 2239),
    claim: { text: "TitanTemper shows a sequenced raid and the logs each engineer was told to bring; Poachmont says continuity paperwork 'is standard.' The logs were the secret." },
    ...doctrine,
  },

  // === DEFENSE — one ordinary hire for general skill → FAIR MEANS =====================
  {
    id: "L29-S23",
    caption: "PolyStrand v. Engineer Vale",
    era: ERA,
    year: YEAR,
    summary:
      "Vale left PolyStrand for a rival on his own initiative, taking only his general polymer expertise. No files, no recruiter, no scheme — one engineer changing jobs.",
    works: {
      original: { title: "General Polymer Skill", kind: "form", caption: "Expertise Vale carries himself", year: 2239 },
      accused: { title: "Vale's new role", kind: "form", caption: "Built on general skill, not documents", year: 2242 },
    },
    registration: reg("PolyStrand", "NDA-2239-556", 2239),
    claim: { text: "PolyStrand calls Vale's departure 'a raid on our process,' but he answered no campaign and carried no files — a lone engineer taking the skill in his head." },
    ...defenseOrdinary,
  },
  {
    id: "L29-S24",
    caption: "FiberForge v. Weaver Sung",
    era: ERA,
    year: YEAR,
    summary:
      "Sung took a job at a competitor after years at FiberForge, bringing only her craft. Her new employer asked for no documents and targeted no one else.",
    works: {
      original: { title: "Weaving Craft", kind: "form", caption: "Sung's own general skill", year: 2240 },
      accused: { title: "Sung's new bench", kind: "form", caption: "General skill, no files", year: 2242 },
    },
    registration: reg("FiberForge", "NDA-2240-331", 2240),
    claim: { text: "FiberForge says losing Sung 'gutted its line,' but she brought no specs and joined no scheme. General skill and experience leave with the employee." },
    ...defenseOrdinary,
  },
  {
    id: "L29-S25",
    caption: "ThermoCast v. Metallurgist Ostrow",
    era: ERA,
    year: YEAR,
    summary:
      "Ostrow answered a public job posting and moved to a rival kiln shop, carrying nothing but his own know-how. No harvesting, no targeting — an ordinary move.",
    works: {
      original: { title: "Kiln Know-How", kind: "form", caption: "Ostrow's general expertise", year: 2239 },
      accused: { title: "Ostrow's new kiln", kind: "form", caption: "Run on his own experience", year: 2242 },
    },
    registration: reg("ThermoCast", "NDA-2239-770", 2239),
    claim: { text: "ThermoCast brands Ostrow's hire 'the loss of our firing secret,' but he took no firing curve and no one recruited a team around him. Skill is his to carry." },
    ...defenseOrdinary,
  },
  {
    id: "L29-S26",
    caption: "CarbonWeave v. Technician Bly",
    era: ERA,
    year: YEAR,
    summary:
      "Bly changed employers for better pay, bringing only her general weaving experience. Her new firm made no coordinated hires and asked for no tension tables.",
    works: {
      original: { title: "Weaving Experience", kind: "form", caption: "Bly's general craft", year: 2240 },
      accused: { title: "Bly's new line", kind: "form", caption: "Her own experience, no data", year: 2242 },
    },
    registration: reg("CarbonWeave", "NDA-2240-889", 2240),
    claim: { text: "CarbonWeave says Bly's move 'handed a rival our loom secret,' but she carried no tables and joined no campaign. One ordinary hire is not misappropriation." },
    ...defenseOrdinary,
  },
  {
    id: "L29-S27",
    caption: "CeramCoat v. Ceramicist Adair",
    era: ERA,
    year: YEAR,
    summary:
      "Adair retired from CeramCoat, then took a part-time role at a small rival, sharing only his general ceramics knowledge. No files, no recruiter, no team raid.",
    works: {
      original: { title: "Ceramics Knowledge", kind: "form", caption: "Adair's general expertise", year: 2239 },
      accused: { title: "Adair's consulting", kind: "form", caption: "General knowledge, no documents", year: 2242 },
    },
    registration: reg("CeramCoat", "NDA-2239-330", 2239),
    claim: { text: "CeramCoat calls Adair's part-time role 'a leak of our coating secret,' but he took no deposition schedule and no scheme surrounded him. His know-how is his own." },
    ...defenseOrdinary,
  },
  {
    id: "L29-S28",
    caption: "NanoMesh v. Physicist Corrin",
    era: ERA,
    year: YEAR,
    summary:
      "Corrin left NanoMesh for a startup she had no hand in choosing, bringing only her training. The startup targeted no one and gathered no reactor recipes.",
    works: {
      original: { title: "Physics Training", kind: "form", caption: "Corrin's general expertise", year: 2240 },
      accused: { title: "Corrin's startup role", kind: "form", caption: "Her training, not NanoMesh's files", year: 2242 },
    },
    registration: reg("NanoMesh", "NDA-2240-662", 2240),
    claim: { text: "NanoMesh says Corrin 'walked out with our synthesis edge,' but she carried no recipe and joined no coordinated hire. Her general physics stays hers." },
    ...defenseOrdinary,
  },
  {
    id: "L29-S29",
    caption: "FoundryLine v. Foreman Nagy",
    era: ERA,
    year: YEAR,
    summary:
      "Nagy took a foreman post at a competing foundry after a layoff, bringing only his floor experience. No documents, no debrief, no orchestrated hiring wave.",
    works: {
      original: { title: "Floor Experience", kind: "form", caption: "Nagy's general skill", year: 2239 },
      accused: { title: "Nagy's new floor", kind: "form", caption: "Experience, not the binder formula", year: 2242 },
    },
    registration: reg("FoundryLine", "NDA-2239-448", 2239),
    claim: { text: "FoundryLine calls Nagy's new job 'the theft of our casting mix,' but he carried no formula and answered no campaign. A laid-off foreman may take his experience." },
    ...defenseOrdinary,
  },
  {
    id: "L29-S30",
    caption: "SpindleWorks v. Spinner Okafor",
    era: ERA,
    year: YEAR,
    summary:
      "Okafor moved to a rival spinner for a promotion, carrying only her craft. Her new employer asked for no settings and made no other hires from SpindleWorks.",
    works: {
      original: { title: "Spinning Craft", kind: "form", caption: "Okafor's general skill", year: 2240 },
      accused: { title: "Okafor's new role", kind: "form", caption: "Her craft, not the ratio tables", year: 2242 },
    },
    registration: reg("SpindleWorks", "NDA-2240-514", 2240),
    claim: { text: "SpindleWorks says Okafor's promotion 'cost us our draw settings,' but she brought no tables and joined no raid. One ordinary hire takes nothing protectable." },
    ...defenseOrdinary,
  },

  // === COUNTER-EXAMPLES — direct documented theft: improper means never in doubt =====
  {
    id: "L29-S31",
    caption: "ResinReach v. NightLadle",
    era: ERA,
    year: YEAR,
    summary:
      "NightLadle's operatives broke into ResinReach's plant after hours and photographed the cure-cycle binder page by page. No hire, no recruiter — a straight burglary.",
    works: {
      original: { title: "Cure-Cycle Binder", kind: "book", caption: "ResinReach's confidential process", year: 2240 },
      accused: { title: "NightLadle's photos", kind: "photo", caption: "Shot in an after-hours break-in", year: 2242 },
    },
    registration: reg("ResinReach", "NDA-2240-773", 2240),
    claim: { text: "ResinReach's cameras caught NightLadle in the plant photographing its cure binder. Breaking in to copy the documents is improper means, full stop." },
    ...plainMisapprop,
  },
  {
    id: "L29-S32",
    caption: "GlassGrain v. HackHearth",
    era: ERA,
    year: YEAR,
    summary:
      "HackHearth breached GlassGrain's network and exfiltrated the quench-timing files. No employees, no scheme — a naked intrusion into the servers.",
    works: {
      original: { title: "Quench-Timing Files", kind: "code", caption: "GlassGrain's confidential tempering data", year: 2239 },
      accused: { title: "HackHearth dump", kind: "code", caption: "Exfiltrated in a network breach", year: 2242 },
    },
    registration: reg("GlassGrain", "NDA-2239-451", 2239),
    claim: { text: "GlassGrain's forensic report shows HackHearth breaching its network and pulling the timing files. Acquisition by hacking is misappropriation on its face." },
    ...plainMisapprop,
  },
  {
    id: "L29-S33",
    caption: "FlexShield v. BribeWorks",
    era: ERA,
    year: YEAR,
    summary:
      "BribeWorks paid a current FlexShield technician to slip out the ply-stacking specs. The payment went to email; the specs went to BribeWorks. No hiring involved.",
    works: {
      original: { title: "Ply-Stacking Specs", kind: "form", caption: "FlexShield's confidential layup", year: 2240 },
      accused: { title: "BribeWorks's copy", kind: "form", caption: "Bought through a bribed insider", year: 2242 },
    },
    registration: reg("FlexShield", "NDA-2240-119", 2240),
    claim: { text: "FlexShield produces the payment trail: BribeWorks bribed a technician to hand over the specs. Acquisition by bribery is misappropriation, no recruitment needed." },
    ...plainMisapprop,
  },
  {
    id: "L29-S34",
    caption: "GrapheneGrid v. SpyStack",
    era: ERA,
    year: YEAR,
    summary:
      "SpyStack planted a hidden camera over GrapheneGrid's synthesis furnace and filmed the process it was barred from seeing. Espionage, not employment.",
    works: {
      original: { title: "Synthesis Process", kind: "form", caption: "GrapheneGrid's guarded furnace process", year: 2239 },
      accused: { title: "SpyStack footage", kind: "film", caption: "Captured by a hidden camera", year: 2242 },
    },
    registration: reg("GrapheneGrid", "NDA-2239-773", 2239),
    claim: { text: "GrapheneGrid found the camera SpyStack hid over its furnace. Surreptitious surveillance to steal a guarded process is textbook improper means." },
    ...plainMisapprop,
  },

  // === THRESHOLD DISTRACTORS — rotate all six DISMISS gates ==========================
  // Not a secret at all (public / readily ascertainable) — TS-SECRECY.
  {
    id: "L29-S35",
    caption: "MoltenMark v. Openmelt",
    era: ERA,
    year: YEAR,
    summary:
      "MoltenMark sues over a 'secret' flux formula — but the very formula is printed, step for step, in MoltenMark's own published patent.",
    works: {
      original: { title: "Flux Formula", kind: "form", caption: "Described in a published patent", year: 2236 },
      accused: { title: "Openmelt's flux", kind: "form", caption: "The same published formula", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("MoltenMark", "NDA-2236-118", 2236),
    claim: { text: "MoltenMark calls the flux 'our crown-jewel secret,' but it is spelled out in MoltenMark's own published patent. Public knowledge is not a trade secret." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L29-S36",
    caption: "StrandLoom v. Commons Cloth",
    era: ERA,
    year: YEAR,
    summary:
      "StrandLoom claims a 'secret' weave-pattern library — but the identical patterns are a free download from a public textile-standards archive.",
    works: {
      original: { title: "Weave-Pattern Library", kind: "form", caption: "Freely downloadable from a public archive", year: 2237 },
      accused: { title: "Commons pattern set", kind: "form", caption: "The same public download", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("StrandLoom", "NDA-2237-337", 2237),
    claim: { text: "StrandLoom insists the patterns are 'proprietary,' but anyone can pull the same file from the public standards archive. Readily ascertainable — no secret." },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Secrecy since lost (disclosed to the public) — TS-PUBLIC.
  {
    id: "L29-S37",
    caption: "HydroCure v. Latecure Chemicals",
    era: ERA,
    year: YEAR,
    summary:
      "HydroCure's catalyst recipe was once a real secret — until HydroCure itself published it in a peer-reviewed journal two years ago. The cat is out of the bag.",
    works: {
      original: { title: "Catalyst Recipe", kind: "form", caption: "Published by HydroCure in 2240", year: 2240 },
      accused: { title: "Latecure's catalyst", kind: "form", caption: "Built from the published paper", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    inPublicDomain: true,
    factorChips: leakedSecret,
    registration: reg("HydroCure", "NDA-2238-660", 2238),
    claim: { text: "HydroCure sues on a recipe it printed in a journal two years back. Once disclosed to the public without restriction, a secret is gone for good." },
    controllingPrecedentId: "TS-PUBLIC",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L29-S38",
    caption: "PressForge v. Postprint Forging",
    era: ERA,
    year: YEAR,
    summary:
      "PressForge presented its whole forging-temperature ladder at an open industry conference last year, slides and all. Now it calls that same ladder a secret.",
    works: {
      original: { title: "Temperature Ladder", kind: "form", caption: "Presented openly at a 2241 conference", year: 2241 },
      accused: { title: "Postprint's ladder", kind: "form", caption: "Copied from the public slides", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    inPublicDomain: true,
    factorChips: leakedSecret,
    registration: reg("PressForge", "NDA-2238-909", 2238),
    claim: { text: "PressForge showed the entire ladder to an open conference, then sued when a rival used it. A secret disclosed to the public without restriction is extinguished." },
    controllingPrecedentId: "TS-PUBLIC",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Broken chain of ownership — TS-OWNERSHIP.
  {
    id: "L29-S39",
    caption: "LatticeLab v. Assignee Structures",
    era: ERA,
    year: YEAR,
    summary:
      "LatticeLab sues over a print-path secret — but its own paperwork shows it sold that secret, outright, to another firm three years ago.",
    works: {
      original: { title: "Print-Path Secret", kind: "code", caption: "A secret LatticeLab already sold", year: 2238 },
      accused: { title: "Assignee's print path", kind: "code", caption: "The rival's accused settings", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: plainTheft,
    registration: reg("Meridian Lattice (assignee)", "NDA-2238-771", 2238),
    claim: { text: "LatticeLab sues on a print-path secret its own records show it sold to another firm three years ago. It no longer owns the secret. Broken chain of title." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L29-S40",
    caption: "AeroLaminate v. Successor Composites",
    era: ERA,
    year: YEAR,
    summary:
      "AeroLaminate claims a cure-profile secret it says it inherited in a merger — but the assignment was never completed, and the secret still belongs to the predecessor.",
    works: {
      original: { title: "Cure-Profile Secret", kind: "form", caption: "A secret with an incomplete assignment", year: 2239 },
      accused: { title: "Successor's profile", kind: "form", caption: "The rival's accused autoclave data", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    ownershipValid: false,
    factorChips: plainTheft,
    registration: reg("Skyward Predecessor Co.", "NDA-2239-118", 2239),
    claim: { text: "AeroLaminate says it inherited the secret in a merger, but the assignment was never completed — the predecessor still owns it. AeroLaminate lacks standing." },
    controllingPrecedentId: "TS-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Independent development, earlier — TS-PRIORITY.
  {
    id: "L29-S41",
    caption: "TitanTemper v. Priorforge Alloys",
    era: ERA,
    year: YEAR,
    summary:
      "TitanTemper says Priorforge copied its heat-treat schedule — but Priorforge demonstrably developed and ran that schedule three years before TitanTemper's ever existed.",
    works: {
      original: { title: "TitanTemper schedule", kind: "book", caption: "Documented by TitanTemper in 2240", year: 2240 },
      accused: { title: "Priorforge schedule", kind: "book", caption: "In use independently since 2237", year: 2237 },
    },
    ...clean,
    ...AS("trade-secret"),
    accusedPredatesOriginal: true,
    factorChips: ordinaryHire,
    registration: reg("TitanTemper", "NDA-2240-330", 2240),
    claim: { text: "TitanTemper cries copying, but Priorforge's schedule ran in 2237 — three years before TitanTemper's. The earlier, independent build took nothing." },
    controllingPrecedentId: "TS-PRIORITY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Wrong division (really a patent gripe) — TS-VENUE.
  {
    id: "L29-S42",
    caption: "FiberForge v. Rival Weave",
    era: ERA,
    year: YEAR,
    summary:
      "FiberForge's real complaint is that a rival's fiber practices its patented spinneret geometry. A published patent is the opposite of a secret — and this is the wrong division.",
    works: {
      original: { title: "Patented Spinneret", kind: "form", caption: "A publicly patented invention", year: 2234 },
      accused: { title: "Rival's spinneret", kind: "form", caption: "Accused of practicing the patent", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    wrongBodyOfLaw: true,
    factorChips: plainTheft,
    registration: reg("FiberForge", "—", 2234),
    claim: { text: "FiberForge says the rival copied its patented spinneret geometry. Infringing a published patent is a patent matter — wrong division for the Trade Secrets desk." },
    controllingPrecedentId: "TS-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Forged confidentiality record — TS-SEAL.
  {
    id: "L29-S43",
    caption: "ThermoCast v. Unsealed NDA",
    era: ERA,
    year: YEAR,
    summary:
      "ThermoCast waves an NDA to prove the duty of confidence — but the certificate bears an impossible number format and a seal the registry never issued.",
    works: {
      original: { title: "Firing-Curve Secret", kind: "form", caption: "Allegedly under NDA", year: 2239 },
      accused: { title: "Accused kiln line", kind: "form", caption: "The rival's process", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    factorChips: plainTheft,
    registration: reg("ThermoCast", "NDA-9-XX-000-000", 2239, false),
    claim: { text: "ThermoCast's NDA carries an impossible number and a seal the registry never issued. The confidentiality record is forged on its face — nothing supports the duty." },
    controllingPrecedentId: "TS-SEAL",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // === MIS-CITATION — litigant cites the wrong rule; the engine grades the true one ==
  {
    id: "L29-S44",
    caption: "AramidCore v. Chemist Idara",
    era: ERA,
    year: YEAR,
    summary:
      "Idara left AramidCore alone, for her own reasons, carrying only general skill. AramidCore cites the Recruited-Insider Rule anyway, calling one departure 'a raid.'",
    works: {
      original: { title: "General Chemistry Skill", kind: "form", caption: "Expertise Idara carries herself", year: 2239 },
      accused: { title: "Idara's new bench", kind: "form", caption: "Built on general skill, not files", year: 2242 },
    },
    ...defenseOrdinary,
    claim: {
      text: "AramidCore cites the Recruited-Insider Rule to brand one ordinary departure 'a targeted campaign' — but there was no campaign and no file taken. A single hire of general skill is lawful.",
      citedPrecedentId: "dupont-kolon",
      citedCorrectly: false,
    },
  },
  {
    id: "L29-S45",
    caption: "PolyStrand v. Republic Fibers",
    era: ERA,
    year: YEAR,
    summary:
      "PolyStrand cites the Recruited-Insider Rule as if a raid harvested its extrusion recipe — but that recipe has been public in an open standards database all along.",
    works: {
      original: { title: "Open Extrusion Recipe", kind: "form", caption: "Public data, freely available", year: 2237 },
      accused: { title: "Republic's extrusion", kind: "form", caption: "The same public recipe", year: 2242 },
    },
    ...clean,
    ...AS("trade-secret"),
    copyrightable: false,
    factorChips: publicInfo,
    registration: reg("PolyStrand", "NDA-2237-331", 2237),
    claim: {
      text: "PolyStrand cites the Recruited-Insider Rule to cry harvesting — but the recipe has sat in a public standards database all along. There is no secret to misappropriate.",
      citedPrecedentId: "dupont-kolon",
      citedCorrectly: false,
    },
    controllingPrecedentId: "TS-SECRECY",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L29-S46",
    caption: "CarbonWeave v. Crossraid Labs (II)",
    era: ERA,
    year: YEAR,
    summary:
      "Crossraid ran the same by-name raid on CarbonWeave's second weave team — five hires, week-one debriefs — but now cites Independent Development, as if it invented the tables itself.",
    works: {
      original: { title: "Weave-Tension Tables II", kind: "form", caption: "CarbonWeave's confidential weave data", year: 2240 },
      accused: { title: "Crossraid's second line", kind: "form", caption: "Tuned to the harvested tables", year: 2242 },
    },
    ...doctrine,
    claim: {
      text: "Crossraid cites the Independent-Development Rule to say it built the tables on its own — but the record shows a by-name raid and week-one debriefs, not independent work. A recruited harvest infringes.",
      citedPrecedentId: "TS-PRIORITY",
      citedCorrectly: false,
    },
  },
];

const boss: Case = {
  id: "L29-BOSS",
  caption: "DuPont v. Kolon Industries",
  era: ERA,
  year: YEAR,
  summary:
    "A foreign fiber maker set out to build a para-aramid line to rival Kevlar — and did it by systematically recruiting DuPont's former employees and a onetime consultant, each carrying the confidential manufacturing know-how the campaign was designed to harvest. The rival says it merely hired experienced people. DuPont says it hired them for the secrets in their heads and their files.",
  works: {
    original: { title: "Kevlar Manufacturing Secrets", kind: "form", caption: "DuPont's confidential para-aramid process", year: 2240 },
    accused: { title: "The rival's aramid line", kind: "form", caption: "Stood up on recruited insiders", year: 2242 },
  },
  ...AS("trade-secret"),
  ...clean,
  factorChips: recruited,
  decisiveFactorKeys: ["ts.campaign"],
  registration: reg("E.I. du Pont de Nemours", "NDA-2240-001", 2240),
  claim: {
    text: "DuPont lays out a deliberate campaign to recruit its former employees and consultant to obtain the Kevlar process; the rival insists it 'only competed for talent.' The targeting is the tell — the campaign harvested the secrets, not merely the people.",
  },
  controllingPrecedentId: "dupont-kolon",
  baselineRuling: "FAIR_USE",
  flips: [{ precedentId: "dupont-kolon", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "E.I. du Pont de Nemours v. Kolon Industries (4th Cir. 2011)",
    text: "A jury found that Kolon Industries had misappropriated DuPont's Kevlar para-aramid trade secrets by systematically recruiting former DuPont employees and consultants to obtain confidential manufacturing processes, and awarded DuPont $919.9 million. Kolon and several executives also faced criminal charges under the Economic Espionage Act. The verdict — one of the largest ever for trade-secret theft — put a price on the difference between hiring a rival's talent and harvesting a rival's secrets.",
  },
};

const master: MasterModule = {
  chronoIndex: 23,
  precedent: {
    id: "dupont-kolon",
    title: "The Recruited-Insider Rule",
    era: ERA,
    baseline: false,
    ...AS("trade-secret"),
    plainText:
      "Hiring a rival's talent is ordinarily lawful — an engineer's general skill goes with them. But a systematic campaign to recruit a competitor's ex-employees and consultants in order to harvest their documented process secrets is acquisition by improper means. INFRINGES.",
    authenticText:
      "A coordinated effort to obtain a competitor's trade secrets by recruiting its former employees and consultants — targeting the people who carry the confidential processes and extracting those processes from them — is misappropriation by improper means, independent of any single hire. General knowledge and skill remain the employee's; a campaign to harvest documented secrets does not.",
    realCase: "E.I. du Pont de Nemours v. Kolon Industries (2011)",
    year: 2011,
    realQuote: "Systematic recruitment of a competitor's employees to obtain trade secrets is misappropriation.",
    narrows: ["TS-SECRECY"],
  },
  level: {
    id: "L29",
    title: "The Recruited-Insider Rule",
    era: ERA,
    ...AS("trade-secret"),
    workingPrecedentId: "dupont-kolon",
    canonizes: "dupont-kolon",
    synopses,
    boss,
  },
};

export default master;
