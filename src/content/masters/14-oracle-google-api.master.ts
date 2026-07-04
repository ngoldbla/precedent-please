/**
 * Master — The Interface Rule (boss: Oracle America v. Google, API copyrightability).
 *
 * Doctrine taught: the structure, sequence, and organization of an API — the
 * *declaring code* — is copyrightable expression. Copying it verbatim is not
 * automatically free just because the thing copied is an "interface" or a
 * "method of operation." This is the copyrightability holding (Fed. Cir. 2014).
 * The fair-use question is a LATER level in the arc, not this one.
 *
 * Self-contained per docs/CASE_FACTORY.md §5: this file `default`-exports one
 * {@link MasterModule}; the glob registry appends it in `chronoIndex` order with
 * no edit to any shared file. It references existing rules by string id only
 * (baseline grammar + the six built-in bosses + its own `oracle-google-api`).
 *
 * Pool skeleton (machine-checked by evaluate.test.ts):
 *   - ON-DOCTRINE flips  → baselineRuling "DISMISS" (the naive "an API is a method →
 *     uncopyrightable" read), flip on `oracle-google-api` to INFRINGES.
 *   - COUNTER-EXAMPLES   → only the functional idea/behavior taken with independently
 *     written declarations: `copyrightable:false` → threshold DISMISS (baker-selden).
 *   - STRAIGHT INFRINGES → verbatim copying of plainly protected material (R-COPYING).
 *   - THRESHOLD gates    → public domain / forged seal / wrong venue / broken title /
 *     independent creation, each forcing DISMISS on its predicate alone.
 *
 * Contrast pair: CalcCore recurs in S1 (declaring code copied verbatim → INFRINGES)
 * and S34 (only the behavior reimplemented with fresh declarations → DISMISS) — same
 * original work, opposite stamp, so the copyrightability line is drawn on one canvas.
 */

import type { MasterModule } from "../authoring";
import { clean, F, reg, type Case } from "../authoring";

const ERA = "2010s" as const;
const YEAR = 2238;

/** The shared original for the CalcCore contrast pair (S1 vs. S34). */
const calcCoreOriginal: Case["works"]["original"] = {
  title: "CalcCore Math Lib",
  kind: "code",
  caption: "Declaring code + the behavior it exposes",
  year: 2232,
};

/**
 * An on-doctrine drill: declaring code / API structure copied verbatim while the
 * copier wrote its own implementation. Naive read DISMISSES it as an
 * uncopyrightable interface; The Interface Rule flips it to INFRINGES.
 */
