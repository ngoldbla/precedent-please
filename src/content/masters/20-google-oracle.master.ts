/**
 * MASTER — The Reimplementation Rule (boss: Google LLC v. Oracle America, 2021).
 *
 * Doctrine taught: reimplementing only the *declaring code* an interface needs — the
 * method names and signatures developers already know — to build a NEW, transformative
 * platform (a phone OS for a different computing world) is FAIR USE. The interface may be
 * copyrightable, but copying exactly what interoperability requires and writing an
 * original engine underneath is permitted.
 *
 * Grading skeleton (docs/CASE_FACTORY.md §5). Everything the engine grades is the
 * `baselineRuling` + ordered `flips`; prose is inert. During this level the working rule
 * `google-oracle` is active, so:
 *   - on-doctrine drills baseline INFRINGES, flip to FAIR_USE on `google-oracle`;
 *   - counter-examples (verbatim *implementing* code / market substitute) stay INFRINGES;
 *   - mis-citation gotchas wave the rule but still INFRINGES;
 *   - threshold distractors rotate the six DISMISS gates.
 *
 * Only baseline grammar, the six built-in bosses, and this master's own `google-oracle`
 * are referenced — never another master's id, whose placement isn't guaranteed here.
 */

import type { Case, Level, MasterModule, Precedent } from "../authoring";
import { clean, F, reg } from "../authoring";
import type { Exhibit } from "../../engine/types";

const ERA = "2020s" as const;
const PID = "google-oracle";

/** A source-code exhibit (the dominant medium for API disputes). */
const code = (title: string, caption: string, year: number): Exhibit => ({
  title,
  kind: "code",
  caption,
  year,
});

/** Prose + exhibits for one drill; the skeleton is filled by the builders below. */
interface Prose {
  id: string;
  caption: string;
  summary: string;
  year: number;
  original: Exhibit;
  accused: Exhibit;
  claimText: string;
  registration?: Case["registration"];
  /** A precedent the party cites — set `ok:false` for a mis-citation gotcha. */
  cite?: { id: string; ok: boolean };
}

/** Shared prose → the common front half of a Case. */
function merits(p: Prose) {
  return {
    id: p.id,
    caption: p.caption,
    era: ERA,
    year: p.year,
    summary: p.summary,
    works: { original: p.original, accused: p.accused },
    registration: p.registration,
    claim: p.cite
      ? { text: p.claimText, citedPrecedentId: p.cite.id, citedCorrectly: p.cite.ok }
      : { text: p.claimText },
  };
}

/** On-doctrine: declaring code only, new transformative platform → INFRINGES → FAIR_USE. */
function fairUse(p: Prose): Case {
  return {
    ...merits(p),
    ...clean,
    factors: F.transformative,
    decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
    controllingPrecedentId: PID,
    baselineRuling: "INFRINGES",
    flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
    intendedRuling: "FAIR_USE",
  };
}

/** Counter-example / mis-citation: verbatim implementing code, market substitute → INFRINGES. */
function infringes(p: Prose): Case {
  return {
    ...merits(p),
    ...clean,
    factors: F.infringing,
    decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
  };
}

/** Threshold distractor: one of the six DISMISS gates trips before any merits. */
function dismiss(
  p: Prose,
  controlling: string,
  gate?: Partial<
    Pick<
      Case,
      "copyrightable" | "inPublicDomain" | "ownershipValid" | "accusedPredatesOriginal" | "wrongBodyOfLaw"
    >
  >,
): Case {
  return {
    ...merits(p),
    ...clean,
    ...(gate ?? {}),
    factors: F.infringing,
    controllingPrecedentId: controlling,
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  };
}

// ===========================================================================
// The drill pool — 50 fictional API disputes (~55% flips · 16% counters ·
// 8% mis-citations · 22% threshold distractors), then the boss.
// ===========================================================================

