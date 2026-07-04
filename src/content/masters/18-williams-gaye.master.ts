/**
 * MASTER — Williams v. Gaye ("Blurred Lines", 2018) · The Feel Rule.
 *
 * Doctrine taught: copying the overall "feel," groove, and constellation of
 * expressive elements of a song can be substantial similarity and infringe — even
 * without a note-for-note copy. But shared genre conventions alone (scènes à faire)
 * are stock building blocks, not protectable expression.
 *
 * Skeleton design (docs/CASE_FACTORY.md §5):
 *  - ON-DOCTRINE flips read DISMISS at baseline — the naive "it's just a similar
 *    vibe, nothing was actually copied" call — then flip to INFRINGES once The Feel
 *    Rule (`williams-gaye`) is in force.
 *  - COUNTER-EXAMPLES share only unprotectable genre conventions: `copyrightable:
 *    false`, a threshold DISMISS the working rule never reaches.
 *  - THRESHOLD DISTRACTORS rotate the six DISMISS gates.
 *
 * Every case references only baseline grammar, the six built-in bosses, and
 * `williams-gaye`, so the pool grades correctly whether or not sibling masters are
 * present (the registry appends masters by `chronoIndex`).
 */

import type { Case, Level, MasterModule, Precedent } from "../authoring";
import { clean, F, reg } from "../authoring";

// ---------------------------------------------------------------------------
// The Rulebook page this level canonizes.
// ---------------------------------------------------------------------------
const precedent: Precedent = {
  id: "williams-gaye",
  title: "The Feel Rule",
  era: "2010s",
  baseline: false,
  plainText:
    "Copying the overall feel of a song — its groove and the distinctive constellation of expressive elements that make it recognizable — can infringe even without a note-for-note match. Shared genre conventions alone are not protected, but the particular way a work selects and arranges them is. INFRINGES.",
  authenticText:
    "A musical composition may be infringed by copying the original selection and arrangement of individually unprotectable elements that together create a substantially similar overall feel. Stock elements common to a genre (scènes à faire) remain free for all; protection reaches only the distinctive way a work combines them.",
  realCase: 'Williams v. Gaye ("Blurred Lines", 2018)',
  year: 2018,
  realQuote:
    "The majority allows the Gayes to accomplish what no one has before: copyright a musical style. — Nguyen, J., dissenting",
};

// ---------------------------------------------------------------------------
// Skeleton helpers for the two dominant shapes in this pool.
// ---------------------------------------------------------------------------

/** ON-DOCTRINE: baseline DISMISS ("just a vibe") flips to INFRINGES under The Feel Rule. */
const feelFlip = {
  controllingPrecedentId: "williams-gaye",
  baselineRuling: "DISMISS" as const,
  flips: [{ precedentId: "williams-gaye", ruling: "INFRINGES" as const }],
  intendedRuling: "INFRINGES" as const,
};

/** COUNTER-EXAMPLE: only stock genre conventions were shared → threshold DISMISS. */
const scenesAFaire = {
  copyrightable: false,
  inPublicDomain: false,
  ownershipValid: true,
  accusedPredatesOriginal: false,
  wrongBodyOfLaw: false,
  baselineRuling: "DISMISS" as const,
  intendedRuling: "DISMISS" as const,
} as const;

