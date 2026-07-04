/**
 * Master — The Game-Look Rule (boss: Tetris Holding v. Xio Interactive, 2012).
 *
 * Doctrine taught: a game's RULES and mechanics are unprotectable ideas anyone may
 * copy — but its distinctive expressive LOOK (its exact piece shapes, colors,
 * playfield, and presentation) is protected. Copy the LOOK, not merely the rules,
 * and it INFRINGES.
 *
 * Skeleton design (docs/CASE_FACTORY.md §5):
 *  - ON-DOCTRINE (look copied): `...clean`, `baselineRuling:"DISMISS"` — the naive
 *    "a game is just rules → uncopyrightable" read — flips to INFRINGES once
 *    `tetris-xio` is active. The working rule is decisive.
 *  - COUNTER-EXAMPLE (rules only, original art): `copyrightable:false` → threshold
 *    DISMISS. The teaching contrast: mechanics are ideas; only the look is expression.
 *  - THRESHOLD distractors rotate the six DISMISS gates (public domain, forged seal,
 *    wrong venue, independent creation, broken ownership).
 *
 * Self-contained: references only baseline rules, the six built-in bosses, and this
 * level's own working rule `tetris-xio` — never another master (registry.ts note).
 */

import type { Case, Level, MasterModule, Precedent } from "../authoring";
import { clean, F, reg } from "../authoring";

const ERA = "2010s" as const;

/** The Rulebook page this level canonizes. */
const precedent: Precedent = {
  id: "tetris-xio",
  title: "The Game-Look Rule",
  era: ERA,
  baseline: false,
  plainText:
    "A game's rules, mechanics, and systems are unprotectable ideas — anyone may build the same game. But a game's distinctive look is expression: its exact piece shapes, colors, playfield, and presentation. Copy that look, not merely the rules, and it INFRINGES.",
  authenticText:
    "Under the idea/expression dichotomy (17 U.S.C. §102(b)), the rules and functional mechanics of a game are unprotectable ideas, procedures, or systems. The expressive audiovisual elements — piece designs, coloring, playfield dimensions, and overall look and feel — are protectable expression to the extent they are not dictated by the rules. Wholesale copying of that expression, dressed up as copying mere rules, is infringement.",
  realCase: "Tetris Holding, LLC v. Xio Interactive, Inc. (2012)",
  year: 2012,
  realQuote:
    "Xio was free to copy the rules of the game, but not the way the game looks — its expression is protected. — Wolfson, J.",
  narrows: ["baker-selden"],
};

/**
 * On-doctrine skeleton: a clean merits fight that reads DISMISS to the naive
 * "it's just rules" examiner and flips to INFRINGES under the Game-Look Rule.
 */
const looksCopied = {
  ...clean,
  baselineRuling: "DISMISS" as const,
  flips: [{ precedentId: "tetris-xio", ruling: "INFRINGES" as const }],
  intendedRuling: "INFRINGES" as const,
  controllingPrecedentId: "tetris-xio",
};

/** Threshold-DISMISS skeleton (a specific gate is overridden onto `clean`). */
const dismiss = {
  ...clean,
  baselineRuling: "DISMISS" as const,
  intendedRuling: "DISMISS" as const,
};