const synopses: Case[] = [
  // ---- On-doctrine: reimplement declaring code for a new platform → FAIR USE ----
  fairUse({
    id: "L20-S1",
    caption: "Javamorph Systems v. PhoneForge",
    summary:
      "PhoneForge rewrote only the method names and signatures of a desktop language's libraries so millions of coders could build for its brand-new phone OS. The engine underneath is entirely its own.",
    year: 2240,
    original: code("Javamorph SE Toolkit", "Desktop language class libraries", 2226),
    accused: code("PhoneForge Mobile OS", "New phone platform, original engine", 2239),
    claimText:
      "Javamorph calls any reuse of its API 'wholesale theft.' But PhoneForge copied only the declaring code needed for familiarity and built a transformative phone platform for a different world of computing.",
    registration: reg("Javamorph Systems", "TX-6-226-401", 2226),
    cite: { id: PID, ok: true },
  }),
  fairUse({
    id: "L20-S2",
    caption: "Windowsmith v. VaporVR",
    summary:
      "VaporVR reimplemented a desktop toolkit's window and widget signatures so desktop developers could carry their skills to headsets. The rendering code was written from scratch.",
    year: 2239,
    original: code("Windowsmith UI Toolkit", "Desktop windowing library", 2225),
    accused: code("VaporVR Headset OS", "A headset platform, new renderer", 2239),
    claimText:
      "Windowsmith insists a headset has 'no business' speaking its API. Yet VaporVR reused only the declarations, in a new environment, with an original implementation beneath.",
    registration: reg("Windowsmith", "TX-5-225-118", 2225),
  }),
  fairUse({
    id: "L20-S3",
    caption: "SheetCore v. ChillOS",
    summary:
      "ChillOS reused a spreadsheet library's function declarations so recipe apps would feel familiar on a smart fridge. None of the underlying math code was copied.",
    year: 2238,
    original: code("SheetCore Formula Library", "Spreadsheet function library", 2224),
    accused: code("ChillOS Fridge Platform", "Kitchen OS, all-new formula engine", 2238),
    claimText:
      "SheetCore says a fridge borrowing its function names is 'brand piracy.' But only the declaring code crossed over, to a wholly different appliance, with a fresh implementation.",
    registration: reg("SheetCore", "TX-4-224-770", 2224),
  }),
  fairUse({
    id: "L20-S4",
    caption: "HandiPlay v. NovaConsole",
    summary:
      "NovaConsole reimplemented a handheld SDK's API surface so studios could reuse years of skill on its living-room console. Every routine beneath was rewritten.",
    year: 2240,
    original: code("HandiPlay Handheld SDK", "Portable-console developer kit", 2227),
    accused: code("NovaConsole Platform", "Living-room console, original core", 2239),
    claimText:
      "HandiPlay demands a royalty on 'every call that looks like ours.' NovaConsole matched only the declarations developers already knew and shipped a new platform.",
    registration: reg("HandiPlay", "TX-5-227-330", 2227),
  }),
  fairUse({
    id: "L20-S5",
    caption: "GroundLink v. Skyward Firmware",
    summary:
      "Skyward reimplemented a ground-station API's declarations so mission engineers could program a new fleet of small satellites without relearning the calls.",
    year: 2239,
    original: code("GroundLink Control API", "Ground-station command library", 2226),
    accused: code("Skyward Orbital Firmware", "Satellite platform, new flight code", 2239),
    claimText:
      "GroundLink argues its command names 'belong in orbit only through us.' Skyward reused only what interoperability required and wrote its own flight logic.",
    registration: reg("GroundLink", "TX-6-226-905", 2226),
  }),
  fairUse({
    id: "L20-S6",
    caption: "AviateKit v. DroneWright",
    summary:
      "DroneWright reused an aviation library's method names so pilots-turned-programmers could steer autonomous drones with a familiar interface. The autopilot itself is original.",
    year: 2238,
    original: code("AviateKit Flight Library", "Manned-avionics developer library", 2225),
    accused: code("DroneWright Autopilot", "Drone platform, new control loop", 2238),
    claimText:
      "AviateKit calls the reuse 'stealing the cockpit.' But DroneWright copied only the declaring code and built a transformative autonomous platform.",
    registration: reg("AviateKit", "TX-5-225-644", 2225),
  }),
  fairUse({
    id: "L20-S7",
    caption: "PulseLib v. BandOS",
    summary:
      "BandOS reimplemented a fitness library's API declarations so health apps would port straight to its wristband. The sensor code beneath was written new.",
    year: 2240,
    original: code("PulseLib Fitness API", "Heart-rate and activity library", 2227),
    accused: code("BandOS Wearable Platform", "Wristband OS, original sensor stack", 2239),
    claimText:
      "PulseLib says its API 'was never licensed for the wrist.' Only the declarations moved, into a new device, atop a fresh implementation.",
    registration: reg("PulseLib", "TX-5-227-812", 2227),
  }),
  fairUse({
    id: "L20-S8",
    caption: "MediaMonk v. DashDrive",
    summary:
      "DashDrive reused a media library's declaring code so audio apps would run on a car dashboard. The playback engine was rebuilt for the vehicle.",
    year: 2239,
    original: code("MediaMonk Player Library", "Desktop media-player library", 2224),
    accused: code("DashDrive Auto Platform", "In-car OS, new playback engine", 2239),
    claimText:
      "MediaMonk brands the dashboard a 'chop shop for our code.' But DashDrive took only the interface and supplied its own automotive implementation.",
    registration: reg("MediaMonk", "TX-4-224-231", 2224),
  }),
  fairUse({
    id: "L20-S9",
    caption: "TypeWeave v. LumenReader",
    summary:
      "LumenReader reimplemented a typesetting library's API surface so publishing tools would target its e-reader. The layout code underneath is entirely new.",
    year: 2238,
    original: code("TypeWeave Layout API", "Print-typesetting library", 2225),
    accused: code("LumenReader Platform", "E-reader OS, original layout engine", 2238),
    claimText:
      "TypeWeave says an e-reader must 'license every bracket.' LumenReader reused only the declaring code and wrote a transformative reading platform.",
    registration: reg("TypeWeave", "TX-5-225-119", 2225),
  }),
  fairUse({
    id: "L20-S10",
    caption: "QueryForge v. Datanova",
    summary:
      "Datanova reimplemented a query language's standard function declarations so analysts could run familiar queries on its new database engine. The engine is original throughout.",
    year: 2240,
    original: code("QueryForge Standard API", "Query-language function set", 2226),
    accused: code("Datanova Engine", "New database, original internals", 2239),
    claimText:
      "QueryForge insists compatibility itself is infringement. Datanova matched only the declared functions users expect and built an entirely new engine.",
    registration: reg("QueryForge", "TX-6-226-550", 2226),
    cite: { id: PID, ok: true },
  }),
  fairUse({
    id: "L20-S11",
    caption: "SensorSmith v. RoboHand",
    summary:
      "RoboHand reused a sensor library's method signatures so integrators could program its warehouse robots with skills they already had. The driver code is new.",
    year: 2239,
    original: code("SensorSmith Device API", "Industrial sensor library", 2225),
    accused: code("RoboHand Controller", "Robot platform, new drivers", 2239),
    claimText:
      "SensorSmith calls the reuse 'lifting our whole toolkit.' Only the declarations carried over, to a new robotics platform, with original drivers beneath.",
    registration: reg("SensorSmith", "TX-5-225-903", 2225),
  }),
  fairUse({
    id: "L20-S12",
    caption: "FunctionFold v. NimbusRun",
    summary:
      "NimbusRun reimplemented a serverless invocation API's declarations so developers could migrate their functions without a rewrite. The runtime backend is wholly its own.",
    year: 2238,
    original: code("FunctionFold Invocation API", "Serverless function interface", 2226),
    accused: code("NimbusRun Cloud", "New runtime, original backend", 2238),
    claimText:
      "FunctionFold says letting customers 'walk out the door' is piracy. NimbusRun copied only what migration required and built an independent runtime.",
    registration: reg("FunctionFold", "TX-6-226-118", 2226),
  }),
  fairUse({
    id: "L20-S13",
    caption: "RetroChip v. EmuVault",
    summary:
      "EmuVault reimplemented a discontinued console's API calls so decades of classic games could run — preserved — on modern hardware. Not one line of the original firmware was copied.",
    year: 2240,
    original: code("RetroChip Console API", "Discontinued console interface", 2223),
    accused: code("EmuVault Emulator", "Preservation platform, clean-room core", 2239),
    claimText:
      "RetroChip's successor calls preservation 'theft of a dead machine.' EmuVault matched only the declaring calls and wrote a transformative preservation platform.",
    registration: reg("RetroChip", "TX-3-223-447", 2223),
    cite: { id: PID, ok: true },
  }),
  fairUse({
    id: "L20-S14",
    caption: "PayPoint v. TapTerminal",
    summary:
      "TapTerminal reused a point-of-sale library's declaring code so merchants' plugins would work on its new payment terminal. The transaction engine was built fresh.",
    year: 2239,
    original: code("PayPoint POS Library", "Register-plugin library", 2225),
    accused: code("TapTerminal OS", "Payment terminal, new engine", 2239),
    claimText:
      "PayPoint says its API 'may not be spoken by a rival's hardware.' TapTerminal reused only the interface and supplied an original transaction core.",
    registration: reg("PayPoint", "TX-5-225-260", 2225),
  }),
  fairUse({
    id: "L20-S15",
    caption: "AudioDSP Guild v. ClariAid",
    summary:
      "ClariAid reimplemented an audio-processing API's declarations so tuning apps could target its hearing aid. The signal-processing code is entirely new.",
    year: 2238,
    original: code("AudioDSP Signal API", "Audio-processing library", 2226),
    accused: code("ClariAid Firmware", "Hearing-aid platform, new DSP", 2238),
    claimText:
      "The Guild insists 'our filters, our rules.' ClariAid took only the declaring code and wrote its own signal chain for a new medical device.",
    registration: reg("AudioDSP Guild", "TX-6-226-771", 2226),
  }),
  fairUse({
    id: "L20-S16",
    caption: "HomeHive v. WarmWise",
    summary:
      "WarmWise reused a home-automation API's method names so existing smart-home routines would drive its thermostat. The control code beneath is original.",
    year: 2240,
    original: code("HomeHive Automation API", "Smart-home control library", 2227),
    accused: code("WarmWise Thermostat", "Thermostat OS, new control code", 2239),
    claimText:
      "HomeHive frames the reuse as 'hijacking our ecosystem.' Only the declarations carried across, to a new device, with a fresh implementation.",
    registration: reg("HomeHive", "TX-5-227-090", 2227),
  }),
  fairUse({
    id: "L20-S17",
    caption: "MicroVista v. CellScope",
    summary:
      "CellScope reimplemented an imaging library's API declarations so lab software could drive its portable microscope. The capture pipeline was written new.",
    year: 2239,
    original: code("MicroVista Imaging API", "Microscopy imaging library", 2224),
    accused: code("CellScope Instrument", "Portable scope, original pipeline", 2239),
    claimText:
      "MicroVista calls compatibility 'a copy by another name.' CellScope reused only the interface and built a transformative instrument.",
    registration: reg("MicroVista", "TX-4-224-556", 2224),
  }),
  fairUse({
    id: "L20-S18",
    caption: "StdLibCo v. AtlasChip",
    summary:
      "AtlasChip reimplemented a language's standard-library declarations so existing programs would compile for its new processor. Every routine was implemented afresh for the chip.",
    year: 2238,
    original: code("StdLibCo Standard Library", "Language standard-library headers", 2225),
    accused: code("AtlasChip Runtime", "New-chip runtime, original code", 2238),
    claimText:
      "StdLibCo says a new chip 'may not inherit our names.' AtlasChip copied only the declaring headers and wrote a fresh implementation for a new architecture.",
    registration: reg("StdLibCo", "TX-5-225-441", 2225),
  }),
  fairUse({
    id: "L20-S19",
    caption: "DeskFrame v. Tabula OS",
    summary:
      "Tabula OS reused a desktop UI framework's API surface so its developers could bring apps to a touch tablet. The touch implementation is entirely its own.",
    year: 2240,
    original: code("DeskFrame UI Framework", "Desktop application framework", 2226),
    accused: code("Tabula Tablet OS", "Touch platform, new UI engine", 2239),
    claimText:
      "DeskFrame insists 'a finger is not a mouse — and neither is licensed.' Tabula reused only the declarations, in a new environment, with an original engine.",
    registration: reg("DeskFrame", "TX-6-226-882", 2226),
  }),
  fairUse({
    id: "L20-S20",
    caption: "VoxKit v. EchoSphere",
    summary:
      "EchoSphere reimplemented a voice-assistant SDK's declarations so third-party skills would run on its smart speaker. The speech engine underneath was built from nothing.",
    year: 2239,
    original: code("VoxKit Assistant SDK", "Voice-assistant developer kit", 2225),
    accused: code("EchoSphere Speaker", "Smart speaker, original speech engine", 2239),
    claimText:
      "VoxKit calls the reuse 'stealing our voice.' EchoSphere matched only the declaring code developers rely on and wrote a new speech platform.",
    registration: reg("VoxKit", "TX-5-225-707", 2225),
  }),
  fairUse({
    id: "L20-S21",
    caption: "CadCraft v. Extruda",
    summary:
      "Extruda reused a CAD library's method signatures so designers' scripts would drive its 3D printer. The slicing and motion code is original.",
    year: 2238,
    original: code("CadCraft Modeling API", "Computer-aided-design library", 2224),
    accused: code("Extruda Printer OS", "3D-printer platform, new slicer", 2238),
    claimText:
      "CadCraft says a printer 'has no license to our geometry calls.' Extruda reused only the declarations and supplied its own slicing engine.",
    registration: reg("CadCraft", "TX-4-224-119", 2224),
  }),
  fairUse({
    id: "L20-S22",
    caption: "StarMap Labs v. ArrayScope",
    summary:
      "ArrayScope reimplemented an astronomy toolkit's API so observatory scripts would command a new telescope array. The pointing code beneath was written new.",
    year: 2240,
    original: code("StarMap Toolkit API", "Astronomy control toolkit", 2227),
    accused: code("ArrayScope Platform", "Telescope array, original pointing code", 2239),
    claimText:
      "StarMap insists its API 'may not aim another's mirror.' ArrayScope copied only what interoperability required and built a transformative platform.",
    registration: reg("StarMap Labs", "TX-5-227-663", 2227),
  }),
  fairUse({
    id: "L20-S23",
    caption: "RetailRoot v. KioskWorks",
    summary:
      "KioskWorks reimplemented a retail library's declaring code so store extensions would run on its self-service kiosk. The checkout logic is entirely new.",
    year: 2239,
    original: code("RetailRoot Store API", "Retail-extension library", 2226),
    accused: code("KioskWorks Platform", "Self-service kiosk, new checkout", 2239),
    claimText:
      "RetailRoot calls compatibility 'a raid on our shelf.' KioskWorks reused only the declarations and wrote its own checkout implementation.",
    registration: reg("RetailRoot", "TX-6-226-334", 2226),
  }),
  fairUse({
    id: "L20-S24",
    caption: "InfusaLib v. MediPump",
    summary:
      "MediPump reused an infusion-protocol API's declarations so hospital software would drive its new pump. The dosing engine was implemented from scratch under review.",
    year: 2238,
    original: code("InfusaLib Protocol API", "Infusion-protocol library", 2225),
    accused: code("MediPump Controller", "Infusion pump, new dosing engine", 2238),
    claimText:
      "InfusaLib says its protocol names 'are ours at the bedside.' MediPump reused only the declaring code and built an original, transformative device.",
    registration: reg("InfusaLib", "TX-5-225-880", 2225),
  }),
  fairUse({
    id: "L20-S25",
    caption: "RouteForge v. HaulGrid",
    summary:
      "HaulGrid reimplemented a routing library's function names so logistics scripts would run on its new fleet platform. The optimizer beneath is wholly original.",
    year: 2240,
    original: code("RouteForge Routing API", "Delivery-routing library", 2227),
    accused: code("HaulGrid Platform", "Fleet OS, new optimizer", 2239),
    claimText:
      "RouteForge insists 'our routes, our right of way.' HaulGrid reused only the declarations and wrote a fresh optimization engine.",
    registration: reg("RouteForge", "TX-5-227-221", 2227),
  }),
  fairUse({
    id: "L20-S26",
    caption: "PatternPress v. SmartLoom",
    summary:
      "SmartLoom reused a pattern library's API surface so weavers' designs would drive its automated loom. The motor and thread control code is new.",
    year: 2239,
    original: code("PatternPress Weave API", "Textile-pattern library", 2224),
    accused: code("SmartLoom Machine", "Automated loom, original controls", 2239),
    claimText:
      "PatternPress calls the reuse 'unraveling our work.' SmartLoom took only the declaring code and supplied its own control implementation.",
    registration: reg("PatternPress", "TX-4-224-909", 2224),
  }),
  fairUse({
    id: "L20-S27",
    caption: "AquaLogic v. GreenhouseOS",
    summary:
      "GreenhouseOS reimplemented an irrigation API's declarations so growers' automations would run its climate system. The valve and pump code was written new.",
    year: 2238,
    original: code("AquaLogic Irrigation API", "Irrigation-control library", 2226),
    accused: code("GreenhouseOS Platform", "Climate OS, new valve control", 2238),
    claimText:
      "AquaLogic says its calls 'may not water another's garden.' GreenhouseOS reused only the declarations and built a transformative platform.",
    registration: reg("AquaLogic", "TX-6-226-660", 2226),
  }),

  // ---- Counter-examples: verbatim IMPLEMENTING code, market substitute → INFRINGES ----
  infringes({
    id: "L20-S28",
    caption: "Enginuity v. CloneCore",
    summary:
      "CloneCore didn't stop at the signatures — it lifted the entire desktop runtime's source and shipped a drop-in replacement, sold to the very same customers.",
    year: 2239,
    original: code("Enginuity Runtime", "Full desktop runtime source", 2225),
    accused: code("CloneCore Runtime", "The engine copied whole, resold", 2239),
    claimText:
      "Enginuity shows the copied source runs line-for-line — not an interface reused, but the whole engine cloned as a market substitute.",
    registration: reg("Enginuity", "TX-5-225-401", 2225),
  }),
  infringes({
    id: "L20-S29",
    caption: "Datanova v. ForkLeech",
    summary:
      "ForkLeech copied Datanova's database engine implementation line-for-line and sold a competing server into the identical market — no new platform, no new code.",
    year: 2240,
    original: code("Datanova Engine", "Database engine implementation", 2238),
    accused: code("ForkLeech Server", "The implementation, resold verbatim", 2240),
    claimText:
      "Datanova proves ForkLeech shipped its internals unchanged — the engine itself, not just its declared functions, sold as a substitute.",
    registration: reg("Datanova", "TX-6-238-118", 2238),
  }),
  infringes({
    id: "L20-S30",
    caption: "RenderRealm v. PixelPilfer",
    summary:
      "PixelPilfer copied a rendering engine's full source and sold a clone renderer to the same studios — the actual pixels-to-screen code, not any interface.",
    year: 2239,
    original: code("RenderRealm Engine", "Rendering-engine source", 2226),
    accused: code("PixelPilfer Renderer", "The renderer copied whole", 2239),
    claimText:
      "RenderRealm shows the shading and raster code copied intact — a competing product built on stolen implementation, not reimplementation.",
    registration: reg("RenderRealm", "TX-6-226-770", 2226),
  }),
  infringes({
    id: "L20-S31",
    caption: "CryptoCore v. CipherSwipe",
    summary:
      "CipherSwipe lifted a cryptography library's implementation verbatim and sold it as a substitute — the working algorithms, not merely their declared names.",
    year: 2238,
    original: code("CryptoCore Library", "Cryptography implementation", 2224),
    accused: code("CipherSwipe Library", "The implementation resold as-is", 2238),
    claimText:
      "CryptoCore proves the actual routines were copied whole and marketed as a drop-in replacement — infringement, not interoperability.",
    registration: reg("CryptoCore", "TX-4-224-556", 2224),
  }),
  infringes({
    id: "L20-S32",
    caption: "KernelWorks v. OSnatch",
    summary:
      "OSnatch copied a whole OS kernel implementation and shipped a competing desktop OS — the scheduler, memory manager, drivers, all of it, into the same market.",
    year: 2240,
    original: code("KernelWorks Kernel", "Full kernel implementation", 2226),
    accused: code("OSnatch OS", "The kernel copied whole, resold", 2240),
    claimText:
      "KernelWorks shows its kernel source running unchanged in a rival OS — the engine cloned outright, not an interface reimplemented.",
    registration: reg("KernelWorks", "TX-6-226-882", 2226),
  }),
  infringes({
    id: "L20-S33",
    caption: "BrowseEngine v. TabThief",
    summary:
      "TabThief copied a browser engine's implementing code and released a substitute browser to the same users — the layout and script internals lifted whole.",
    year: 2239,
    original: code("BrowseEngine Core", "Browser-engine implementation", 2225),
    accused: code("TabThief Browser", "The engine copied verbatim", 2239),
    claimText:
      "BrowseEngine proves the internals were copied wholesale — a market substitute, far past the declaring code any interface needs.",
    registration: reg("BrowseEngine", "TX-5-225-119", 2225),
  }),
  infringes({
    id: "L20-S34",
    caption: "ZipStream v. PackRat",
    summary:
      "PackRat copied the actual compression algorithm implementation and shipped a rival library into the same market — the working code, not its declared entry points.",
    year: 2238,
    original: code("ZipStream Library", "Compression implementation", 2224),
    accused: code("PackRat Library", "The algorithm copied whole", 2238),
    claimText:
      "ZipStream shows the compression routines copied intact and resold — a substitute product built on lifted implementation.",
    registration: reg("ZipStream", "TX-4-224-330", 2224),
  }),
  infringes({
    id: "L20-S35",
    caption: "GameForge v. EngineEcho",
    summary:
      "EngineEcho copied a game engine's implementing code line-for-line and released a competing engine to the same developers — the physics and rendering internals lifted whole.",
    year: 2240,
    original: code("GameForge Engine", "Game-engine implementation", 2226),
    accused: code("EngineEcho Engine", "The engine copied verbatim", 2240),
    claimText:
      "GameForge proves its internals were cloned outright and sold as a substitute — not an interface reused, but the whole engine taken.",
    registration: reg("GameForge", "TX-6-226-441", 2226),
  }),

  // ---- Mis-citation gotchas: wave the Reimplementation Rule, still INFRINGES ----
  infringes({
    id: "L20-S36",
    caption: "Runtime Guild v. Interlooter",
    summary:
      "Interlooter copied the engine — not just the declarations — then waved the Reimplementation Rule and shouted 'interoperability!' It shipped a same-market substitute that took far more than any interface needs.",
    year: 2239,
    original: code("Runtime Guild Engine", "Runtime implementation", 2225),
    accused: code("Interlooter Runtime", "Engine + declarations copied whole", 2239),
    claimText:
      "Interlooter cites the Reimplementation Rule. But it copied the implementation, not merely the declaring code, and built no new platform — the rule does not reach it.",
    registration: reg("Runtime Guild", "TX-5-225-770", 2225),
    cite: { id: PID, ok: false },
  }),
  infringes({
    id: "L20-S37",
    caption: "PhoneForge v. Knockoffs Inc.",
    summary:
      "A knockoff copied PhoneForge's declarations AND its implementation into a competing phone OS, sold to the same buyers, then cited the Reimplementation Rule. There is no new platform and no transformation.",
    year: 2240,
    original: code("PhoneForge Mobile OS", "Declarations + engine", 2239),
    accused: code("Knockoff Phone OS", "Both copied, same market", 2240),
    claimText:
      "The knockoff cites the Reimplementation Rule. But it took the engine too and built nothing new — a straight substitute, not a reimplementation for a new environment.",
    registration: reg("PhoneForge", "TX-6-239-118", 2239),
    cite: { id: PID, ok: false },
  }),
  infringes({
    id: "L20-S38",
    caption: "SheetCore v. FormulaFilch",
    summary:
      "FormulaFilch reused whole libraries verbatim — far past what interoperability requires — and cited the Reimplementation Rule to excuse it. The extra code was never needed for compatibility.",
    year: 2238,
    original: code("SheetCore Formula Library", "Full formula library", 2224),
    accused: code("FormulaFilch Library", "Whole libraries copied, resold", 2238),
    claimText:
      "FormulaFilch cites the Reimplementation Rule. But it copied entire implementations, not the minimum declarations interoperability needs — the defense fails.",
    registration: reg("SheetCore", "TX-4-224-771", 2224),
    cite: { id: PID, ok: false },
  }),
  infringes({
    id: "L20-S39",
    caption: "QueryForge v. Substituda",
    summary:
      "Substituda copied QueryForge's declaring code to ship a same-environment substitute — same platform, same market, no new work added — then cited the Reimplementation Rule.",
    year: 2239,
    original: code("QueryForge Standard API", "Query-language declarations", 2226),
    accused: code("Substituda Engine", "A same-market clone", 2239),
    claimText:
      "Substituda cites the Reimplementation Rule. But it built no transformative platform for a new environment — just a substitute in the original's own market.",
    registration: reg("QueryForge", "TX-6-226-552", 2226),
    cite: { id: PID, ok: false },
  }),

  // ---- Threshold distractors: rotate the six DISMISS gates ----
  dismiss(
    {
      id: "L20-S40",
      caption: "AbstractAPI v. Everyone",
      summary:
        "AbstractAPI claims to own 'the very idea of a paginated endpoint' — the method of returning results a page at a time. It sues anyone whose code works that way.",
      year: 2240,
      original: code("AbstractAPI Concept", "A method of paging results", 2226),
      accused: code("PageWise Service", "Any API that paginates", 2240),
      claimText:
        "AbstractAPI sues over an idea and a method of operation — how to page through data — not any protected expression. There is nothing copyrightable to infringe.",
      registration: reg("AbstractAPI", "TX-6-226-001", 2226),
    },
    "baker-selden",
    { copyrightable: false },
  ),
  dismiss(
    {
      id: "L20-S41",
      caption: "FormFleet v. IntakeApp",
      summary:
        "FormFleet sues over a blank data-entry schema — empty fields waiting to be filled, with no expression of its own — because IntakeApp collects the same information.",
      year: 2239,
      original: { title: "FormFleet Intake Schema", kind: "form", caption: "A blank data-entry form", year: 2226 },
      accused: { title: "IntakeApp Fields", kind: "form", caption: "The same blank fields", year: 2239 },
      claimText:
        "FormFleet's schema is a blank form conveying no expression — a system for gathering data, not protected authorship. Not copyrightable.",
      registration: reg("FormFleet", "TX-6-226-118", 2226),
    },
    "baker-selden",
    { copyrightable: false },
  ),
  dismiss(
    {
      id: "L20-S42",
      caption: "Elder Codex v. FreshFork",
      summary:
        "Elder Codex sues over a library its own founders dedicated to the public domain years ago. The dedication was clear and never revoked.",
      year: 2240,
      original: code("Elder Codex Library", "Dedicated to the public domain", 2210),
      accused: code("FreshFork Build", "A fork of the freed library", 2240),
      claimText:
        "Elder Codex now wants royalties on code it released to the public domain long ago. Once freely dedicated, the work is anyone's to use.",
      registration: reg("Elder Codex", "TX-1-210-004", 2210),
    },
    "R-TERM",
    { inPublicDomain: true },
  ),
  dismiss(
    {
      id: "L20-S43",
      caption: "Contractor Vale v. NimbusRun",
      summary:
        "Vale sues NimbusRun over code he personally wrote — but he wrote it as a salaried engineer there, so under work-for-hire the company, not Vale, owns it.",
      year: 2239,
      original: code("The Disputed Module", "Written by Vale, on salary", 2236),
      accused: code("NimbusRun Runtime", "Ships the module it owns", 2239),
      claimText:
        "Vale wrote the module as an employee for hire, so his former employer holds the copyright. He has no standing — broken chain of title.",
      registration: reg("NimbusRun", "TX-6-236-990", 2236),
    },
    "R-OWNERSHIP",
    { ownershipValid: false },
  ),
  dismiss(
    {
      id: "L20-S44",
      caption: "Ghost Assign v. Datanova",
      summary:
        "Ghost Assign says it bought the rights to a library, but the assignment was never signed or recorded. The seller still holds title; Ghost never took it.",
      year: 2238,
      original: code("The Assigned Library", "Rights never actually transferred", 2233),
      accused: code("Datanova Module", "Built on the same library", 2238),
      claimText:
        "Ghost Assign's chain of title is broken — the assignment it relies on was never executed. Without ownership, there is no claim to bring.",
      registration: reg("Ghost Assign", "TX-5-233-556", 2233),
    },
    "R-OWNERSHIP",
    { ownershipValid: false },
  ),
  dismiss(
    {
      id: "L20-S45",
      caption: "LateClaim Labs v. NovaConsole",
      summary:
        "LateClaim insists NovaConsole copied its API — but NovaConsole's platform shipped years before LateClaim's library existed. There was nothing yet to copy.",
      year: 2239,
      original: code("LateClaim Library", "Published in 2238", 2238),
      accused: code("NovaConsole Platform", "Shipped back in 2235", 2235),
      claimText:
        "The accused platform predates LateClaim's library by years — copying is impossible as a matter of chronology. Independent creation.",
      registration: reg("LateClaim Labs", "TX-6-238-770", 2238),
    },
    "R-INDEPENDENT",
    { accusedPredatesOriginal: true },
  ),
  dismiss(
    {
      id: "L20-S46",
      caption: "BrandGuard v. LookAlike SDK",
      summary:
        "BrandGuard's real grievance is that a rival toolkit uses a confusingly similar name and logo — that developers might mistake one brand for the other. Not a word about copied code.",
      year: 2240,
      original: { title: "BrandGuard SDK", kind: "logo", caption: "A toolkit name and mark", year: 2226 },
      accused: { title: "LookAlike SDK", kind: "logo", caption: "A similar name and mark", year: 2240 },
      claimText:
        "BrandGuard complains of a confusingly similar name and logo — a trademark grievance about source confusion, not copyright. Wrong body of law.",
      registration: reg("BrandGuard", "—", 2226),
    },
    "R-VENUE",
    { wrongBodyOfLaw: true },
  ),
  dismiss(
    {
      id: "L20-S47",
      caption: "PatentPile v. FastSort",
      summary:
        "PatentPile says FastSort infringes its patented sorting invention — the underlying technique itself. It points to no copied expression, only a patented method.",
      year: 2239,
      original: code("PatentPile Method", "A patented sorting invention", 2224),
      accused: code("FastSort Routine", "Uses a similar technique", 2239),
      claimText:
        "PatentPile asserts rights in an invention — a patented algorithm — not in any copyrightable expression. That is a patent claim, in the wrong venue.",
      registration: reg("PatentPile", "—", 2224),
    },
    "R-VENUE",
    { wrongBodyOfLaw: true },
  ),
  dismiss(
    {
      id: "L20-S48",
      caption: "SealForge v. HonestFork",
      summary:
        "SealForge waves a registration certificate to prove its rights — but the seal is plainly forged and the number is in a format the Bureau has never issued.",
      year: 2240,
      original: code("SealForge Library", "Allegedly registered", 2231),
      accused: code("HonestFork Build", "A clean-room reimplementation", 2240),
      claimText:
        "SealForge's certificate is forged — the seal is wrong and the number's format is impossible. The claim rests on an invalid registration.",
      registration: reg("SealForge", "TX-9-XXX-XXX", 2231, false),
    },
    "R-REGISTRATION",
  ),
  dismiss(
    {
      id: "L20-S49",
      caption: "PhantomReg v. CleanRoom",
      summary:
        "PhantomReg's certificate is dated a year the Bureau was shuttered and bears a number no registry could produce. The document is invalid on its face.",
      year: 2239,
      original: code("PhantomReg Library", "Certificate dated a closed year", 2222),
      accused: code("CleanRoom Engine", "Independently rebuilt", 2239),
      claimText:
        "PhantomReg's registration is impossible on its face — a closed-year date and a malformed number. Without a valid certificate the claim collapses.",
      registration: reg("PhantomReg", "SR-0-00-000-000", 2222, false),
    },
    "R-REGISTRATION",
  ),
  dismiss(
    {
      id: "L20-S50",
      caption: "Antiqua Algos v. Modern Runtime",
      summary:
        "Antiqua sues over routines whose expression it lifted from a centuries-old mathematical treatise long in the public domain — then claims the freed material as its own.",
      year: 2240,
      original: code("Antiqua Algos", "Copied from a public-domain treatise", 2205),
      accused: code("Modern Runtime", "Uses the same freed material", 2240),
      claimText:
        "The material Antiqua sues over came from a public-domain treatise — free for anyone to use. It cannot re-fence what the term long ago released.",
      registration: reg("Antiqua Algos", "TX-1-205-118", 2205),
    },
    "R-TERM",
    { inPublicDomain: true },
  ),
];