const synopses: Case[] = [
  // =========================================================================
  // ON-DOCTRINE FLIPS — a distinctive feel / constellation of elements copied.
  // =========================================================================
  {
    id: "L18-S1",
    caption: "Marlowe Estate v. VibeSnatch",
    era: "2010s",
    year: 2239,
    summary:
      "A chart hit rebuilds a soul classic's loping bassline, cowbell pulse, and falsetto ad-libs — different notes, unmistakably the same record. VibeSnatch says it only borrowed a 'mood.'",
    works: {
      original: { title: "'Give It Up Tonight'", kind: "album", caption: "A soul standard, registered 2218", year: 2218 },
      accused: { title: "'Faded Lines'", kind: "album", caption: "Same groove, new melody", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Marlowe Estate", "SR-2-218-441", 2218),
    claim: { text: "The estate says the hit copied the whole feel — bass, cowbell, falsetto, party-chatter — not one line of melody. VibeSnatch calls it 'just a vibe you can't own.'" },
    decisiveFactorKeys: ["amount.substantial", "market.substitutes"],
    ...feelFlip,
  },
  {
    id: "L18-S2",
    caption: "Delacroix Estate v. GrooveGrab",
    era: "2010s",
    year: 2239,
    summary:
      "GrooveGrab's dance single reproduces a disco anthem's four-on-the-floor pulse, string swells, and hi-hat pattern in the exact same arrangement — the constellation, not just the beat.",
    works: {
      original: { title: "'Midnight Fever'", kind: "album", caption: "Disco anthem, registered 2216", year: 2216 },
      accused: { title: "'Neon Fever'", kind: "album", caption: "The same arrangement, re-dressed", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Delacroix Estate", "SR-2-216-903", 2216),
    claim: { text: "The estate says every distinctive layer was rebuilt in the same combination. GrooveGrab insists disco is a genre nobody owns." },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S3",
    caption: "Sunfield Music v. NeonVault",
    era: "2010s",
    year: 2239,
    summary:
      "NeonVault's synthpop track lifts the original's arpeggio shape, tempo, and clipped vocal cadence together — a recognizable fingerprint rather than any single copied phrase.",
    works: {
      original: { title: "'Glass Cities'", kind: "album", caption: "Synthpop hit, registered 2224", year: 2224 },
      accused: { title: "'Glass Skies'", kind: "album", caption: "Same fingerprint, different words", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Sunfield Music", "PA-2-224-118", 2224),
    claim: { text: "Sunfield points to the arpeggio, tempo, and vocal phrasing all arriving together. NeonVault says those are 'just synth textures.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S4",
    caption: "Ambrose Horns Estate v. FauxFunk",
    era: "2010s",
    year: 2239,
    summary:
      "FauxFunk's single copies a funk record's horn-stab hits, wah-guitar scratch, and hand-clap layer in the same interlocking pattern that made the original famous.",
    works: {
      original: { title: "'Hot Sauce Strut'", kind: "album", caption: "Funk cut, registered 2219", year: 2219 },
      accused: { title: "'Extra Sauce'", kind: "album", caption: "The same strut, re-tracked", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Ambrose Estate", "SR-2-219-770", 2219),
    claim: { text: "The estate says the horn stabs, wah, and claps recur in the exact interlock. FauxFunk answers that 'funk is a feeling.'" },
    decisiveFactorKeys: ["amount.substantial", "market.substitutes"],
    ...feelFlip,
  },
  {
    id: "L18-S5",
    caption: "Rondo Estate v. LoopLift Collective",
    era: "2010s",
    year: 2239,
    summary:
      "The original's signature was its live-room texture: percussion, murmured party chatter, and an open cowbell. LoopLift rebuilt all three into a new song to summon the same room.",
    works: {
      original: { title: "'House Party'", kind: "album", caption: "Groove classic, registered 2217", year: 2217 },
      accused: { title: "'Block Party'", kind: "album", caption: "The same room, rebuilt", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Rondo Estate", "SR-2-217-556", 2217),
    claim: { text: "The estate says LoopLift recreated the party-room texture note by texture. LoopLift calls background chatter 'an idea, not a work.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S6",
    caption: "Velvet Roi Records v. SlowJam Syndicate",
    era: "2010s",
    year: 2239,
    summary:
      "A quiet-storm slow jam's exact combination of tempo, chord voicings, and breathy vocal delivery is reassembled by SlowJam Syndicate under a new title.",
    works: {
      original: { title: "'Candlelight'", kind: "album", caption: "Quiet-storm ballad, registered 2222", year: 2222 },
      accused: { title: "'Lamplight'", kind: "album", caption: "Same combination, new lyric", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Velvet Roi Records", "SR-2-222-118", 2222),
    claim: { text: "Velvet Roi says the voicings, tempo, and vocal breathiness were copied as a set. The Syndicate says 'all slow jams sound like that.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S7",
    caption: "Isla Sol v. DembowDupe",
    era: "2010s",
    year: 2239,
    summary:
      "DembowDupe pairs the original's specific melodic hook with its exact percussion and vocal-chop arrangement — a recognizable whole, not the shared dembow alone.",
    works: {
      original: { title: "'Verano'", kind: "album", caption: "Reggaeton hit, registered 2226", year: 2226 },
      accused: { title: "'Verano Dos'", kind: "album", caption: "The same whole, renamed", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Isla Sol", "SR-2-226-909", 2226),
    claim: { text: "Isla Sol says the hook and arrangement were taken together, not just the genre rhythm. DembowDupe hides behind the shared beat." },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S8",
    caption: "Trapline Estate v. AdLib Bandits",
    era: "2010s",
    year: 2239,
    summary:
      "The AdLib Bandits copy a trap record's signature hi-hat roll pattern, 808 slide, and the artist's distinctive ad-lib cadence — the fingerprint that made it a hit.",
    works: {
      original: { title: "'Cold Count'", kind: "album", caption: "Trap single, registered 2230", year: 2230 },
      accused: { title: "'Cold Cash'", kind: "album", caption: "Same fingerprint, new bars", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Trapline Estate", "SR-2-230-441", 2230),
    claim: { text: "The estate says the hats, the 808 slide, and the ad-lib rhythm arrive together as one recognizable feel. The Bandits call it 'standard trap.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S9",
    caption: "Motortown Music v. Backbeat Bootleggers",
    era: "2010s",
    year: 2239,
    summary:
      "A Motown-style hit's backbeat, tambourine placement, and call-and-response vocal structure are reassembled wholesale to chase the same nostalgic feel.",
    works: {
      original: { title: "'Sugar Street'", kind: "album", caption: "Soul-pop classic, registered 2214", year: 2214 },
      accused: { title: "'Honey Street'", kind: "album", caption: "The same feel, re-cut", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Motortown Music", "SR-2-214-330", 2214),
    claim: { text: "Motortown says the backbeat, tambourine, and call-and-response were lifted as an arrangement. The Bootleggers claim it's 'just that era's sound.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S10",
    caption: "Coastline Estate v. Smooth Operators Ltd.",
    era: "2010s",
    year: 2239,
    summary:
      "A yacht-rock staple's glassy production, chord pads, and laid-back vocal phrasing are reconstructed together by Smooth Operators for a soundalike single.",
    works: {
      original: { title: "'Harbor Lights'", kind: "album", caption: "Soft-rock hit, registered 2221", year: 2221 },
      accused: { title: "'Marina Lights'", kind: "album", caption: "The same glassy feel", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Coastline Estate", "SR-2-221-118", 2221),
    claim: { text: "Coastline says the production, pads, and phrasing were copied as a package. Smooth Operators say 'smooth is a category, not a song.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S11",
    caption: "Reverend Hart Estate v. ChoirCopy",
    era: "2010s",
    year: 2239,
    summary:
      "ChoirCopy rebuilds a gospel-soul record's organ voicing, hand-clap groove, and choir arrangement in the same layered order under a new title.",
    works: {
      original: { title: "'Rise Up Singing'", kind: "album", caption: "Gospel-soul cut, registered 2215", year: 2215 },
      accused: { title: "'Stand Up Singing'", kind: "album", caption: "Same arrangement, new words", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Reverend Hart Estate", "SR-2-215-772", 2215),
    claim: { text: "The estate says the organ, claps, and choir stack were copied as one arrangement. ChoirCopy insists gospel voicings are 'traditional.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S12",
    caption: "Clavinet Estate v. WahWah Works",
    era: "2010s",
    year: 2239,
    summary:
      "The distinctive interplay of a funk record's clavinet riff, wah guitar, and syncopated bass is reproduced together by WahWah Works — the recognizable machine, not one part.",
    works: {
      original: { title: "'Grease Trap'", kind: "album", caption: "Funk instrumental, registered 2220", year: 2220 },
      accused: { title: "'Grease Fire'", kind: "album", caption: "The same machine, restarted", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Clavinet Estate", "SR-2-220-118", 2220),
    claim: { text: "The estate says the clavinet, wah, and bass lock together exactly as in the original. WahWah Works calls each part 'a common funk tool.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S13",
    caption: "Praia Songs v. BossaBiters",
    era: "2010s",
    year: 2239,
    summary:
      "A bossa nova classic's guitar-comping pattern, whispered vocal tone, and gentle brush percussion are reassembled together by BossaBiters for a near-clone.",
    works: {
      original: { title: "'Quiet Tide'", kind: "album", caption: "Bossa nova standard, registered 2213", year: 2213 },
      accused: { title: "'Soft Tide'", kind: "album", caption: "The same feel, re-voiced", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Praia Songs", "SR-2-213-441", 2213),
    claim: { text: "Praia says the comping, whisper, and brushes were taken as a whole. BossaBiters say bossa nova 'has a required sound.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S14",
    caption: "SwingKid Estate v. NewJack Knockoffs",
    era: "2010s",
    year: 2239,
    summary:
      "NewJack Knockoffs rebuild a new-jack-swing hit's swung drum programming, stab chords, and vocal-run style in the same combination.",
    works: {
      original: { title: "'City Swing'", kind: "album", caption: "New jack swing hit, registered 2223", year: 2223 },
      accused: { title: "'City Sway'", kind: "album", caption: "Same combination, renamed", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("SwingKid Estate", "SR-2-223-660", 2223),
    claim: { text: "The estate says the swung drums, stabs, and vocal runs were copied together. NewJack Knockoffs call it 'a period style.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S15",
    caption: "BoomBap Estate v. CrateThief Co.",
    era: "2010s",
    year: 2239,
    summary:
      "CrateThief interpolates a boom-bap classic's dusty loop feel, snare tone, and bass bounce into a new beat — the recognizable texture rebuilt, not the sample itself.",
    works: {
      original: { title: "'Corner Store'", kind: "album", caption: "Boom-bap cut, registered 2225", year: 2225 },
      accused: { title: "'Corner Shop'", kind: "album", caption: "The same texture, re-played", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("BoomBap Estate", "SR-2-225-118", 2225),
    claim: { text: "The estate says the loop feel, snare, and bounce were rebuilt as one texture. CrateThief says 'that's just how boom-bap sounds.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S16",
    caption: "Warehouse Estate v. FourFloor Fakers",
    era: "2010s",
    year: 2239,
    summary:
      "Beyond the shared kick, the Fakers copied a house anthem's specific vocal hook, filter sweep, and breakdown structure — the distinctive whole that made it a floor-filler.",
    works: {
      original: { title: "'All Night Long'", kind: "album", caption: "House anthem, registered 2227", year: 2227 },
      accused: { title: "'All Night Through'", kind: "album", caption: "The same whole, re-sung", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Warehouse Estate", "SR-2-227-441", 2227),
    claim: { text: "The estate stresses the vocal hook, sweep, and breakdown together — not the genre kick. The Fakers point only at 'a standard house beat.'" },
    decisiveFactorKeys: ["amount.substantial", "market.substitutes"],
    ...feelFlip,
  },
  {
    id: "L18-S17",
    caption: "Dusty Roads Music v. Shuffle Snatchers",
    era: "2010s",
    year: 2239,
    summary:
      "A country-pop hit's shuffle groove, pedal-steel phrasing, and confessional vocal cadence are reassembled together by Shuffle Snatchers for a soundalike.",
    works: {
      original: { title: "'Gravel & Gold'", kind: "album", caption: "Country-pop hit, registered 2228", year: 2228 },
      accused: { title: "'Dust & Gold'", kind: "album", caption: "The same cadence, re-cut", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Dusty Roads Music", "SR-2-228-118", 2228),
    claim: { text: "Dusty Roads says the shuffle, steel, and cadence were lifted together. Shuffle Snatchers call it 'the sound of the genre.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S18",
    caption: "Aurelio Score Group v. TrailerTone Media",
    era: "2010s",
    year: 2239,
    summary:
      "A film composer's swelling brass motif, ostinato, and choral build are reconstructed together by TrailerTone for an ad campaign — the cue's whole feel, re-scored to dodge a license.",
    works: {
      original: { title: "'Ascension' (main theme)", kind: "film", caption: "Film cue, registered 2229", year: 2229 },
      accused: { title: "'Rise' (trailer cue)", kind: "film", caption: "The same build, re-scored", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Aurelio Score Group", "PA-2-229-771", 2229),
    claim: { text: "Aurelio says the brass motif, ostinato, and choir build were rebuilt as one cue. TrailerTone says 'epic trailer music all sounds alike.'" },
    decisiveFactorKeys: ["amount.substantial", "market.substitutes"],
    ...feelFlip,
  },
  {
    id: "L18-S19",
    caption: "Bedroom Tapes Estate v. LoFi Loafers",
    era: "2010s",
    year: 2239,
    summary:
      "A lo-fi bedroom-pop track's hazy tape hiss, muffled drum feel, and detuned vocal are recreated together by the LoFi Loafers under a new title.",
    works: {
      original: { title: "'Blanket Fort'", kind: "album", caption: "Lo-fi bedroom pop, registered 2231", year: 2231 },
      accused: { title: "'Pillow Fort'", kind: "album", caption: "The same haze, remade", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Bedroom Tapes Estate", "SR-2-231-118", 2231),
    claim: { text: "The estate says the hiss, muffled drums, and detune were copied as one aesthetic whole. The Loafers say 'lo-fi is a filter, not a song.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S20",
    caption: "Lagos Sound Estate v. Polyrhythm Pirates",
    era: "2010s",
    year: 2239,
    summary:
      "An afrobeat classic's interlocking polyrhythm, horn line, and chant hook are rebuilt in the same layered combination by the Polyrhythm Pirates.",
    works: {
      original: { title: "'Market Day'", kind: "album", caption: "Afrobeat cut, registered 2212", year: 2212 },
      accused: { title: "'Market Night'", kind: "album", caption: "The same layers, re-stacked", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Lagos Sound Estate", "SR-2-212-909", 2212),
    claim: { text: "The estate says the polyrhythm, horns, and chant were copied as a combination. The Pirates call each element 'a traditional building block.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S21",
    caption: "Breaker Bay Music v. ReverbRustlers",
    era: "2010s",
    year: 2239,
    summary:
      "A surf-rock instrumental's drenched reverb tone, tremolo picking, and tom-heavy beat are reassembled together by the ReverbRustlers for a near-identical feel.",
    works: {
      original: { title: "'Tidal Run'", kind: "album", caption: "Surf-rock instrumental, registered 2211", year: 2211 },
      accused: { title: "'Riptide Run'", kind: "album", caption: "The same drench, re-tracked", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Breaker Bay Music", "SR-2-211-441", 2211),
    claim: { text: "Breaker Bay says the reverb, tremolo, and toms were lifted together. The ReverbRustlers say 'surf rock has one sound.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S22",
    caption: "Harmonics Estate v. StackSwipers",
    era: "2010s",
    year: 2239,
    summary:
      "A doo-wop record's specific vocal-harmony stack, bass-singer line, and finger-snap groove are recreated together — the distinctive arrangement, beyond the stock progression.",
    works: {
      original: { title: "'Moonlit Avenue'", kind: "album", caption: "Doo-wop classic, registered 2210", year: 2210 },
      accused: { title: "'Starlit Avenue'", kind: "album", caption: "The same stack, re-sung", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Harmonics Estate", "SR-2-210-118", 2210),
    claim: { text: "The estate says the harmony stack, bass line, and snaps were copied as one arrangement. StackSwipers point only to 'the standard doo-wop chords.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S23",
    caption: "Upstroke Estate v. SkaScammers",
    era: "2010s",
    year: 2239,
    summary:
      "A ska hit's upstroke guitar, horn-line arrangement, and walking bass are rebuilt in the same interlocking pattern by the SkaScammers.",
    works: {
      original: { title: "'Skank Street'", kind: "album", caption: "Ska hit, registered 2219", year: 2219 },
      accused: { title: "'Skank Alley'", kind: "album", caption: "The same interlock, renamed", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Upstroke Estate", "SR-2-219-552", 2219),
    claim: { text: "The estate says the upstroke, horns, and bass line recur as one pattern. The SkaScammers call the upstroke 'a genre requirement.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S24",
    caption: "Retrograde Estate v. SynthwaveSwindle",
    era: "2010s",
    year: 2239,
    summary:
      "A synthwave track's gated-reverb drums, neon lead tone, and arpeggiated bass are reconstructed together by SynthwaveSwindle to summon the same nostalgic wash.",
    works: {
      original: { title: "'Chrome Sunset'", kind: "album", caption: "Synthwave cut, registered 2232", year: 2232 },
      accused: { title: "'Chrome Dawn'", kind: "album", caption: "The same wash, rebuilt", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Retrograde Estate", "SR-2-232-118", 2232),
    claim: { text: "The estate says the gated drums, lead, and arp bass were copied as a set. SynthwaveSwindle say the whole genre 'is nostalgia by design.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S25",
    caption: "Delta Roan Estate v. RiffRustlers",
    era: "2010s",
    year: 2239,
    summary:
      "A blues-rock anthem's swaggering riff, shuffle feel, and gravel-vocal delivery are reassembled together by the RiffRustlers under a new title.",
    works: {
      original: { title: "'Backroad Boogie'", kind: "album", caption: "Blues-rock anthem, registered 2216", year: 2216 },
      accused: { title: "'Backroad Bounce'", kind: "album", caption: "The same swagger, re-cut", year: 2238 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Delta Roan Estate", "SR-2-216-447", 2216),
    claim: { text: "The estate says the riff, shuffle, and vocal grit were copied as a whole. The RiffRustlers say 'that's just blues rock.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S26",
    caption: "Jingletown Music v. Adjacent Audio",
    era: "2010s",
    year: 2239,
    summary:
      "Adjacent Audio's ad spot rebuilds a rival campaign's five-note jingle feel — its cadence, instrumentation, and vocal lilt — closely enough to ride its familiarity, without licensing it.",
    works: {
      original: { title: "'The Snacktime Jingle'", kind: "album", caption: "Registered jingle, 2233", year: 2233 },
      accused: { title: "'The Munchtime Jingle'", kind: "album", caption: "The same feel, re-recorded", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Jingletown Music", "PA-2-233-118", 2233),
    claim: { text: "Jingletown says the cadence, instruments, and lilt were rebuilt as one recognizable jingle. Adjacent Audio calls a jingle 'too short to own a feel.'" },
    decisiveFactorKeys: ["amount.substantial", "market.substitutes"],
    ...feelFlip,
  },
  {
    id: "L18-S27",
    caption: "Skylark Estate v. BuildBiters",
    era: "2010s",
    year: 2239,
    summary:
      "A power ballad's quiet-to-huge build, chord climb, and vocal-run climax are reconstructed together by BuildBiters — the dramatic architecture, rebuilt beat for beat.",
    works: {
      original: { title: "'Hold the Sky'", kind: "album", caption: "Power ballad, registered 2224", year: 2224 },
      accused: { title: "'Hold the Storm'", kind: "album", caption: "The same architecture, re-sung", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Skylark Estate", "SR-2-224-990", 2224),
    claim: { text: "The estate says the build, chord climb, and vocal runs were copied as one structure. BuildBiters say 'every big ballad does that.'" },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },

  // =========================================================================
  // MIS-CITATION FLIPS — a litigant cites a real rule that doesn't control.
  // Still INFRINGES under The Feel Rule.
  // =========================================================================
  {
    id: "L18-S28",
    caption: "Otis Vane Estate v. FactFinch Records",
    era: "2010s",
    year: 2239,
    summary:
      "FactFinch's single copies a soul record's whole groove, then argues a groove is an unprotectable 'fact' anyone may reuse — citing The Facts Rule.",
    works: {
      original: { title: "'Slow Burn'", kind: "album", caption: "Soul groove, registered 2218", year: 2218 },
      accused: { title: "'Low Burn'", kind: "album", caption: "The same groove, re-cut", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Otis Vane Estate", "SR-2-218-773", 2218),
    claim: {
      text: "FactFinch says a groove is a 'fact' free for all under the Facts Rule. But a distinctive, arranged groove is expression — not a discovered fact — so the mis-citation does not save it.",
      citedPrecedentId: "feist-rural",
      citedCorrectly: false,
    },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S29",
    caption: "Groovewright Estate v. MethodMimic",
    era: "2010s",
    year: 2239,
    summary:
      "MethodMimic rebuilds a funk record's entire feel, then claims a groove is a 'method' of making people dance — an unprotectable idea under The Expression Rule.",
    works: {
      original: { title: "'Turn It Up'", kind: "album", caption: "Funk cut, registered 2220", year: 2220 },
      accused: { title: "'Crank It Up'", kind: "album", caption: "The same feel, rebuilt", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Groovewright Estate", "SR-2-220-661", 2220),
    claim: {
      text: "MethodMimic cites The Expression Rule, calling the groove an unprotectable 'method.' But the case copied a specific arrangement of expressive elements, not a bare idea — the citation misfires.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: false,
    },
    decisiveFactorKeys: ["amount.substantial"],
    ...feelFlip,
  },
  {
    id: "L18-S30",
    caption: "Sable Estate v. HomageHustlers",
    era: "2010s",
    year: 2239,
    summary:
      "The HomageHustlers copy a disco classic's whole feel and call it a transformative 'parody of the era,' citing The Parody Rule — but they mock nothing and comment on nothing.",
    works: {
      original: { title: "'Studio 45'", kind: "album", caption: "Disco classic, registered 2217", year: 2217 },
      accused: { title: "'Studio 88'", kind: "album", caption: "The same feel, straight-faced", year: 2239 },
    },
    factors: { ...F.infringing, purpose: { commercial: true, transformative: false } },
    ...clean,
    registration: reg("Sable Estate", "SR-2-217-118", 2217),
    claim: {
      text: "The Hustlers cite The Parody Rule, calling their soundalike a transformative homage. But it neither targets nor comments on the original — it just reuses the feel, so the parody defense fails.",
      citedPrecedentId: "campbell-acuff",
      citedCorrectly: false,
    },
    decisiveFactorKeys: ["purpose.transformative", "amount.substantial"],
    ...feelFlip,
  },

  // =========================================================================
  // COUNTER-EXAMPLES — only stock genre conventions shared (scènes à faire).
  // Unprotectable building blocks → threshold DISMISS.
  // =========================================================================
  {
    id: "L18-S31",
    caption: "GenreGuild v. TwelveBar Traders",
    era: "2010s",
    year: 2239,
    summary:
      "Two blues songs share nothing but the standard 12-bar blues progression — a public building block older than either writer. The rest of each song is entirely different.",
    works: {
      original: { title: "'Rainy Monday'", kind: "album", caption: "Blues tune, registered 2223", year: 2223 },
      accused: { title: "'Stormy Tuesday'", kind: "album", caption: "Different melody, same 12 bars", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("GenreGuild", "SR-2-223-118", 2223),
    claim: { text: "GenreGuild says any 12-bar blues copies its song. The 12-bar progression is stock genre grammar — unownable — so nothing protectable was taken." },
    controllingPrecedentId: "baker-selden",
  },
  {
    id: "L18-S32",
    caption: "PulseHaven v. FourFloor Freeworks",
    era: "2010s",
    year: 2239,
    summary:
      "Two EDM tracks share only a plain four-on-the-floor kick — the default pulse of dance music. Melody, hook, and arrangement are unrelated.",
    works: {
      original: { title: "'Liftoff'", kind: "album", caption: "EDM track, registered 2230", year: 2230 },
      accused: { title: "'Takeoff'", kind: "album", caption: "Same kick, different everything", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("PulseHaven", "SR-2-230-118", 2230),
    claim: { text: "PulseHaven says the shared kick pattern proves copying. A four-on-the-floor beat is the genre's basic pulse — a stock element, not protectable expression." },
    controllingPrecedentId: "baker-selden",
  },
  {
    id: "L18-S33",
    caption: "Prairie Notes v. TrainBeat Trio",
    era: "2010s",
    year: 2239,
    summary:
      "Two country songs share the I-IV-V progression and a boom-chick 'train beat' — the oldest conventions in the genre. Everything distinctive differs.",
    works: {
      original: { title: "'Whistle Stop'", kind: "album", caption: "Country tune, registered 2225", year: 2225 },
      accused: { title: "'Water Tower'", kind: "album", caption: "Same three chords, own song", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("Prairie Notes", "SR-2-225-118", 2225),
    claim: { text: "Prairie Notes says the shared chords and train beat are copying. Both are stock country conventions — scènes à faire that belong to no one." },
    controllingPrecedentId: "baker-selden",
  },
  {
    id: "L18-S34",
    caption: "BreakBeat Commons v. AmenAcolytes",
    era: "2010s",
    year: 2239,
    summary:
      "Two tracks share a ubiquitous public breakbeat used on thousands of records for decades. No melody, hook, or arrangement overlaps.",
    works: {
      original: { title: "'Jungle Room'", kind: "album", caption: "Breakbeat track, registered 2229", year: 2229 },
      accused: { title: "'Jungle Floor'", kind: "album", caption: "Same stock break, new song", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("BreakBeat Commons", "SR-2-229-118", 2229),
    claim: { text: "BreakBeat Commons claims the shared break is its property. That drum break is a universal genre staple — a stock element, not original expression." },
    controllingPrecedentId: "baker-selden",
  },
  {
    id: "L18-S35",
    caption: "Lullaby Lane v. Turnaround Tunes",
    era: "2010s",
    year: 2239,
    summary:
      "Two ballads share only a ii-V-I turnaround — the most common cadence in Western songwriting. The melodies and lyrics are wholly distinct.",
    works: {
      original: { title: "'Come Morning'", kind: "album", caption: "Jazz ballad, registered 2226", year: 2226 },
      accused: { title: "'By Morning'", kind: "album", caption: "Same turnaround, own melody", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("Lullaby Lane", "SR-2-226-118", 2226),
    claim: { text: "Lullaby Lane says the shared cadence is theft. A ii-V-I turnaround is elementary harmonic grammar — unprotectable, so the claim collapses." },
    controllingPrecedentId: "baker-selden",
  },
  {
    id: "L18-S36",
    caption: "OneDrop Estate v. Riddim Regulars",
    era: "2010s",
    year: 2239,
    summary:
      "Two reggae songs share the one-drop drum rhythm and offbeat skank — the defining conventions of the genre. Nothing else is alike.",
    works: {
      original: { title: "'Cool Runnings'", kind: "album", caption: "Reggae tune, registered 2221", year: 2221 },
      accused: { title: "'Cool Waters'", kind: "album", caption: "Same one-drop, different song", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("OneDrop Estate", "SR-2-221-118", 2221),
    claim: { text: "The estate says the shared one-drop rhythm proves copying. The one-drop and offbeat skank are the genre's stock grammar — scènes à faire." },
    controllingPrecedentId: "baker-selden",
  },
  {
    id: "L18-S37",
    caption: "AxisChord Music v. FourChord Fellows",
    era: "2010s",
    year: 2239,
    summary:
      "Two pop songs share the I-V-vi-IV 'four chords' heard on countless hits. The Fellows point out the progression is a genre staple — and cite The Expression Rule correctly.",
    works: {
      original: { title: "'Anthem'", kind: "album", caption: "Pop hit, registered 2231", year: 2231 },
      accused: { title: "'Chorus'", kind: "album", caption: "Same four chords, own melody", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("AxisChord Music", "PA-2-231-118", 2231),
    claim: {
      text: "AxisChord says the four-chord loop is its property. The Fellows correctly cite The Expression Rule: a stock progression is an unprotectable building block, so no protectable expression was copied.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: true,
    },
    controllingPrecedentId: "baker-selden",
  },
  {
    id: "L18-S38",
    caption: "MinorKey Music v. Moody Makers",
    era: "2010s",
    year: 2239,
    summary:
      "Two songs share only a minor key, a slow tempo, and a rain sound effect — generic mood ingredients. The Makers rightly cite The Expression Rule.",
    works: {
      original: { title: "'Grey Weather'", kind: "album", caption: "Downtempo tune, registered 2228", year: 2228 },
      accused: { title: "'Grey Skies'", kind: "album", caption: "Same mood tools, own song", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("MinorKey Music", "SR-2-228-441", 2228),
    claim: {
      text: "MinorKey says a sad, slow, rainy feel is its own. The Makers correctly cite The Expression Rule: a key, a tempo, and a weather sample are stock ingredients — an idea, not protectable expression.",
      citedPrecedentId: "baker-selden",
      citedCorrectly: true,
    },
    controllingPrecedentId: "baker-selden",
  },
  {
    // Contrast pair with L18-S1: same original work + registrant, opposite stamp.
    // In S1 the Marlowe Estate legitimately wins (the whole feel was copied); here
    // it over-reaches on a stock progression alone and loses.
    id: "L18-S39",
    caption: "Marlowe Estate v. StockSoul Revue",
    era: "2010s",
    year: 2239,
    summary:
      "The Marlowe Estate is back — now accusing a band whose song shares only the plain 12-bar soul progression of 'Give It Up Tonight,' none of its groove, cowbell, or arrangement.",
    works: {
      original: { title: "'Give It Up Tonight'", kind: "album", caption: "The soul standard, registered 2218", year: 2218 },
      accused: { title: "'Uptown Soul'", kind: "album", caption: "Same stock progression, own song", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("Marlowe Estate", "SR-2-218-441", 2218),
    claim: { text: "Having won once, the estate now says any soul song in that progression is theirs. But a 12-bar soul progression is stock genre grammar — unprotectable — so this second claim fails." },
    controllingPrecedentId: "baker-selden",
  },
  {
    id: "L18-S40",
    caption: "Cadence Commons v. StockStep",
    era: "2010s",
    year: 2239,
    summary:
      "Two jazz tunes share only a walking-bass swing feel and a standard turnaround — the ordinary vocabulary of the idiom. Nothing distinctive overlaps.",
    works: {
      original: { title: "'Late Set'", kind: "album", caption: "Jazz standard, registered 2215", year: 2215 },
      accused: { title: "'First Set'", kind: "album", caption: "Same swing feel, own head", year: 2239 },
    },
    factors: F.facts,
    ...scenesAFaire,
    registration: reg("Cadence Commons", "SR-2-215-118", 2215),
    claim: { text: "Cadence Commons says the swing feel is copying. A walking bass and standard turnaround are the idiom's stock vocabulary — scènes à faire, not expression." },
    controllingPrecedentId: "baker-selden",
  },

  // =========================================================================
  // THRESHOLD DISTRACTORS — rotate the six DISMISS gates. Read, don't pattern-match.
  // =========================================================================
  // -- The Clock Rule: expired term (public domain) --
  {
    id: "L18-S41",
    caption: "Ancient Airs Trust v. RevivalRecords",
    era: "2010s",
    year: 2239,
    summary:
      "The Trust sues over a folk melody first published centuries ago. However distinctive its feel, the term ran out long before Life + 500 years could matter — the tune is public domain.",
    works: {
      original: { title: "'The Old Reel'", kind: "album", caption: "Folk tune, published c. 1700", year: 1700 },
      accused: { title: "'The New Reel'", kind: "album", caption: "A modern re-recording", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    claim: { text: "The Trust says RevivalRecords copied the old tune's feel. The melody entered the public domain centuries ago — free for anyone to use, feel and all." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L18-S42",
    caption: "Baroque Estate v. SampleSprings",
    era: "2010s",
    year: 2239,
    summary:
      "A revival label claims a modern hit copied the 'feel' of a baroque air it 'controls.' The composition is from the 1700s — public domain, ownable by no one.",
    works: {
      original: { title: "'Court Dance in D'", kind: "album", caption: "Baroque air, composed c. 1720", year: 1720 },
      accused: { title: "'Palace Pop'", kind: "album", caption: "A modern flip", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    inPublicDomain: true,
    claim: { text: "The estate insists it owns the baroque air's feel. A 1700s composition is deep in the public domain — there is no live copyright to infringe." },
    controllingPrecedentId: "R-TERM",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // -- The Seal Rule: forged / impossible registration --
  {
    id: "L18-S43",
    caption: "PhantomPress v. Honest Harmony",
    era: "2010s",
    year: 2239,
    summary:
      "PhantomPress waves a certificate to back its feel-copying claim, but the seal is forged and the registration number's format never existed.",
    works: {
      original: { title: "'Ghost Groove'", kind: "album", caption: "Track allegedly registered 2234", year: 2234 },
      accused: { title: "'Ghost Groove (flip)'", kind: "album", caption: "A soundalike, 2239", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("PhantomPress", "SR-9-XX-000-000", 2234, false),
    claim: { text: "PhantomPress produces a certificate to prove its rights — but the seal is forged and the number's format is impossible, so the claim is unsupported." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L18-S44",
    caption: "Counterfeit Catalog v. TrueTone Music",
    era: "2010s",
    year: 2239,
    summary:
      "A shell label claims a hit copied its record's feel, but its registration certificate is dated a year the Bureau was closed and carries an invalid seal.",
    works: {
      original: { title: "'Paper Trail'", kind: "album", caption: "Track allegedly registered 2235", year: 2235 },
      accused: { title: "'Paper Chase'", kind: "album", caption: "A soundalike, 2239", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    registration: reg("Counterfeit Catalog", "PA-0-000-000", 2235, false),
    claim: { text: "Counterfeit Catalog offers a certificate — but it is facially invalid, dated to a Bureau closure and stamped with a bad seal. The registration cannot support the claim." },
    controllingPrecedentId: "R-REGISTRATION",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // -- The Venue Rule: really a trademark complaint --
  {
    id: "L18-S45",
    caption: "BrandSound Co. v. Rival Radio",
    era: "2010s",
    year: 2239,
    summary:
      "BrandSound is furious a competitor's ad uses a sonic logo 'confusingly similar' to its trademarked audio mnemonic. The complaint is about brand confusion, not copying a creative work.",
    works: {
      original: { title: "The BrandSound Chime", kind: "logo", caption: "Trademarked audio mnemonic", year: 2233 },
      accused: { title: "The Rival Chime", kind: "logo", caption: "A similar-sounding brand cue", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("BrandSound Co.", "—", 2233),
    claim: { text: "BrandSound says the rival chime 'confuses our customers and dilutes our brand.' That is a trademark grievance — the wrong body of law for this Bureau." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L18-S46",
    caption: "Nova Crew v. Tribute Combo",
    era: "2010s",
    year: 2239,
    summary:
      "A band demands the Bureau stop a cover act from performing under a 'confusingly similar' name and logo. The dispute is over the band name and mark, not any song.",
    works: {
      original: { title: "The Nova Crew Mark", kind: "logo", caption: "Band name + stage logo", year: 2226 },
      accused: { title: "The Nova Kru Mark", kind: "logo", caption: "A near-identical band name", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    wrongBodyOfLaw: true,
    registration: reg("Nova Crew", "—", 2226),
    claim: { text: "The band says the tribute act 'steals our name and confuses our fans.' A dispute over a band name and logo is a trademark matter — not copyright." },
    controllingPrecedentId: "R-VENUE",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // -- The Ownership Rule: broken chain of title --
  {
    id: "L18-S47",
    caption: "Sessioneer Vale v. LabelLux",
    era: "2010s",
    year: 2239,
    summary:
      "Vale sues over a track's feel being copied — but she cut it as a work-for-hire and the certificate names LabelLux as owner. She has no standing to sue.",
    works: {
      original: { title: "'Velvet Hour'", kind: "album", caption: "Session cut, owned by LabelLux", year: 2230 },
      accused: { title: "'Velvet Night'", kind: "album", caption: "A soundalike, 2239", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("LabelLux", "SR-2-230-118", 2230),
    claim: { text: "Vale claims the feel of her track was copied — but she made it for hire and the copyright is LabelLux's. Without ownership she cannot bring the claim." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L18-S48",
    caption: "Ghostwriter Quinn v. HitFoundry",
    era: "2010s",
    year: 2239,
    summary:
      "Quinn says a hit copied his demo's feel, but he assigned all rights to HitFoundry years ago and never recorded a reversion. The chain of title runs away from him.",
    works: {
      original: { title: "'Paper Moon'", kind: "album", caption: "Demo, rights assigned to HitFoundry", year: 2229 },
      accused: { title: "'Paper Sun'", kind: "album", caption: "A soundalike, 2239", year: 2239 },
    },
    factors: F.infringing,
    ...clean,
    ownershipValid: false,
    registration: reg("HitFoundry", "SR-2-229-556", 2229),
    claim: { text: "Quinn insists the feel is his. But he assigned the copyright away and holds nothing to enforce — a broken chain of title defeats standing." },
    controllingPrecedentId: "R-OWNERSHIP",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  // -- The Independence Rule: accused predates the "original" --
  {
    id: "L18-S49",
    caption: "Latecomer Estate v. TrueOriginal Music",
    era: "2010s",
    year: 2239,
    summary:
      "The estate says TrueOriginal's song copies its record's feel — but TrueOriginal's track was released and registered years before the 'original.' Copying was impossible.",
    works: {
      original: { title: "'First Light'", kind: "album", caption: "Registered 2236", year: 2236 },
      accused: { title: "'Dawn Chorus'", kind: "album", caption: "Released and registered 2231", year: 2231 },
    },
    factors: F.infringing,
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Latecomer Estate", "SR-2-236-118", 2236),
    claim: { text: "The estate cries that TrueOriginal stole its feel — but TrueOriginal's song came first by five years. The accused work predates the 'original': independent creation." },
    controllingPrecedentId: "R-INDEPENDENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
  {
    id: "L18-S50",
    caption: "Copycat Claims Inc. v. FirstDraft Band",
    era: "2010s",
    year: 2239,
    summary:
      "Copycat Claims accuses FirstDraft of aping its feel, but FirstDraft's dated demo proves their song existed first. There was nothing yet to copy.",
    works: {
      original: { title: "'Second Wind'", kind: "album", caption: "Registered 2237", year: 2237 },
      accused: { title: "'Head Start'", kind: "album", caption: "Demo dated 2233", year: 2233 },
    },
    factors: F.infringing,
    ...clean,
    accusedPredatesOriginal: true,
    registration: reg("Copycat Claims Inc.", "SR-2-237-118", 2237),
    claim: { text: "Copycat Claims says FirstDraft copied its feel — but FirstDraft's demo is dated four years earlier. An accused work that came first cannot be a copy." },
    controllingPrecedentId: "R-INDEPENDENT",
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
  },
];

// ---------------------------------------------------------------------------
// The boss — the real landmark, lightly veiled; the epilogue names it.
// ---------------------------------------------------------------------------
const boss: Case = {
  id: "L18-BOSS",
  caption: "Estate of Gaye v. Williams & Thicke",
  era: "2010s",
  year: 2239,
  summary:
    "Two hitmakers produced a chart-topping single they admit was made to capture the 'vibe' of a beloved soul classic. They copied no melody — but the groove, the falsetto, the percussion, and the party-room texture all arrive together. The estate sues.",
  works: {
    original: { title: "'Got to Give It Up'", kind: "album", caption: "A soul classic, registered 2216", year: 2216 },
    accused: { title: "'Blurred Lines'", kind: "album", caption: "A hit chasing its feel", year: 2237 },
  },
  factors: F.infringing,
  ...clean,
  registration: reg("Estate of Gaye", "SR-2-216-001", 2216),
  claim: {
    text: "The producers argue they copied no notes — only a 'groove' and an 'era,' which nobody can own. The estate says the whole constellation of expressive elements was taken, and a distinctive feel can be substantial similarity.",
  },
  controllingPrecedentId: "williams-gaye",
  baselineRuling: "DISMISS",
  flips: [{ precedentId: "williams-gaye", ruling: "INFRINGES" }],
  intendedRuling: "INFRINGES",
  decisiveFactorKeys: ["amount.substantial", "market.substitutes"],
  isBoss: true,
  epilogue: {
    realCase: 'Williams v. Gaye ("Blurred Lines", 2018)',
    text: "A jury found that Pharrell Williams and Robin Thicke's 'Blurred Lines' infringed Marvin Gaye's 'Got to Give It Up' — not by copying any melody, but by recreating its feel and groove — and the Ninth Circuit upheld the $5.3M verdict. The dissent warned it let the Gayes 'copyright a musical style,' and songwriters have argued ever since that protecting a groove chills the way music has always borrowed and built.",
  },
};

const level: Level = {
  id: "L18",
  title: "The Feel Rule",
  era: "2010s",
  workingPrecedentId: "williams-gaye",
  canonizes: "williams-gaye",
  synopses,
  boss,
};

const master: MasterModule = {
  chronoIndex: 12,
  precedent,
  level,
};

export default master;