const synopses: Case[] = [
  // =========================================================================
  // ON-DOCTRINE — the clone copied the LOOK, not just the rules → INFRINGES
  // =========================================================================
  {
    id: "L13-S1",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "BlockForge Games v. CloneCraft",
    era: ERA,
    year: 2237,
    summary:
      "CloneCraft shipped its own falling-block puzzler — but lifted BlockForge's exact seven piece shapes, their signature glossy colors, the well's proportions, and the beveled lock-in flash.",
    works: {
      original: { title: "Cascade", kind: "code", caption: "Falling-block puzzler, distinctive glossy pieces", year: 2234 },
      accused: { title: "CloneCraft Blocks", kind: "code", caption: "Same shapes, colors, and playfield, new code", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("BlockForge Games", "PA-9-234-118", 2234),
    claim: { text: "BlockForge says CloneCraft wrote fresh code but copied every expressive choice — the piece art, the palette, the field, the effects." },
    ...looksCopied,
  },
  {
    id: "L13-S2",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Falling Sky Studios v. RipStack",
    era: ERA,
    year: 2237,
    summary:
      "RipStack reproduced Falling Sky's ghost-piece preview, its flashing 'garbage line' shove-up, and the exact violet-and-amber block set — pixel for pixel.",
    works: {
      original: { title: "Skyfall Stacker", kind: "code", caption: "Ghost preview, garbage-line flash, violet/amber set", year: 2233 },
      accused: { title: "RipStack", kind: "code", caption: "The same previews and effects, copied wholesale", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Falling Sky Studios", "PA-9-233-205", 2233),
    claim: { text: "Falling Sky argues the ghost piece, the garbage flash, and the color set are pure presentation — expression Xio-style copying can't excuse." },
    ...looksCopied,
  },
  {
    id: "L13-S3",
    caption: "NeonPuzzle Co. v. MimicMobile",
    era: ERA,
    year: 2237,
    summary:
      "MimicMobile's gem-swap game uses NeonPuzzle's exact gem sprites, the same sparkle-burst on a match, and the identical brushed-steel board frame.",
    works: {
      original: { title: "Neon Gems", kind: "code", caption: "Distinctive gem sprites, sparkle burst, steel frame", year: 2235 },
      accused: { title: "MimicMobile Gems", kind: "code", caption: "The very same sprites and match effects", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("NeonPuzzle Co.", "PA-9-235-441", 2235),
    claim: { text: "NeonPuzzle concedes match-three is a free idea, but says the gem art and the sparkle are its expression — and MimicMobile took both." },
    ...looksCopied,
  },
  {
    id: "L13-S4",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Cascadia Games v. Bootleg Blocks",
    era: ERA,
    year: 2237,
    summary:
      "Bootleg Blocks copied Cascadia's translucent-marble palette and the little wobble each marble makes before it settles — the look that made Cascadia recognizable.",
    works: {
      original: { title: "Marble Drop", kind: "code", caption: "Translucent marbles, signature settle-wobble", year: 2234 },
      accused: { title: "Bootleg Marbles", kind: "code", caption: "Same palette and wobble animation", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Cascadia Games", "PA-9-234-662", 2234),
    claim: { text: "Cascadia says a physics rule is free, but the exact marble colors and the wobble are creative choices Bootleg copied to ride its reputation." },
    ...looksCopied,
  },
  {
    id: "L13-S5",
    caption: "LuminaPlay v. PixelPirate",
    era: ERA,
    year: 2237,
    summary:
      "PixelPirate reproduced LuminaPlay's title screen down to the custom glowing typeface, the pulse of the menu, and the exact backdrop gradient.",
    works: {
      original: { title: "Lumina", kind: "film", caption: "Glowing custom title, pulsing menu, gradient sky", year: 2235 },
      accused: { title: "PixelPirate Lumina", kind: "film", caption: "The title screen and menu, copied", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("LuminaPlay", "PA-9-235-770", 2235),
    claim: { text: "LuminaPlay says a menu is functional, sure — but this menu's glow, font, and gradient are expression, and PixelPirate lifted the whole presentation." },
    ...looksCopied,
  },
  {
    id: "L13-S6",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Vectorheart Studios v. EchoClone",
    era: ERA,
    year: 2237,
    summary:
      "EchoClone's line-art racer wears Vectorheart's exact neon track glow, the same wireframe car, and an identical HUD layout — only the driving physics differs.",
    works: {
      original: { title: "Vector Rush", kind: "film", caption: "Neon wireframe racer, distinctive HUD", year: 2233 },
      accused: { title: "EchoClone Racer", kind: "film", caption: "Same neon look and HUD, tweaked handling", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Vectorheart Studios", "PA-9-233-909", 2233),
    claim: { text: "Vectorheart argues the racing rules are anyone's, but the neon aesthetic and the HUD are its authored look — copied intact." },
    ...looksCopied,
  },
  {
    id: "L13-S7",
    caption: "PolyPop Games v. DupliPlay",
    era: ERA,
    year: 2237,
    summary:
      "DupliPlay's bubble-shooter uses PolyPop's exact bubble textures, its ornate brass cannon, and the same satisfying pop-and-shatter animation.",
    works: {
      original: { title: "PolyPop", kind: "code", caption: "Bubble textures, brass cannon, pop animation", year: 2234 },
      accused: { title: "DupliPlay Pop", kind: "code", caption: "The same bubbles, cannon, and pop", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("PolyPop Games", "PA-9-234-330", 2234),
    claim: { text: "PolyPop says shooting bubbles to match is a mechanic anyone can use — but the textures, the cannon, and the pop are its art, and DupliPlay copied them." },
    ...looksCopied,
  },
  {
    id: "L13-S8",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Arcadia Bloom v. TraceWorks",
    era: ERA,
    year: 2237,
    summary:
      "TraceWorks lifted Arcadia's hand-painted flower sprites, the unfurling bloom animation on each match, and the mossy board skin behind them.",
    works: {
      original: { title: "Bloom", kind: "code", caption: "Painted flowers, unfurling bloom, mossy board", year: 2235 },
      accused: { title: "TraceWorks Garden", kind: "code", caption: "The same flowers and bloom effect", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Arcadia Bloom", "VA-9-235-114", 2235),
    claim: { text: "Arcadia says the swap-and-match idea is free, but its painted flowers and bloom animation are protected expression TraceWorks copied outright." },
    ...looksCopied,
  },
  {
    id: "L13-S9",
    caption: "Tessellate Ltd. v. Facsimile Fun",
    era: ERA,
    year: 2237,
    summary:
      "Facsimile Fun's tile-laying game uses Tessellate's exact tile illustrations — the same cities, farms, and roads — printed on the same green felt backdrop.",
    works: {
      original: { title: "Tessellate", kind: "code", caption: "Distinctive tile art, green-felt table", year: 2233 },
      accused: { title: "Facsimile Tiles", kind: "code", caption: "The identical tile illustrations and felt", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Tessellate Ltd.", "VA-9-233-556", 2233),
    claim: { text: "Tessellate concedes tile-placement rules are free for all — but the drawings on the tiles are its expression, and Facsimile reproduced them." },
    ...looksCopied,
  },
  {
    id: "L13-S10",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "PixelBloom v. Reskin Rascals",
    era: ERA,
    year: 2237,
    summary:
      "Reskin Rascals copied PixelBloom's entire audiovisual presentation and changed nothing but the studio logo in the corner.",
    works: {
      original: { title: "PixelBloom", kind: "film", caption: "A complete, distinctive game look", year: 2234 },
      accused: { title: "Rascal Bloom", kind: "film", caption: "The same look, a swapped logo", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("PixelBloom", "PA-9-234-201", 2234),
    claim: { text: "PixelBloom says Reskin kept every screen, sprite, and transition and only slapped a new logo on top — a look-and-feel copy in all but name." },
    ...looksCopied,
  },
  {
    id: "L13-S11",
    caption: "GlowGrid v. Copycat Cabinet",
    era: ERA,
    year: 2237,
    summary:
      "Copycat Cabinet's arcade machine reproduces GlowGrid's marquee art, its attract-mode demo, and the exact glowing grid that scrolls behind the play area.",
    works: {
      original: { title: "GlowGrid", kind: "film", caption: "Marquee art, attract mode, scrolling grid", year: 2235 },
      accused: { title: "Copycat Cabinet", kind: "film", caption: "The same marquee and attract sequence", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("GlowGrid", "PA-9-235-880", 2235),
    claim: { text: "GlowGrid says the cabinet's marquee, attract loop, and glowing backdrop are all authored presentation — and Copycat rebuilt them screen for screen." },
    ...looksCopied,
  },
  {
    id: "L13-S12",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Orbital Toys v. SwipeStudio",
    era: ERA,
    year: 2237,
    summary:
      "SwipeStudio's orbit puzzle uses Orbital's exact planet sprites, its speckled starfield, and the ring-shaped HUD that circles the play area.",
    works: {
      original: { title: "Orbit", kind: "code", caption: "Planet sprites, speckled starfield, ring HUD", year: 2233 },
      accused: { title: "SwipeStudio Orbit", kind: "code", caption: "The same planets, stars, and HUD", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Orbital Toys", "PA-9-233-772", 2233),
    claim: { text: "Orbital says gravity puzzles are anyone's idea, but its planets, starfield, and ring HUD are the look SwipeStudio wholesale copied." },
    ...looksCopied,
  },
  {
    id: "L13-S13",
    caption: "MosaicWorks v. Plagia Play",
    era: ERA,
    year: 2237,
    summary:
      "Plagia Play reproduced MosaicWorks' exact tessellation art and the shimmering settle animation each tile makes when it snaps into the mosaic.",
    works: {
      original: { title: "Mosaic", kind: "code", caption: "Distinctive tessellation art, shimmer settle", year: 2234 },
      accused: { title: "Plagia Mosaic", kind: "code", caption: "The same art and shimmer", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("MosaicWorks", "VA-9-234-118", 2234),
    claim: { text: "MosaicWorks says the tiling mechanic is free but the mosaic patterns and shimmer are expression — copied outright by Plagia." },
    ...looksCopied,
  },
  {
    id: "L13-S14",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "ByteReef v. Cribbed Interactive",
    era: ERA,
    year: 2237,
    summary:
      "Cribbed Interactive's reef-match game uses ByteReef's exact coral and fish sprites and the same rippling-water shader that tints the whole board.",
    works: {
      original: { title: "ByteReef", kind: "code", caption: "Coral/fish sprites, rippling water shader", year: 2235 },
      accused: { title: "Cribbed Reef", kind: "code", caption: "The same sprites and water look", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("ByteReef", "PA-9-235-334", 2235),
    claim: { text: "ByteReef says the cascade rule is unownable, but its reef sprites and water shader are the authored look Cribbed lifted whole." },
    ...looksCopied,
  },
  {
    id: "L13-S15",
    caption: "Sundial Games v. Photocopy Softworks",
    era: ERA,
    year: 2237,
    summary:
      "Photocopy Softworks copied Sundial's brass dial interface, its sweeping shadow hand, and the warm parchment palette that frames the timer.",
    works: {
      original: { title: "Sundial", kind: "code", caption: "Brass dial UI, sweeping shadow, parchment palette", year: 2234 },
      accused: { title: "Photocopy Dial", kind: "code", caption: "The same dial, shadow, and palette", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Sundial Games", "VA-9-234-990", 2234),
    claim: { text: "Sundial says a countdown is functional but its brass dial and shadow sweep are pure decorative expression — and Photocopy reproduced them exactly." },
    ...looksCopied,
  },
  {
    id: "L13-S16",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "CandyVault v. Skinflint Games",
    era: ERA,
    year: 2237,
    summary:
      "Skinflint's match game uses CandyVault's exact candy designs — the striped drops, the wrapped bonbons — and the same jelly-bounce on every clear.",
    works: {
      original: { title: "CandyVault", kind: "code", caption: "Striped drops, wrapped bonbons, jelly-bounce", year: 2233 },
      accused: { title: "Skinflint Sweets", kind: "code", caption: "The identical candy art and bounce", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("CandyVault", "VA-9-233-118", 2233),
    claim: { text: "CandyVault says matching sweets is a free idea, but the candy designs and the jelly-bounce are its art, copied piece for piece by Skinflint." },
    ...looksCopied,
  },
  {
    id: "L13-S17",
    caption: "Hexhaven v. Imitation Station",
    era: ERA,
    year: 2237,
    summary:
      "Imitation Station's hex puzzler wears Hexhaven's exact honeycomb tiling, the amber glow along locked edges, and the same beveled sheen on every piece.",
    works: {
      original: { title: "Hexhaven", kind: "code", caption: "Honeycomb tiling, amber edge-glow, beveled sheen", year: 2235 },
      accused: { title: "Imitation Hex", kind: "code", caption: "The same honeycomb look and glow", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Hexhaven", "PA-9-235-556", 2235),
    claim: { text: "Hexhaven says clearing hexes is a mechanic anyone can build, but the honeycomb art, the glow, and the sheen are its expression — all copied." },
    ...looksCopied,
  },
  {
    id: "L13-S18",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Prism Panic Inc. v. Doppel Games",
    era: ERA,
    year: 2237,
    summary:
      "Doppel Games reproduced Prism Panic's light-split visuals, its exact rainbow palette, and the way a cleared column fans into a spectrum.",
    works: {
      original: { title: "Prism Panic", kind: "film", caption: "Light-split visuals, rainbow palette, spectrum fan", year: 2234 },
      accused: { title: "Doppel Prism", kind: "film", caption: "The same light effects and palette", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Prism Panic Inc.", "PA-9-234-441", 2234),
    claim: { text: "Prism Panic says the color-matching rule is free but the prism visuals and spectrum fan are authored expression Doppel lifted whole." },
    ...looksCopied,
  },
  {
    id: "L13-S19",
    caption: "Starboard Games v. ParrotPix",
    era: ERA,
    year: 2237,
    summary:
      "ParrotPix's nautical block game copied Starboard's exact wood-grain blocks, the rope-knot frame around the well, and the brass-porthole score panel.",
    works: {
      original: { title: "Starboard", kind: "code", caption: "Wood-grain blocks, rope frame, porthole panel", year: 2233 },
      accused: { title: "ParrotPix Deck", kind: "code", caption: "The same wood, rope, and porthole art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Starboard Games", "VA-9-233-770", 2233),
    claim: { text: "Starboard says a stacking rule is free but the wood-grain blocks and rope frame are its nautical look — reproduced down to the porthole by ParrotPix." },
    ...looksCopied,
  },
  {
    id: "L13-S20",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Meridian Play v. LiftLab",
    era: ERA,
    year: 2237,
    summary:
      "LiftLab wrote its own engine but copied Meridian's whole audiovisual style — every sprite, transition, and color choice — screen for screen.",
    works: {
      original: { title: "Meridian", kind: "film", caption: "A complete, distinctive audiovisual style", year: 2235 },
      accused: { title: "LiftLab Meridian", kind: "film", caption: "The same style, an original engine", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Meridian Play", "PA-9-235-201", 2235),
    claim: { text: "Meridian says writing new code proves nothing — LiftLab copied the entire look and feel, which is exactly what copyright protects." },
    ...looksCopied,
  },
  {
    id: "L13-S21",
    caption: "Lantern Loft v. Snatch & Grab Games",
    era: ERA,
    year: 2237,
    summary:
      "Snatch & Grab's puzzler uses Lantern Loft's exact glowing-lantern sprites, the same warm haze around each one, and the identical float-up animation on a match.",
    works: {
      original: { title: "Lantern Loft", kind: "code", caption: "Glowing lanterns, warm haze, float-up", year: 2234 },
      accused: { title: "Snatch Lanterns", kind: "code", caption: "The same lanterns, haze, and float", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Lantern Loft", "VA-9-234-662", 2234),
    claim: { text: "Lantern Loft says the matching rule is free, but the lantern art, the haze, and the float animation are the look Snatch & Grab copied whole." },
    ...looksCopied,
  },
  {
    id: "L13-S22",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Bramblebox v. Xerox Arcade",
    era: ERA,
    year: 2237,
    summary:
      "Xerox Arcade lifted Bramblebox's hand-drawn thorn borders, its knot of tangled-vine creatures, and the storybook palette that ties the screen together.",
    works: {
      original: { title: "Bramblebox", kind: "code", caption: "Thorn borders, vine creatures, storybook palette", year: 2235 },
      accused: { title: "Xerox Brambles", kind: "code", caption: "The same borders, creatures, and palette", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Bramblebox", "VA-9-235-334", 2235),
    claim: { text: "Bramblebox says the puzzle rule is anyone's, but the thorn art and creature designs are its expression — copied line for line by Xerox." },
    ...looksCopied,
  },
  {
    id: "L13-S23",
    caption: "Cobble & Crane v. NearlyNamco",
    era: ERA,
    year: 2237,
    summary:
      "NearlyNamco's stacking game copied Cobble & Crane's isometric cobblestone blocks, the little crane that lowers each piece, and the dusk-lit skyline behind them.",
    works: {
      original: { title: "Cobble & Crane", kind: "code", caption: "Isometric cobbles, crane sprite, dusk skyline", year: 2233 },
      accused: { title: "NearlyNamco Stack", kind: "code", caption: "The same blocks, crane, and skyline", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Cobble & Crane", "VA-9-233-556", 2233),
    claim: { text: "Cobble & Crane says the stacking mechanic is free, but the isometric art, the crane, and the skyline are the look NearlyNamco reproduced." },
    ...looksCopied,
  },
  {
    id: "L13-S24",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "ChromaTiles v. Photostat Play",
    era: ERA,
    year: 2237,
    summary:
      "Photostat Play uses ChromaTiles' exact stained-glass tile art, the leaded-seam grid between pieces, and the same colored light that pools when a line clears.",
    works: {
      original: { title: "ChromaTiles", kind: "code", caption: "Stained-glass tiles, leaded grid, pooled light", year: 2234 },
      accused: { title: "Photostat Chroma", kind: "code", caption: "The same glass art and light", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("ChromaTiles", "VA-9-234-880", 2234),
    claim: { text: "ChromaTiles says the clear-a-line rule is free but its stained-glass art and pooled light are expression — copied whole by Photostat." },
    ...looksCopied,
  },
  {
    id: "L13-S25",
    caption: "Fathom Games v. KnockoffKit",
    era: ERA,
    year: 2237,
    summary:
      "KnockoffKit's deep-sea puzzler wears Fathom's exact bioluminescent palette, the drifting particle motes, and the same pressure-gauge HUD ringing the board.",
    works: {
      original: { title: "Fathom", kind: "film", caption: "Bioluminescent palette, drifting motes, gauge HUD", year: 2235 },
      accused: { title: "KnockoffKit Depths", kind: "film", caption: "The same glow, motes, and HUD", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Fathom Games", "PA-9-235-772", 2235),
    claim: { text: "Fathom says a diving mechanic is free, but the bioluminescent look and the gauge HUD are its authored presentation — lifted by KnockoffKit." },
    ...looksCopied,
  },
  {
    id: "L13-S26",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "WillowByte v. Mirror Mint Games",
    era: ERA,
    year: 2237,
    summary:
      "Mirror Mint copied WillowByte's pastel tree sprites and the seasonal transition — the same blossom-to-snow sweep — that plays as the board fills.",
    works: {
      original: { title: "WillowByte", kind: "film", caption: "Pastel trees, blossom-to-snow seasonal sweep", year: 2234 },
      accused: { title: "Mirror Willow", kind: "film", caption: "The same trees and seasonal sweep", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("WillowByte", "VA-9-234-330", 2234),
    claim: { text: "WillowByte says the fill mechanic is anyone's, but the pastel trees and seasonal sweep are the expressive look Mirror Mint copied outright." },
    ...looksCopied,
  },

  // =========================================================================
  // ON-DOCTRINE with a MIS-CITED defense — "a game is only rules" (baker-selden
  // waved around wrongly). Still INFRINGES: they copied the LOOK, not just rules.
  // =========================================================================
  {
    id: "L13-S27",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "Anvil & Ash Games v. Loophole Labs",
    era: ERA,
    year: 2237,
    summary:
      "Loophole Labs admits it copied Anvil & Ash's exact forge-glow blocks and anvil-clang effect, but insists 'a game is only rules, and rules are free ideas.'",
    works: {
      original: { title: "Anvil & Ash", kind: "code", caption: "Forge-glow blocks, anvil-clang lock effect", year: 2234 },
      accused: { title: "Loophole Forge", kind: "code", caption: "The same glow and clang, copied", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Anvil & Ash Games", "PA-9-234-773", 2234),
    claim: {
      text: "Loophole cites the Expression Rule — idea and method aren't owned — but it copied the forge-glow art and effects, which are expression, not rules.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: false,
    },
    ...looksCopied,
  },
  {
    id: "L13-S28",
    caption: "Ember Lattice v. Merely Mechanics",
    era: ERA,
    year: 2237,
    summary:
      "Merely Mechanics reproduced Ember Lattice's exact glowing-lattice board and ember-trail animation, then argued that copying 'just the mechanics' can never infringe.",
    works: {
      original: { title: "Ember Lattice", kind: "code", caption: "Glowing lattice board, ember-trail effect", year: 2233 },
      accused: { title: "Merely Ember", kind: "code", caption: "The same lattice and ember trail", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Ember Lattice", "PA-9-233-618", 2233),
    claim: {
      text: "Merely Mechanics leans on the Expression Rule to say games are unownable systems — but it took the lattice look and ember trail, which are protected expression.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: false,
    },
    ...looksCopied,
  },
  {
    id: "L13-S29",
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    caption: "GridLock Interactive v. Idea Bandits",
    era: ERA,
    year: 2237,
    summary:
      "Idea Bandits copied GridLock's exact circuit-board art, its neon trace effects, and the same score readout — then claimed 'you can't copyright a game, only its code.'",
    works: {
      original: { title: "GridLock", kind: "code", caption: "Circuit-board art, neon traces, LED readout", year: 2235 },
      accused: { title: "Idea Bandit Grid", kind: "code", caption: "The same circuit art and traces", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("GridLock Interactive", "PA-9-235-902", 2235),
    claim: {
      text: "Idea Bandits cites the Expression Rule to argue a game is a free system — but the circuit art and neon traces are expression it copied wholesale.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: false,
    },
    ...looksCopied,
  },
  {
    id: "L13-S30",
    caption: "Quartz & Co. v. Freerider Softworks",
    era: ERA,
    year: 2237,
    summary:
      "Freerider copied Quartz & Co.'s exact crystalline block set and shatter effect, then argued that since 'nobody owns a puzzle,' the whole game was fair game.",
    works: {
      original: { title: "Quartz", kind: "code", caption: "Crystalline blocks, faceted shatter effect", year: 2234 },
      accused: { title: "Freerider Quartz", kind: "code", caption: "The same crystals and shatter", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Quartz & Co.", "PA-9-234-901", 2234),
    claim: {
      text: "Freerider cites the Expression Rule — puzzles are ideas — but it lifted the crystalline art and shatter effect, the expressive look the rule never covers.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: false,
    },
    ...looksCopied,
  },

  // =========================================================================
  // COUNTER-EXAMPLE — copied ONLY the rules/mechanics, wholly original art.
  // Not protected expression → copyrightable:false → threshold DISMISS.
  // (S31 pairs with S1: same original 'Cascade', opposite stamp.)
  // =========================================================================
  {
    id: "L13-S31",
    caption: "BlockForge Games v. FreshCoat Games",
    era: ERA,
    year: 2237,
    summary:
      "FreshCoat built a falling-block puzzler with entirely original neon-noir art — new shapes, new palette, new UI. Only the rotate-and-clear mechanic is shared. BlockForge sues over 'the whole game.'",
    works: {
      original: { title: "Cascade", kind: "code", caption: "Falling-block puzzler, glossy pieces", year: 2234 },
      accused: { title: "FreshCoat Noir", kind: "code", caption: "Same rules, wholly original neon-noir art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("BlockForge Games", "PA-9-234-118", 2234),
    claim: { text: "BlockForge insists FreshCoat 'stole the game' — but FreshCoat copied only the rules, which are ideas, and drew every visual element itself." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },
  {
    id: "L13-S32",
    caption: "NeonPuzzle Co. v. Aurora Studios",
    era: ERA,
    year: 2237,
    summary:
      "Aurora's swap game uses the match-three rule but with its own aurora-and-ice art — original sprites, palette, and effects. NeonPuzzle claims the mechanic itself.",
    works: {
      original: { title: "Neon Gems", kind: "code", caption: "Gem-swap match-three, neon gems", year: 2235 },
      accused: { title: "Aurora Match", kind: "code", caption: "Same rule, original aurora/ice art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("NeonPuzzle Co.", "PA-9-235-441", 2235),
    claim: { text: "NeonPuzzle argues the swap-and-match rule is its property — but a mechanic is an unprotectable idea, and Aurora's art is entirely its own." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },
  {
    id: "L13-S33",
    caption: "PolyPop Games v. Handdrawn Co.",
    era: ERA,
    year: 2237,
    summary:
      "Handdrawn Co. shares only the shoot-to-match rule; its bubbles, cannon, and pop are hand-inked watercolor, nothing like PolyPop's. PolyPop sues anyway.",
    works: {
      original: { title: "PolyPop", kind: "code", caption: "Bubble-shooter, glossy textures", year: 2234 },
      accused: { title: "Handdrawn Pop", kind: "code", caption: "Same rule, original watercolor art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("PolyPop Games", "PA-9-234-330", 2234),
    claim: { text: "PolyPop claims the shoot-to-match rule as its own — but rules are free ideas, and Handdrawn's watercolor look is unmistakably original." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },
  {
    id: "L13-S34",
    caption: "Tessellate Ltd. v. Papercraft Play",
    era: ERA,
    year: 2237,
    summary:
      "Papercraft Play borrows the tile-laying rules but renders everything as folded-origami art — its own tiles, its own table. Tessellate calls the rules theirs.",
    works: {
      original: { title: "Tessellate", kind: "code", caption: "Tile-laying, painted city tiles", year: 2233 },
      accused: { title: "Papercraft Tiles", kind: "code", caption: "Same rules, original origami art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Tessellate Ltd.", "VA-9-233-556", 2233),
    claim: { text: "Tessellate says the placement rules are its expression — but rules are a system, not expression, and Papercraft's origami art is wholly its own." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },
  {
    id: "L13-S35",
    caption: "CandyVault v. Botanica Games",
    era: ERA,
    year: 2237,
    summary:
      "Botanica keeps the cascade-and-clear rule but replaces every sweet with original pressed-flower art in its own muted palette. CandyVault sues over the mechanic.",
    works: {
      original: { title: "CandyVault", kind: "code", caption: "Cascade match, candy art", year: 2233 },
      accused: { title: "Botanica", kind: "code", caption: "Same rule, original botanical art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("CandyVault", "VA-9-233-118", 2233),
    claim: { text: "CandyVault insists the cascade rule belongs to it — but a game rule is an idea free to all, and Botanica's pressed-flower look shares nothing with the candy art." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },
  {
    id: "L13-S36",
    caption: "Arcadia Bloom v. Ironclad Studios",
    era: ERA,
    year: 2237,
    summary:
      "Ironclad shares only Arcadia's swap mechanic; its board is rivets, gears, and brass — an original steampunk look. Arcadia claims the swap itself.",
    works: {
      original: { title: "Bloom", kind: "code", caption: "Swap-match, painted flowers", year: 2235 },
      accused: { title: "Ironclad Swap", kind: "code", caption: "Same mechanic, original steampunk art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Arcadia Bloom", "VA-9-235-114", 2235),
    claim: { text: "Arcadia argues the swap mechanic is its property — but mechanics are unprotectable ideas, and Ironclad's steampunk art is entirely original." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },
  {
    id: "L13-S37",
    caption: "Hexhaven v. Glasswork Games",
    era: ERA,
    year: 2237,
    summary:
      "Glasswork uses the hex-clear rule but draws its own cracked-glass tiles in a cold blue palette — no honeycomb, no amber glow. Hexhaven sues over the rule.",
    works: {
      original: { title: "Hexhaven", kind: "code", caption: "Hex-clear, honeycomb tiles", year: 2235 },
      accused: { title: "Glasswork Hex", kind: "code", caption: "Same rule, original cracked-glass art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Hexhaven", "PA-9-235-556", 2235),
    claim: { text: "Hexhaven says the hex-clear rule is its own — but the rule is a system, not expression, and Glasswork's cracked-glass look is unmistakably different." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },
  {
    id: "L13-S38",
    caption: "Orbital Toys v. Deepspace Devs",
    era: ERA,
    year: 2237,
    summary:
      "Deepspace shares only Orbital's gravity mechanic; every planet, star, and HUD element is its own hand-painted cosmos. Orbital claims the mechanic itself.",
    works: {
      original: { title: "Orbit", kind: "code", caption: "Gravity puzzle, planet sprites", year: 2233 },
      accused: { title: "Deepspace", kind: "code", caption: "Same mechanic, original painted cosmos", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Orbital Toys", "PA-9-233-772", 2233),
    claim: { text: "Orbital argues the gravity mechanic is its property — but a mechanic is a free idea, and Deepspace's painted cosmos looks nothing like Orbital's." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },
  {
    id: "L13-S39",
    caption: "GlowGrid v. Charcoal Collective",
    era: ERA,
    year: 2237,
    summary:
      "Charcoal keeps the grid-fill rule but renders the whole game as smudged charcoal sketch — no glow, no neon. GlowGrid sues over the rule.",
    works: {
      original: { title: "GlowGrid", kind: "film", caption: "Grid-fill, glowing neon grid", year: 2235 },
      accused: { title: "Charcoal Grid", kind: "film", caption: "Same rule, original charcoal art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("GlowGrid", "PA-9-235-880", 2235),
    claim: { text: "GlowGrid insists the grid-fill rule is theirs — but rules are ideas anyone may use, and Charcoal's smudged-sketch look shares none of the neon expression." },
    ...dismiss,
    copyrightable: false,
    controllingPrecedentId: "tetris-xio",
  },

  // =========================================================================
  // THRESHOLD DISTRACTORS — rotate the DISMISS gates. Read, don't pattern-match.
  // =========================================================================

  // --- Expired term / public domain (even the LOOK is free once the term runs out) ---
  {
    id: "L13-S40",
    caption: "Heritage Guild v. Reviva Play",
    era: ERA,
    year: 2237,
    summary:
      "The Heritage Guild sues over a digital remake of 'Nine Rooks,' an antique parlor game whose carved board and pieces were published in 1711 — long past even Life + 500 years.",
    works: {
      original: { title: "Nine Rooks (1711)", kind: "sculpture", caption: "Antique carved board, term long expired", year: 1711 },
      accused: { title: "Reviva Nine Rooks", kind: "code", caption: "A faithful digital remake", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Heritage Guild", "—", 1711),
    claim: { text: "The Guild claims the board's classic look — but 'Nine Rooks' fell into the public domain ages ago, and its look, not just its rules, is free for anyone." },
    ...dismiss,
    inPublicDomain: true,
    controllingPrecedentId: "R-TERM",
  },
  {
    id: "L13-S41",
    caption: "Antiqua Collection v. Modern Merchants",
    era: ERA,
    year: 2237,
    summary:
      "Antiqua asserts rights in the heraldic tile art of a 1699 trading game. The game and every illustration on it have been public domain for well over five centuries.",
    works: {
      original: { title: "Merchants' Road (1699)", kind: "sculpture", caption: "1699 heraldic tile game, public domain", year: 1699 },
      accused: { title: "Modern Merchants", kind: "code", caption: "A remake reusing the old heraldic art", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Antiqua Collection", "—", 1699),
    claim: { text: "Antiqua insists the heraldic tiles are its expression — but a 1699 work is long in the public domain, look and all, and copies infringe nothing." },
    ...dismiss,
    inPublicDomain: true,
    controllingPrecedentId: "R-TERM",
  },

  // --- Forged / invalid registration certificate ---
  {
    id: "L13-S42",
    caption: "MonoMino Studios v. Bootleg Blocks",
    era: ERA,
    year: 2237,
    summary:
      "MonoMino waves a registration certificate for its block game — but the seal is wrong, the number's format never existed, and it is dated a year the Bureau was shuttered.",
    works: {
      original: { title: "MonoMino", kind: "code", caption: "Block game 'registered' 2236", year: 2236 },
      accused: { title: "Bootleg MonoMino", kind: "code", caption: "An unauthorized re-upload", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("MonoMino Studios", "PA-0-XX-000-000", 2236, false),
    claim: { text: "MonoMino produces a certificate to prove its rights — but the seal is forged and the number's format is impossible on its face." },
    ...dismiss,
    controllingPrecedentId: "R-REGISTRATION",
  },
  {
    id: "L13-S43",
    caption: "Glitchgate Games v. Faker Fun",
    era: ERA,
    year: 2237,
    summary:
      "Glitchgate's certificate carries a registration number with far too many digits and a countersignature the Bureau never used. It is invalid on its face.",
    works: {
      original: { title: "Glitchgate", kind: "code", caption: "Arcade puzzler, forged certificate", year: 2235 },
      accused: { title: "Faker Fun Glitch", kind: "code", caption: "A rival puzzler", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Glitchgate Games", "PA-77-777-777-7", 2235, false),
    claim: { text: "Glitchgate leans entirely on a certificate to prove ownership — but the number is malformed and the seal is not the Bureau's." },
    ...dismiss,
    controllingPrecedentId: "R-REGISTRATION",
  },

  // --- Wrong body of law (trademark / patent, not copyright) ---
  {
    id: "L13-S44",
    caption: "BlockForge Games v. Blockade Inc.",
    era: ERA,
    year: 2237,
    summary:
      "BlockForge's real grievance is that a rival launched a game called 'Blockade' with a confusingly similar name and logo — customers mix them up. That is a brand complaint.",
    works: {
      original: { title: "BlockForge (mark)", kind: "logo", caption: "Studio name and stacked-block logo", year: 2234 },
      accused: { title: "Blockade (mark)", kind: "logo", caption: "A confusingly similar name and logo", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("BlockForge Games", "—", 2234),
    claim: { text: "BlockForge complains customers confuse 'Blockade' for its own brand — but confusion over a name and logo is trademark, not copyright." },
    ...dismiss,
    wrongBodyOfLaw: true,
    controllingPrecedentId: "R-VENUE",
  },
  {
    id: "L13-S45",
    caption: "NeonPuzzle Co. v. Matchwright",
    era: ERA,
    year: 2237,
    summary:
      "NeonPuzzle says Matchwright infringes its patented match-detection algorithm — the method that scans the board for lines. That is a patent claim over a process.",
    works: {
      original: { title: "NeonPuzzle Engine", kind: "code", caption: "A patented match-detection method", year: 2235 },
      accused: { title: "Matchwright Engine", kind: "code", caption: "A rival's own match-scan code", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("NeonPuzzle Co.", "—", 2235),
    claim: { text: "NeonPuzzle asserts its patented scanning method — but a functional algorithm is the domain of patent law, not this Bureau." },
    ...dismiss,
    wrongBodyOfLaw: true,
    controllingPrecedentId: "R-VENUE",
  },
  {
    id: "L13-S46",
    caption: "Cascadia Games v. Rival Mascot Co.",
    era: ERA,
    year: 2237,
    summary:
      "Cascadia's complaint is that a competitor's marble mascot 'confuses our fans and dilutes our brand.' The gripe is source confusion, not copying of any creative work.",
    works: {
      original: { title: "Marble Drop (mascot)", kind: "logo", caption: "A grinning marble brand mascot", year: 2234 },
      accused: { title: "Rival Marble (mascot)", kind: "logo", caption: "A similar mascot on a rival game", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Cascadia Games", "—", 2234),
    claim: { text: "Cascadia says the rival mascot 'confuses our fans and steals our brand' — a trademark grievance about source confusion, not copyright." },
    ...dismiss,
    wrongBodyOfLaw: true,
    controllingPrecedentId: "R-VENUE",
  },

  // --- Independent creation (the accused game shipped first) ---
  {
    id: "L13-S47",
    caption: "LateClaim Studios v. FirstMover Games",
    era: ERA,
    year: 2237,
    summary:
      "LateClaim accuses FirstMover of copying its 2237 puzzler — but FirstMover's game shipped in 2231, six years earlier. There was nothing yet to copy.",
    works: {
      original: { title: "LateClaim Drop", kind: "code", caption: "Released 2237", year: 2237 },
      accused: { title: "FirstMover Drop", kind: "code", caption: "Released 2231 — six years earlier", year: 2231 },
    },
    factors: F.infringing,
    registration: reg("LateClaim Studios", "PA-9-237-118", 2237),
    claim: { text: "LateClaim says the games look alike — but FirstMover's shipped years before LateClaim's existed, so copying was impossible." },
    ...dismiss,
    accusedPredatesOriginal: true,
    controllingPrecedentId: "R-INDEPENDENT",
  },
  {
    id: "L13-S48",
    caption: "Retcon Games v. Priorwork Ltd.",
    era: ERA,
    year: 2237,
    summary:
      "Retcon claims Priorwork's tile game copies its look — but Priorwork's title has been on shelves since 2230, well before Retcon's 2236 release.",
    works: {
      original: { title: "Retcon Tiles", kind: "code", caption: "Released 2236", year: 2236 },
      accused: { title: "Priorwork Tiles", kind: "code", caption: "On shelves since 2230", year: 2230 },
    },
    factors: F.infringing,
    registration: reg("Retcon Games", "PA-9-236-205", 2236),
    claim: { text: "Retcon insists Priorwork copied its style — but the accused game predates Retcon's by years, so independent creation is the whole story." },
    ...dismiss,
    accusedPredatesOriginal: true,
    controllingPrecedentId: "R-INDEPENDENT",
  },

  // --- Broken chain of title (the plaintiff doesn't own the right) ---
  {
    id: "L13-S49",
    caption: "Contractor Vane v. LuminaPlay",
    era: ERA,
    year: 2237,
    summary:
      "Vane, a freelance artist, sues over LuminaPlay's block art — but Vane drew it as work-for-hire under a signed contract that vested every right in the studio.",
    works: {
      original: { title: "Lumina block set", kind: "code", caption: "Art made for hire — owned by the studio", year: 2235 },
      accused: { title: "LuminaPlay build", kind: "code", caption: "The studio's own shipped game", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("LuminaPlay", "PA-9-235-770", 2235),
    claim: { text: "Vane claims the art as their own — but a work-made-for-hire belongs to the studio, so Vane never held the right they are suing over." },
    ...dismiss,
    ownershipValid: false,
    controllingPrecedentId: "R-OWNERSHIP",
  },
  {
    id: "L13-S50",
    caption: "Orphaned Assets LLC v. Hexhaven",
    era: ERA,
    year: 2237,
    summary:
      "Orphaned Assets says it bought Hexhaven's honeycomb art in a studio fire-sale — but the assignment was never signed or recorded, and the original studio still holds title.",
    works: {
      original: { title: "Hexhaven tiles", kind: "code", caption: "Art with an unrecorded, unsigned 'sale'", year: 2235 },
      accused: { title: "Hexhaven build", kind: "code", caption: "The studio's own shipped game", year: 2237 },
    },
    factors: F.infringing,
    registration: reg("Hexhaven", "PA-9-235-556", 2235),
    claim: { text: "Orphaned Assets waves a bill of sale — but with no signed, recorded assignment the chain of title is broken and it owns nothing to enforce." },
    ...dismiss,
    ownershipValid: false,
    controllingPrecedentId: "R-OWNERSHIP",
  },
];

const boss: Case = {
  id: "L13-BOSS",
  decisiveFactorKeys: ["amount.substantial", "amount.heart"],
  caption: "Tetris Holding v. Xio Interactive",
  era: ERA,
  year: 2237,
  summary:
    "A mobile studio shipped a falling-block puzzler with its own hand-written code — but copied the well's exact dimensions, the seven signature piece shapes, their colors, the ghost preview, and the whole on-screen presentation. It insists it only borrowed the rules.",
  works: {
    original: { title: "The Falling-Blocks Classic", kind: "code", caption: "Iconic piece shapes, colors, and playfield", year: 2233 },
    accused: { title: "Mino", kind: "code", caption: "Original code, but the identical look", year: 2237 },
  },
  factors: F.infringing,
  ...clean,
  registration: reg("Tetris Holding, LLC", "PA-9-233-004", 2233),
  claim: {
    text: "The clone argues a game is only rules, and rules are free ideas — but it reproduced the exact shapes, colors, playfield, and presentation, which are expression, not rules.",
    citedPrecedentId: "baker-selden",
    citedCorrectly: false,
  },
  baselineRuling: "DISMISS",
  flips: [{ precedentId: "tetris-xio", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  controllingPrecedentId: "tetris-xio",
  isBoss: true,
  epilogue: {
    realCase: "Tetris Holding, LLC v. Xio Interactive, Inc. (2012)",
    text: "Xio studied Tetris carefully, wrote entirely original code, and believed that copying only the 'rules' kept it safe. The court disagreed: while game rules and mechanics are unprotectable ideas, Xio had copied Tetris's protectable expression — the piece designs, the playfield dimensions, the colors, the whole look and feel. Summary judgment for Tetris. The case drew the clearest line yet between the game you may clone and the look you may not.",
  },
};

const level: Level = {
  id: "L13",
  title: "The Game-Look Rule",
  era: ERA,
  workingPrecedentId: "tetris-xio",
  canonizes: "tetris-xio",
  synopses,
  boss,
};

const master: MasterModule = {
  chronoIndex: 7,
  precedent,
  level,
};

export default master;