const onDoctrine = (
  id: string,
  caption: string,
  summary: string,
  original: Case["works"]["original"],
  accused: Case["works"]["accused"],
  registration: Case["registration"],
  claim: Case["claim"],
): Case => ({
  id,
  caption,
  era: ERA,
  year: YEAR,
  summary,
  works: { original, accused },
  factors: F.infringing,
  ...clean,
  registration,
  claim,
  controllingPrecedentId: "oracle-google-api",
  baselineRuling: "DISMISS",
  flips: [{ precedentId: "oracle-google-api", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
});

const synopses: Case[] = [
  // ---------------------------------------------------------------------------
  // ON-DOCTRINE — declaring code / SSO copied verbatim, own implementation (28).
  // Naive DISMISS ("it's just an interface") → INFRINGES under The Interface Rule.
  // ---------------------------------------------------------------------------
  onDoctrine(
    "L14-S1",
    "CalcCore v. CloneCore",
    "CloneCore rebuilt CalcCore's math library from scratch — but lifted every package, class, and method signature exactly, so old programs compile against it unchanged.",
    calcCoreOriginal,
    { title: "CloneCore Runtime", kind: "code", caption: "Same API surface, new guts", year: 2237 },
    reg("CalcCore", "TX-8-232-401", 2232),
    {
      text: "CloneCore admits it copied the declarations verbatim but insists an API is a method of operation anyone may reuse. The structure, sequence, and organization of those declarations is CalcCore's own expression.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: false,
    },
  ),
  onDoctrine(
    "L14-S2",
    "LoomLang v. MimicStack",
    "MimicStack shipped a competing runtime for the LoomLang language, replicating its entire standard library's package tree, class names, and method declarations to be drop-in compatible.",
    { title: "LoomLang Std Library", kind: "code", caption: "Named packages, classes, methods", year: 2231 },
    { title: "MimicStack Core", kind: "code", caption: "Independent code, identical surface", year: 2237 },
    reg("LoomLang Foundation", "TX-8-231-118", 2231),
    { text: "MimicStack copied the whole library's naming taxonomy and call structure so programs 'just work.' It wrote fresh implementations, but the arrangement of the declarations is authored." },
  ),
  onDoctrine(
    "L14-S3",
    "GridSpire v. ForkRaider",
    "ForkRaider cloned GridSpire's database query language — its command set, keyword grammar, and the exact organization of its function catalog.",
    { title: "GridSpire QL", kind: "code", caption: "Query grammar + function catalog", year: 2232 },
    { title: "ForkRaider Engine", kind: "code", caption: "A rival engine, same language surface", year: 2238 },
    reg("GridSpire", "TX-8-232-770", 2232),
    { text: "ForkRaider says a query language is a system of operation, free to reimplement. But it reproduced the catalog's structure and naming wholesale, not just the underlying idea." },
  ),
  onDoctrine(
    "L14-S4",
    "NimbusKit v. ShimShady",
    "ShimShady copied the full endpoint schema and call signatures of NimbusKit's payments API so integrators could switch with a one-line change.",
    { title: "NimbusKit API", kind: "code", caption: "Endpoint tree + call signatures", year: 2234 },
    { title: "ShimShady Gateway", kind: "code", caption: "Byte-for-byte compatible surface", year: 2238 },
    reg("NimbusKit", "TX-8-234-559", 2234),
    { text: "ShimShady calls the API a functional connector nobody can own. The endpoint hierarchy and signature layout are NimbusKit's expressive choices, copied verbatim." },
  ),
  onDoctrine(
    "L14-S5",
    "ByteWright v. KnockoffKit",
    "KnockoffKit reproduced ByteWright's GUI toolkit class hierarchy and method names widget-for-widget, writing its own rendering code underneath.",
    { title: "ByteWright Toolkit", kind: "code", caption: "Widget class tree + methods", year: 2230 },
    { title: "KnockoffKit UI", kind: "code", caption: "New engine, cloned class tree", year: 2237 },
    reg("ByteWright", "TX-8-230-902", 2230),
    {
      text: "KnockoffKit pleads that class names are unprotectable facts. The taxonomy and inheritance layout of the toolkit are creative organization, not raw fact.",
      citedPrecedentId: "feist-rural",
      citedCorrectly: false,
    },
  ),
  onDoctrine(
    "L14-S6",
    "KernelKith v. WrapRaider",
    "WrapRaider copied KernelKith's device-driver header declarations — every function prototype and struct layout — to make its hardware speak the same interface.",
    { title: "KernelKith Headers", kind: "code", caption: "Driver prototypes + struct SSO", year: 2233 },
    { title: "WrapRaider Firmware", kind: "code", caption: "Own logic, copied declarations", year: 2238 },
    reg("KernelKith", "TX-8-233-644", 2233),
    { text: "WrapRaider argues headers are pure interface, exempt from copyright. The selection and arrangement of those prototypes is authored declaring code." },
  ),
  onDoctrine(
    "L14-S7",
    "PloomCloud v. EchoStack",
    "EchoStack lifted PloomCloud's messaging API — its namespace tree, class names, and every method declaration — for a competing broker.",
    { title: "PloomCloud API", kind: "code", caption: "Messaging namespace + methods", year: 2231 },
    { title: "EchoStack Broker", kind: "code", caption: "Fresh internals, cloned surface", year: 2237 },
    reg("PloomCloud", "TX-8-231-330", 2231),
    { text: "EchoStack insists it 'only reused the interface.' The interface here is thousands of lines of organized declarations PloomCloud wrote." },
  ),
  onDoctrine(
    "L14-S8",
    "FontFoundry v. GlyphGrab",
    "GlyphGrab reproduced FontFoundry's rendering-library API surface — the class layout and method signatures — while writing its own rasterizer.",
    { title: "FontFoundry API", kind: "code", caption: "Rasterizer class + method SSO", year: 2232 },
    { title: "GlyphGrab Renderer", kind: "code", caption: "Own rasterizer, copied API", year: 2238 },
    reg("FontFoundry", "TX-8-232-215", 2232),
    { text: "GlyphGrab says a rendering interface is a method anyone may adopt. The organization of its declarations is protected expression under The Interface Rule." },
  ),
  onDoctrine(
    "L14-S9",
    "CipherCore v. HashHollow",
    "HashHollow copied CipherCore's cryptography library interface — its class names, method signatures, and package structure — for a rival implementation.",
    { title: "CipherCore Lib", kind: "code", caption: "Crypto class + method declarations", year: 2233 },
    { title: "HashHollow Suite", kind: "code", caption: "Independent math, cloned surface", year: 2238 },
    reg("CipherCore", "TX-8-233-808", 2233),
    { text: "HashHollow argues security primitives must be freely interoperable. It still copied the expressive arrangement of the declarations, not merely the algorithms." },
  ),
  onDoctrine(
    "L14-S10",
    "MeshMint v. LatchLift",
    "LatchLift replicated the full namespace tree and method declarations of MeshMint's networking library to ship a compatible stack.",
    { title: "MeshMint Net", kind: "code", caption: "Networking namespace tree", year: 2230 },
    { title: "LatchLift Stack", kind: "code", caption: "New transport, copied API", year: 2237 },
    reg("MeshMint", "TX-8-230-471", 2230),
    { text: "LatchLift says protocols are functional and free. It copied the library's declaring code — the organized class and method structure — verbatim." },
  ),
  onDoctrine(
    "L14-S11",
    "QueryQuill v. SelectSwipe",
    "SelectSwipe cloned QueryQuill's ORM — its fluent method-chain API, class names, and the exact organization of its query builders.",
    { title: "QueryQuill ORM", kind: "code", caption: "Method-chain builder API", year: 2231 },
    { title: "SelectSwipe ORM", kind: "code", caption: "Own SQL, identical chain API", year: 2238 },
    reg("QueryQuill", "TX-8-231-905", 2231),
    { text: "SelectSwipe pleads that a fluent interface is just a way of doing things. The naming and sequencing of the chain is QueryQuill's expression." },
  ),
  onDoctrine(
    "L14-S12",
    "PixelPlume v. RenderRogue",
    "RenderRogue copied PixelPlume's graphics-engine API — its scene-graph classes and method signatures — for a competing engine with its own renderer.",
    { title: "PixelPlume Engine", kind: "code", caption: "Scene-graph API classes", year: 2232 },
    { title: "RenderRogue Engine", kind: "code", caption: "New pipeline, cloned API", year: 2238 },
    reg("PixelPlume", "TX-8-232-660", 2232),
    { text: "RenderRogue says an engine API is a functional toolkit. It reproduced PixelPlume's expressive class and method organization line for line." },
  ),
  onDoctrine(
    "L14-S13",
    "SpreadSpring v. CellSnatch",
    "CellSnatch reproduced SpreadSpring's formula-function library — the names, argument order, and the way hundreds of functions are grouped — while coding its own math.",
    { title: "SpreadSpring Functions", kind: "code", caption: "Formula catalog + grouping", year: 2233 },
    { title: "CellSnatch Sheet", kind: "code", caption: "Own math, copied catalog", year: 2238 },
    reg("SpreadSpring", "TX-8-233-119", 2233),
    { text: "CellSnatch argues formula names are functional labels. The selection and grouping of the whole catalog is a creative arrangement, copied wholesale." },
  ),
  onDoctrine(
    "L14-S14",
    "AudioAtlas v. WaveWrangler",
    "WaveWrangler copied AudioAtlas's audio-processing API — its module classes and method declarations — for a rival plugin host.",
    { title: "AudioAtlas API", kind: "code", caption: "DSP module class + methods", year: 2231 },
    { title: "WaveWrangler Host", kind: "code", caption: "Own DSP, cloned surface", year: 2237 },
    reg("AudioAtlas", "PA-8-231-540", 2231),
    { text: "WaveWrangler says signal processing is functional and shareable. It copied the declaring code's structure, not merely the processing idea." },
  ),
  onDoctrine(
    "L14-S15",
    "BotBridge v. ProxyPilfer",
    "ProxyPilfer replicated BotBridge's chatbot-framework API surface — handler classes, method names, and the organization of its intent modules.",
    { title: "BotBridge Framework", kind: "code", caption: "Handler classes + intent SSO", year: 2234 },
    { title: "ProxyPilfer Framework", kind: "code", caption: "New engine, copied API", year: 2238 },
    reg("BotBridge", "TX-8-234-208", 2234),
    { text: "ProxyPilfer calls the framework's API an obvious pattern. The framework's specific class and module arrangement is authored expression." },
  ),
  onDoctrine(
    "L14-S16",
    "VaultVerse v. TokenThief",
    "TokenThief copied VaultVerse's authentication SDK method signatures and package structure so existing apps would authenticate against it unchanged.",
    { title: "VaultVerse Auth", kind: "code", caption: "Auth method signatures + packages", year: 2232 },
    { title: "TokenThief Auth", kind: "code", caption: "Own crypto, cloned signatures", year: 2238 },
    reg("VaultVerse", "TX-8-232-337", 2232),
    { text: "TokenThief says auth flows must be interoperable to be useful. Interoperability is a fair-use argument for later — the declaring code is copyrightable now." },
  ),
  onDoctrine(
    "L14-S17",
    "StreamStitch v. PipePilfer",
    "PipePilfer reproduced StreamStitch's streaming-data API — its operator classes and method declarations — for a competing pipeline library.",
    { title: "StreamStitch API", kind: "code", caption: "Stream operator class tree", year: 2231 },
    { title: "PipePilfer Lib", kind: "code", caption: "Own scheduler, copied API", year: 2237 },
    reg("StreamStitch", "TX-8-231-712", 2231),
    { text: "PipePilfer argues operators are mathematical and free. It copied the organized declaring code, which the operators' names and layout constitute." },
  ),
  onDoctrine(
    "L14-S18",
    "GeoGrid v. MapMimic",
    "MapMimic cloned GeoGrid's mapping SDK — its class hierarchy and method signatures for tiles, layers, and overlays — with its own rendering underneath.",
    { title: "GeoGrid SDK", kind: "code", caption: "Tile/layer class + method SSO", year: 2233 },
    { title: "MapMimic SDK", kind: "code", caption: "Own renderer, cloned surface", year: 2238 },
    reg("GeoGrid", "TX-8-233-461", 2233),
    { text: "MapMimic says maps are facts of geography. Geography is fact; GeoGrid's SDK organization is not, and MapMimic copied that." },
  ),
  onDoctrine(
    "L14-S19",
    "LedgerLoom v. ChainChisel",
    "ChainChisel copied LedgerLoom's blockchain SDK — its transaction classes, method declarations, and package structure — for a rival node.",
    { title: "LedgerLoom SDK", kind: "code", caption: "Transaction class + method tree", year: 2234 },
    { title: "ChainChisel Node", kind: "code", caption: "Own consensus, copied API", year: 2238 },
    reg("LedgerLoom", "TX-8-234-903", 2234),
    { text: "ChainChisel says a ledger protocol is a system anyone may build on. The SDK's declaring code is expression, distinct from the protocol idea." },
  ),
  onDoctrine(
    "L14-S20",
    "TypeTiller v. ParseParrot",
    "ParseParrot reproduced TypeTiller's parser-combinator library API — its combinator names and the sequence in which they compose — while writing its own engine.",
    { title: "TypeTiller Parsers", kind: "code", caption: "Combinator API + composition SSO", year: 2232 },
    { title: "ParseParrot Lib", kind: "code", caption: "Own engine, cloned combinators", year: 2238 },
    reg("TypeTiller", "TX-8-232-088", 2232),
    { text: "ParseParrot says combinators are just functions. Their naming and the organization of how they combine is TypeTiller's authored surface." },
  ),
  onDoctrine(
    "L14-S21",
    "CacheCrest v. StoreStalker",
    "StoreStalker copied CacheCrest's caching-library interface — its store classes, eviction-policy method names, and package layout — for a drop-in replacement.",
    { title: "CacheCrest Lib", kind: "code", caption: "Store class + policy method SSO", year: 2231 },
    { title: "StoreStalker Lib", kind: "code", caption: "Own store, cloned interface", year: 2237 },
    reg("CacheCrest", "TX-8-231-274", 2231),
    { text: "StoreStalker pleads that caching is a well-known technique. The technique is free; the arrangement of the declaring code is not." },
  ),
  onDoctrine(
    "L14-S22",
    "FormFlux v. FieldFilch",
    "FieldFilch reproduced FormFlux's form-validation library API — its validator classes and method chain — writing its own checks underneath.",
    { title: "FormFlux Validate", kind: "code", caption: "Validator class + chain API", year: 2233 },
    { title: "FieldFilch Validate", kind: "code", caption: "Own checks, copied API", year: 2238 },
    reg("FormFlux", "TX-8-233-556", 2233),
    {
      text: "FieldFilch cites the idea/method rule, calling validation a pure procedure. That rule spares the procedure — not the organized declarations FormFlux wrote to express it.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: false,
    },
  ),
  onDoctrine(
    "L14-S23",
    "RoboRig v. ArmApe",
    "ArmApe copied RoboRig's robotics-control API — its motion-command classes and method signatures — for a competing controller.",
    { title: "RoboRig Control", kind: "code", caption: "Motion command class + methods", year: 2232 },
    { title: "ArmApe Control", kind: "code", caption: "Own kinematics, cloned API", year: 2238 },
    reg("RoboRig", "TX-8-232-741", 2232),
    { text: "ArmApe says motion commands describe physical operations no one can own. The physics is free; RoboRig's declaring-code arrangement is protected." },
  ),
  onDoctrine(
    "L14-S24",
    "SenseSpindle v. ProbePilfer",
    "ProbePilfer cloned SenseSpindle's IoT sensor SDK — its device classes, method declarations, and namespace tree — with its own firmware.",
    { title: "SenseSpindle SDK", kind: "code", caption: "Sensor device class tree", year: 2234 },
    { title: "ProbePilfer SDK", kind: "code", caption: "Own firmware, copied surface", year: 2238 },
    reg("SenseSpindle", "TX-8-234-160", 2234),
    { text: "ProbePilfer argues sensor readings are facts of the world. The readings are; the SDK's class-and-method organization is expression it copied." },
  ),
  onDoctrine(
    "L14-S25",
    "ThreadThicket v. ForkFilch",
    "ForkFilch reproduced ThreadThicket's concurrency library API — its executor classes and method signatures — while writing its own scheduler.",
    { title: "ThreadThicket Lib", kind: "code", caption: "Executor class + method SSO", year: 2231 },
    { title: "ForkFilch Lib", kind: "code", caption: "Own scheduler, cloned API", year: 2237 },
    reg("ThreadThicket", "TX-8-231-693", 2231),
    { text: "ForkFilch says concurrency primitives are textbook and free. The library's specific declaring-code organization is authored, and it was copied whole." },
  ),
  onDoctrine(
    "L14-S26",
    "ColorCanto v. HueHustle",
    "HueHustle copied ColorCanto's color-management API — its profile classes, conversion-method names, and package structure — for a rival library.",
    { title: "ColorCanto API", kind: "code", caption: "Color profile class + methods", year: 2233 },
    { title: "HueHustle API", kind: "code", caption: "Own math, cloned surface", year: 2238 },
    reg("ColorCanto", "TX-8-233-224", 2233),
    { text: "HueHustle says color science is universal. The science is free; ColorCanto's arrangement of the declaring code is not, and HueHustle took it." },
  ),
  onDoctrine(
    "L14-S27",
    "DocForge v. SpecSwipe",
    "SpecSwipe reproduced DocForge's documentation-generator API — its parser and emitter class hierarchy plus method declarations — with its own internals.",
    { title: "DocForge API", kind: "code", caption: "Generator class hierarchy", year: 2232 },
    { title: "SpecSwipe API", kind: "code", caption: "Own internals, copied API", year: 2238 },
    reg("DocForge", "TX-8-232-847", 2232),
    { text: "SpecSwipe says a doc pipeline is a workflow, free to copy. The workflow idea is free; the organized declarations expressing it are protected." },
  ),
  onDoctrine(
    "L14-S28",
    "TimeTrellis v. ClockClone",
    "ClockClone cloned TimeTrellis's datetime library API — its calendar classes, method signatures, and the organization of its zone catalog.",
    { title: "TimeTrellis Lib", kind: "code", caption: "Calendar class + zone catalog SSO", year: 2231 },
    { title: "ClockClone Lib", kind: "code", caption: "Own calendar math, copied API", year: 2237 },
    reg("TimeTrellis", "TX-8-231-508", 2231),
    { text: "ClockClone says dates are facts and time is universal. Time is; the library's declaring-code structure is TimeTrellis's expression, copied verbatim." },
  ),

  // ---------------------------------------------------------------------------
  // STRAIGHT INFRINGES — verbatim copying of plainly protected material (5).
  // No working rule needed: R-COPYING controls, baseline INFRINGES.
  // ---------------------------------------------------------------------------
  {
    id: "L14-S29",
    decisiveFactorKeys: ["amount.substantial", "amount.heart", "market.substitutes"],
    caption: "CodexPress v. PastePirate",
    era: ERA,
    year: YEAR,
    summary: "PastePirate reprinted CodexPress's programming manual — the whole prose, chapter for chapter — and sold it under a new cover.",
    works: {
      original: { title: "The CodexPress Manual", kind: "book", caption: "An original programming manual", year: 2230 },
      accused: { title: "PastePirate Handbook", kind: "book", caption: "The same prose, new cover", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("CodexPress", "TX-8-230-311", 2230),
    claim: { text: "PastePirate copied the manual's text verbatim and sold it. This is ordinary copying of protected prose, no interface question at all." },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
  },
  {
    id: "L14-S30",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "EngineForge v. SourceSiphon",
    era: ERA,
    year: YEAR,
    summary: "SourceSiphon did not just copy declarations — it lifted EngineForge's entire implementing source code, comments and all, into its own product.",
    works: {
      original: { title: "EngineForge Source", kind: "code", caption: "Full implementing source code", year: 2233 },
      accused: { title: "SourceSiphon Build", kind: "code", caption: "The same source, rebadged", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("EngineForge", "TX-8-233-902", 2233),
    claim: { text: "SourceSiphon copied the whole implementation line for line, not merely the interface. This is verbatim copying of expressive code." },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
  },
  {
    id: "L14-S31",
    caption: "SampleSmith v. LoopLooter",
    era: ERA,
    year: YEAR,
    summary: "LoopLooter bundled SampleSmith's copyrighted sample library — the actual recorded audio — into its own app.",
    works: {
      original: { title: "SampleSmith Packs", kind: "album", caption: "Registered audio sample library", year: 2231 },
      accused: { title: "LoopLooter Kit", kind: "album", caption: "The same recordings, bundled", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("SampleSmith", "SR-8-231-440", 2231),
    claim: { text: "LoopLooter shipped SampleSmith's recorded samples wholesale. This is copying of protected sound recordings, not an API dispute." },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
  },
  {
    id: "L14-S32",
    caption: "ArtAxis v. SpriteSwipe",
    era: ERA,
    year: YEAR,
    summary: "SpriteSwipe extracted ArtAxis's game sprite sheets and dropped the artwork into its own title unchanged.",
    works: {
      original: { title: "ArtAxis Sprites", kind: "photo", caption: "Hand-drawn game art", year: 2232 },
      accused: { title: "SpriteSwipe Assets", kind: "photo", caption: "The same art, reused", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("ArtAxis", "VA-8-232-707", 2232),
    claim: { text: "SpriteSwipe copied the sprite artwork itself. That is protected pictorial expression, copied verbatim." },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
  },
  {
    id: "L14-S33",
    caption: "TutorText v. RipRewrite",
    era: ERA,
    year: YEAR,
    summary: "RipRewrite republished TutorText's coding tutorial word for word, keeping every example and explanation, only swapping the title page.",
    works: {
      original: { title: "TutorText Course", kind: "book", caption: "An original written tutorial", year: 2231 },
      accused: { title: "RipRewrite Course", kind: "book", caption: "The same tutorial, retitled", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("TutorText", "TX-8-231-618", 2231),
    claim: { text: "RipRewrite copied the tutorial's prose and worked examples verbatim. Ordinary infringement of a written work." },
    controllingPrecedentId: "R-COPYING",
    baselineRuling: "INFRINGES",
    intendedRuling: "INFRINGES",
  },

  // ---------------------------------------------------------------------------
  // COUNTER-EXAMPLES — only the functional idea/behavior taken, with independently
  // written declarations (8). `copyrightable:false` → threshold DISMISS (baker-selden).
  // The mirror image of the on-doctrine cases: teaches WHERE the line falls.
  // ---------------------------------------------------------------------------
  {
    id: "L14-S34",
    caption: "CalcCore v. FreshDecl",
    era: ERA,
    year: YEAR,
    summary: "FreshDecl studied what CalcCore's math library does, then wrote its own declarations — different names, different structure — to reproduce only the behavior.",
    works: {
      original: calcCoreOriginal,
      accused: { title: "FreshDecl Lib", kind: "code", caption: "Same results, its own declarations", year: 2238 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("CalcCore", "TX-8-232-401", 2232),
    claim: {
      text: "CalcCore claims the very behavior of its functions. But FreshDecl copied no declaring code — it took only the uncopyrightable idea of what the math does.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: true,
    },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S35",
    caption: "ProtoPlex v. InteropIndie",
    era: ERA,
    year: YEAR,
    summary: "InteropIndie matched the exact byte layout a wire protocol requires to interoperate — a layout dictated entirely by the function, with no room for expressive choice.",
    works: {
      original: { title: "ProtoPlex Wire Spec", kind: "code", caption: "Function-dictated byte layout", year: 2231 },
      accused: { title: "InteropIndie Client", kind: "code", caption: "The only layout that works", year: 2238 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("ProtoPlex", "TX-8-231-559", 2231),
    claim: {
      text: "ProtoPlex insists its packet format is protected. But the format is the only way to interoperate — idea and expression have merged, so it is not copyrightable.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: true,
    },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S36",
    caption: "NameNook v. TermTaker",
    era: ERA,
    year: YEAR,
    summary: "TermTaker reused a handful of short, obvious function names — open, close, read, write — and nothing else. No structure, no organization, just single words.",
    works: {
      original: { title: "NameNook API", kind: "code", caption: "Common single-word method names", year: 2233 },
      accused: { title: "TermTaker Lib", kind: "code", caption: "The same short verbs", year: 2238 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("NameNook", "TX-8-233-118", 2233),
    claim: { text: "NameNook says it owns those verbs. Short common words carry no protectable expression — there is no structure or arrangement here to copy." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S37",
    caption: "SortSage v. AlgoEcho",
    era: ERA,
    year: YEAR,
    summary: "AlgoEcho adopted SortSage's sorting algorithm — the method itself — but wrote entirely its own code and its own interface around it.",
    works: {
      original: { title: "SortSage Method", kind: "code", caption: "A sorting algorithm (the idea)", year: 2230 },
      accused: { title: "AlgoEcho Sorter", kind: "code", caption: "Own code, own declarations", year: 2238 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("SortSage", "TX-8-230-770", 2230),
    claim: {
      text: "SortSage claims its algorithm is copyrighted. An algorithm is a process — a method of operation — and copyright never reaches the method itself.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: true,
    },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S38",
    caption: "GridGlyph v. LayoutLift",
    era: ERA,
    year: YEAR,
    summary: "LayoutLift copied only the functional method of arranging a command menu — the operational sequence a user follows — not any of GridGlyph's written code.",
    works: {
      original: { title: "GridGlyph Menu", kind: "form", caption: "A command menu's method of use", year: 2232 },
      accused: { title: "LayoutLift Menu", kind: "form", caption: "The same operating method", year: 2238 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("GridGlyph", "TX-8-232-905", 2232),
    claim: { text: "GridGlyph claims the way its menu operates. A method of operation — how a user works the tool — is unprotectable, whatever labor it took." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S39",
    caption: "StdShape v. MergeMaker",
    era: ERA,
    year: YEAR,
    summary: "MergeMaker reproduced a single obvious function signature that the task allows to be written only one sensible way — expression and idea merged.",
    works: {
      original: { title: "StdShape Signature", kind: "code", caption: "One task-dictated signature", year: 2231 },
      accused: { title: "MergeMaker Call", kind: "code", caption: "The only sensible form", year: 2238 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("StdShape", "TX-8-231-224", 2231),
    claim: {
      text: "StdShape sues over one function's signature. Where the function can be expressed only one way, the merger doctrine leaves it unprotectable.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: true,
    },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S40",
    caption: "FreeForm v. BlankBoard",
    era: ERA,
    year: YEAR,
    summary: "BlankBoard reused the structure of FreeForm's blank configuration template — empty fields meant to record data, with no expressive content of their own.",
    works: {
      original: { title: "FreeForm Template", kind: "form", caption: "A blank config template", year: 2233 },
      accused: { title: "BlankBoard Template", kind: "form", caption: "The same empty fields", year: 2238 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("FreeForm", "TX-8-233-660", 2233),
    claim: { text: "FreeForm claims its blank template. A blank form designed only to be filled in conveys no protectable expression — it is not copyrightable." },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S41",
    caption: "RuleRoot v. SystemSwipe",
    era: ERA,
    year: YEAR,
    summary: "SystemSwipe adopted the business system RuleRoot's spec describes — the process for routing approvals — while writing its own prose and its own code.",
    works: {
      original: { title: "RuleRoot Spec", kind: "book", caption: "A described business system", year: 2230 },
      accused: { title: "SystemSwipe App", kind: "code", caption: "Same system, own expression", year: 2238 },
    },
    factors: F.facts,
    ...clean,
    copyrightable: false,
    registration: reg("RuleRoot", "TX-8-230-471", 2230),
    claim: {
      text: "RuleRoot claims the approval system its document explains. Copyright covers the explanation, never the system it lays out — that is the idea.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: true,
    },
    controllingPrecedentId: "baker-selden",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },

  // ---------------------------------------------------------------------------
  // THRESHOLD DISTRACTORS — a DISMISS gate trips before any merits question (9).
  // Force the player to read the desk, not pattern-match "software → INFRINGES."
  // ---------------------------------------------------------------------------
  // Public domain (R-TERM)
  {
    id: "L14-S42",
    caption: "AntiquaCode v. RetroRun",
    era: ERA,
    year: YEAR,
    summary: "AntiquaCode sues over a published routine so old its copyright lapsed generations ago. RetroRun reprinted the long-expired listing.",
    works: {
      original: { title: "The Antiqua Listing", kind: "code", caption: "Published routine, term long expired", year: 1690 },
      accused: { title: "RetroRun Reprint", kind: "code", caption: "A reprint of expired code", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    registration: reg("AntiquaCode", "TX-1-690-004", 1690),
    claim: { text: "AntiquaCode demands royalties on a routine first published centuries ago. Under Life + 500 years the term has run — the work is in the public domain." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S43",
    caption: "ElderLib v. ArchiveApe",
    era: ERA,
    year: YEAR,
    summary: "ElderLib asserts rights in an ancient reference library whose copyright expired ages ago. ArchiveApe simply mirrored the public-domain text.",
    works: {
      original: { title: "The Elder Compendium", kind: "book", caption: "Reference work, term expired", year: 1705 },
      accused: { title: "ArchiveApe Mirror", kind: "book", caption: "A mirror of expired text", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    registration: reg("ElderLib", "TX-1-705-118", 1705),
    claim: { text: "ElderLib insists its old compendium is still protected. The term expired long ago — it belongs to the public now." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Forged / invalid registration (R-REGISTRATION)
  {
    id: "L14-S44",
    caption: "ForgeFile v. RealRuntime",
    era: ERA,
    year: YEAR,
    summary: "ForgeFile waves a registration certificate for its SDK — but the seal is wrong and the number's format has never existed.",
    works: {
      original: { title: "ForgeFile SDK", kind: "code", caption: "SDK, 'registered' 2234", year: 2234 },
      accused: { title: "RealRuntime SDK", kind: "code", caption: "A competing SDK", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("ForgeFile", "TX-00-000-000", 2234, false),
    claim: { text: "ForgeFile produces a certificate to prove its rights — but the seal is forged and the number is a facially impossible format." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S45",
    caption: "StampSham v. TrueStack",
    era: ERA,
    year: YEAR,
    summary: "StampSham's registration is dated to a year the Bureau was shuttered and carries a prefix no registry ever issued.",
    works: {
      original: { title: "StampSham Lib", kind: "code", caption: "Library, 'registered' impossibly", year: 2235 },
      accused: { title: "TrueStack Lib", kind: "code", caption: "A rival library", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("StampSham", "ZZ-9-XX-000", 2235, false),
    claim: { text: "StampSham leans entirely on its certificate — but the prefix is nonsense and the date falls in a Bureau closure. The seal is invalid on its face." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Wrong body of law (R-VENUE)
  {
    id: "L14-S46",
    caption: "BrandBadge v. LogoLift",
    era: ERA,
    year: YEAR,
    summary: "BrandBadge is furious a rival SDK uses a confusingly similar product name and badge 'stealing our developers.' The grievance is about brand confusion, not copied code.",
    works: {
      original: { title: "BrandBadge Mark", kind: "logo", caption: "Product name + badge", year: 2233 },
      accused: { title: "LogoLift Mark", kind: "logo", caption: "A similar rival name + badge", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("BrandBadge", "—", 2233),
    claim: { text: "BrandBadge says the rival's name and badge 'confuse developers and steal our brand.' That is a trademark grievance — the wrong body of law here." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S47",
    caption: "PatentPine v. MethodMint",
    era: ERA,
    year: YEAR,
    summary: "PatentPine claims a rival infringes its patented data-compression technique — an invention, not any expressive code.",
    works: {
      original: { title: "PatentPine Method", kind: "code", caption: "A patented compression invention", year: 2232 },
      accused: { title: "MethodMint Codec", kind: "code", caption: "The same functional technique", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("PatentPine", "—", 2232),
    claim: { text: "PatentPine complains the rival uses its patented invention. A functional invention is a matter for patent law, not this copyright Bureau." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Broken chain of title (R-OWNERSHIP)
  {
    id: "L14-S48",
    caption: "ContractCloud v. DevDrift",
    era: ERA,
    year: YEAR,
    summary: "A former contractor sues over an API he wrote — but the contract made it a work for hire owned by the studio, not him. He never held title.",
    works: {
      original: { title: "The Disputed API", kind: "code", caption: "Written under a work-for-hire deal", year: 2234 },
      accused: { title: "DevDrift Fork", kind: "code", caption: "A fork of the same API", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("ContractCloud", "TX-8-234-902", 2234),
    claim: { text: "ContractCloud sues in his own name — but his contract assigned the work as a hire-for-work to the studio. The chain of title never ran to him." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L14-S49",
    caption: "AssignAstray v. HeirHold",
    era: ERA,
    year: YEAR,
    summary: "AssignAstray claims a library it says it bought — but the assignment was never executed, so the rights still sit with the original author, not the plaintiff.",
    works: {
      original: { title: "The Orphaned Library", kind: "code", caption: "Rights never validly assigned", year: 2233 },
      accused: { title: "HeirHold Build", kind: "code", caption: "A build of the same library", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("Author of record", "TX-8-233-337", 2233),
    claim: { text: "AssignAstray sues as owner — but the certificate names the original author and no assignment was ever recorded. It lacks standing to sue." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // Independent creation (R-INDEPENDENT)
  {
    id: "L14-S50",
    caption: "PriorProof v. LateLunge",
    era: ERA,
    year: YEAR,
    summary: "PriorProof accuses a rival of copying its API — but the rival's library was published years earlier. There was nothing yet to copy.",
    works: {
      original: { title: "PriorProof API", kind: "code", caption: "Published in 2236", year: 2236 },
      accused: { title: "LateLunge API", kind: "code", caption: "Already published in 2230", year: 2230 },
    },
    factors: F.infringing,
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("PriorProof", "TX-8-236-508", 2236),
    claim: { text: "PriorProof says the rival copied its declarations — but the rival's API predates PriorProof's by six years. Independent creation, not copying." },
    controllingPrecedentId: "R-INDEPENDENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
];

const boss: Case = {
  id: "L14-BOSS",
  caption: "Oracle America v. Google — API Copyrightability",
  era: ERA,
  year: YEAR,
  summary:
    "A search giant built a new mobile platform and copied 37 packages of a rival's programming-language API — some 11,500 lines of declaring code, with its structure, sequence, and organization intact — while writing its own implementations. The trial court called the API an uncopyrightable method of operation.",
  works: {
    original: { title: "The Java API", kind: "code", caption: "37 packages of declaring code + SSO", year: 2230 },
    accused: { title: "The Android Platform", kind: "code", caption: "Copied declarations, own implementation", year: 2235 },
  },
  factors: F.infringing,
  ...clean,
  registration: reg("Oracle America", "TX-8-230-233", 2230),
  claim: {
    text:
      "Google admits copying the declaring code but insists an API is a method of operation, free for all to reuse — citing the idea/method rule. The declarations' structure, sequence, and organization are creative expression, and copying them verbatim is infringement.",
    citedPrecedentId: "baker-selden",
    citedCorrectly: false,
  },
  controllingPrecedentId: "oracle-google-api",
  baselineRuling: "DISMISS",
  flips: [{ precedentId: "oracle-google-api", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  isBoss: true,
  epilogue: {
    realCase: "Oracle America v. Google (Fed. Cir. 2014, copyrightability)",
    text:
      "The district court held Java's API uncopyrightable — a method of operation. The Federal Circuit reversed: the declaring code and its structure, sequence, and organization are original expression, and copyrightability does not vanish merely because something is an interface. The fight was only half over. The fair-use question returned years later, and in 2021 the Supreme Court assumed the API was copyrightable but held Google's reuse a fair use — resolving the case without ever settling copyrightability itself.",
  },
};

const master: MasterModule = {
  chronoIndex: 8,
  precedent: {
    id: "oracle-google-api",
    title: "The Interface Rule",
    era: ERA,
    baseline: false,
    plainText:
      "An API is not free just because it is an interface. The declaring code — the structure, sequence, and organization of the packages, classes, and methods — is original expression. Copying it verbatim to build a compatible rival is infringement. INFRINGES.",
    authenticText:
      "The structure, sequence, and organization of an API, and the declaring code that expresses it, are copyrightable subject matter under 17 U.S.C. §102(a); §102(b)'s exclusion of methods of operation bars protection for the underlying idea or function, not for the original expression an author chooses in naming and arranging the declarations. That expression could have been written many ways, so it is not dictated by function and does not merge.",
    realCase: "Oracle America v. Google — API copyrightability (2014)",
    year: 2014,
    realQuote:
      "That an element of a work is functional … does not mean it cannot be copyrightable. — O'Malley, J. (Fed. Cir.)",
    narrows: ["baker-selden"],
  },
  level: {
    id: "L14",
    title: "The Interface Rule",
    era: ERA,
    workingPrecedentId: "oracle-google-api",
    canonizes: "oracle-google-api",
    synopses,
    boss,
  },
};

export default master;