// ===========================================================================
// The boss — the real landmark, decided with high-bench ceremony.
// ===========================================================================

const boss: Case = {
  id: "L20-BOSS",
  caption: "Google LLC v. Oracle America — Fair Use",
  era: ERA,
  year: 2240,
  summary:
    "A database giant that had bought the owner of a beloved programming language sues the maker of a new smartphone platform. To let millions of coders write for its phones, the platform reused ~11,500 lines of the language's declaring code — the names and signatures — and wrote an entirely new engine beneath them.",
  works: {
    original: code("Java SE API", "~11,500 lines of declaring code", 2226),
    accused: code("The Android Platform", "A new phone OS, original engine", 2238),
  },
  factors: F.transformative,
  ...clean,
  decisiveFactorKeys: ["purpose.transformative", "market.substitutes"],
  registration: reg("Oracle America", "TX-6-226-011", 2226),
  claim: {
    text:
      "Oracle insists any copying of its API is 'piracy on a massive scale.' But the platform took only the declarations developers needed to reuse their skills, and built a transformative phone system in a new computing world.",
  },
  controllingPrecedentId: PID,
  baselineRuling: "INFRINGES",
  flips: [{ precedentId: PID, ruling: "FAIR_USE" }],
  intendedRuling: "FAIR_USE",
  isBoss: true,
  epilogue: {
    realCase: "Google LLC v. Oracle America (2021)",
    text: "Oracle sued over roughly 11,500 lines of Java API declaring code that Google reused to build Android. After a decade of appeals, the Supreme Court held 6-2 that copying only the declarations developers needed to carry over their skills — while writing an all-new implementation for smartphones — was fair use. The ruling let the platform that runs most of the world's phones stand and settled that reimplementing an interface for a new, transformative platform is permitted.",
  },
};

// ===========================================================================
// Rulebook page + level, exported as one self-contained master module.
// ===========================================================================

const precedent: Precedent = {
  id: PID,
  title: "The Reimplementation Rule",
  era: ERA,
  baseline: false,
  plainText:
    "Copying only the declaring code an interface needs — the method names and signatures other programmers already know — to build a NEW, transformative platform is fair use. The interface may be copyrightable, but reusing exactly what interoperability requires, and supplying your own original engine underneath, is permitted. FAIR USE.",
  authenticText:
    "Where a programmer copies only the declaring code (an API's names, organization, and signatures) reasonably necessary for developers to carry over their skills, and reimplements the underlying methods to build a transformative platform for a new computing environment, the fair-use factors favor the copier: the use is transformative, the amount is limited to what interoperability requires, and it does not substitute for the original in its own market. 17 U.S.C. §107.",
  realCase: "Google LLC v. Oracle America (2021)",
  year: 2021,
  realQuote:
    "Google reimplemented a user interface, taking only what was needed to allow users to put their accrued talents to work in a new and transformative program. — Breyer, J.",
  narrows: ["oracle-google-api"],
};

const level: Level = {
  id: "L20",
  title: "The Reimplementation Rule",
  era: ERA,
  workingPrecedentId: PID,
  canonizes: PID,
  synopses,
  boss,
};

const master: MasterModule = {
  chronoIndex: 14,
  precedent,
  level,
};

export default master;
