/**
 * Master — The Sampling Rule (boss: Bridgeport Music v. Dimension Films, 2005).
 *
 * Doctrine: the Sixth Circuit's bright-line "get a license or do not sample" rule.
 * Any unauthorized digital sample of a SOUND RECORDING infringes — even a two-second
 * clip you'd swear was too small to matter. There is no de minimis defense for a master.
 *
 * The teaching flip: the naive read is FAIR_USE ("it's a trivial snippet, surely
 * de minimis") — so on-doctrine drills carry `baselineRuling:"FAIR_USE"` and flip to
 * INFRINGES the moment the Sampling Rule is active. The counter-example is a from-scratch
 * RE-PERFORMANCE / interpolation that copies no actual recording: nothing was sampled, so
 * the rule never fires and it stays FAIR_USE. Threshold distractors rotate all six DISMISS
 * gates — with a heavy dose of `accusedPredatesOriginal` (the "sampled" track that actually
 * predates the plaintiff's master).
 *
 * Recurring characters: crate-digging producer "Sir Snippet" and the label "FunkVault
 * Holdings" surface across the pool.
 *
 * Grounded solely in `case-studies/json/19-bridgeport-music-v-dimension-films.json`.
 */

import type { Case, Factors, MasterModule } from "../authoring";
import { clean, F, reg } from "../authoring";

// The naive "trivial snippet" read of an uncleared sample: commercial, a tiny take, no
// obvious market substitution. The four factors look like fair use — until the Sampling
// Rule makes the size irrelevant. (Chips are shown even though they don't decide.)
const SAMPLED: Factors = {
  purpose: { commercial: true, transformative: false },
  nature: { creative: true, unpublished: false },
  amount: { substantial: false, heart: false },
  market: { substitutes: false },
};

// ---- Skeleton builders (skeleton shared, prose per-case) ------------------------------

/** An uncleared sample: naive FAIR_USE that the Sampling Rule flips to INFRINGES. */
function onDoctrine(
  fields: Partial<Case> & Pick<Case, "id" | "caption" | "summary" | "works" | "registration" | "claim">,
): Case {
  return {
    era: "2000s",
    year: 2236,
    factors: SAMPLED,
    ...clean,
    decisiveFactorKeys: ["amount.substantial", "amount.heart"],
    controllingPrecedentId: "bridgeport-dimension",
    baselineRuling: "FAIR_USE",
    flips: [{ precedentId: "bridgeport-dimension", ruling: "INFRINGES" }],
    intendedRuling: "INFRINGES",
    ...fields,
  };
}

/** A from-scratch re-performance: no recording taken, so the rule never fires. FAIR_USE. */
function counterEx(
  fields: Partial<Case> & Pick<Case, "id" | "caption" | "summary" | "works" | "registration" | "claim">,
): Case {
  return {
    era: "2000s",
    year: 2236,
    factors: F.transformative,
    ...clean,
    decisiveFactorKeys: ["purpose.transformative"],
    baselineRuling: "FAIR_USE",
    intendedRuling: "FAIR_USE",
    ...fields,
  };
}

/** A threshold DISMISS: a gate predicate decides before the merits are ever reached. */
function threshold(
  fields: Partial<Case> & Pick<Case, "id" | "caption" | "summary" | "works" | "registration" | "claim">,
): Case {
  return {
    era: "2000s",
    year: 2236,
    factors: F.infringing,
    ...clean,
    baselineRuling: "DISMISS",
    intendedRuling: "DISMISS",
    ...fields,
  };
}

const master: MasterModule = {
  chronoIndex: 4,

  precedent: {
    id: "bridgeport-dimension",
    title: "The Sampling Rule",
    era: "2000s",
    baseline: false,
    plainText:
      "Any unauthorized use of a sound recording — even a two-second snippet you'd swear was too small to matter — infringes. There is no 'de minimis' defense for a master: get a license or do not sample. INFRINGES.",
    authenticText:
      "There is no de minimis exception for the digital sampling of a sound recording (17 U.S.C. §114(b)). A sound recording is protected against any physical taking of the actual master — however brief, pitched, or looped — as distinct from the underlying composition. The rule is bright-line: get a license or do not sample.",
    realCase: "Bridgeport Music v. Dimension Films (2005)",
    year: 2005,
    realQuote: "Get a license or do not sample. — Guy, J.",
  },

  level: {
    id: "L10",
    title: "The Sampling Rule",
    era: "2000s",
    workingPrecedentId: "bridgeport-dimension",
    canonizes: "bridgeport-dimension",

    synopses: [
      // =====================================================================
      // ON-DOCTRINE — uncleared samples of a master (FAIR_USE → INFRINGES). ~27
      // =====================================================================
      onDoctrine({
        id: "L10-S1",
        caption: "FunkVault Holdings v. LoopLifter",
        summary:
          "LoopLifter cut a two-second horn stab out of FunkVault's master, looped it under his hit, and shipped a million copies. Two seconds, he shrugs — 'nobody could even hear it as ours.'",
        works: {
          original: { title: "'Brass Fever'", kind: "album", caption: "The master with the horn stab", year: 2214 },
          accused: { title: "'City Nights'", kind: "album", caption: "The stab looped under a new beat", year: 2236 },
        },
        registration: reg("FunkVault Holdings", "SR-6-214-338", 2214),
        claim: { text: "FunkVault says LoopLifter lifted its horn straight off the tape. He calls two seconds too trivial to matter." },
      }),
      onDoctrine({
        id: "L10-S2",
        caption: "Chord Estate v. Sir Snippet",
        summary:
          "Sir Snippet grabbed a single guitar chord from the Chord Estate's recording, pitched it down two steps, and built a whole track over the loop. Altered, he insists, so 'basically new.'",
        works: {
          original: { title: "'Slow Burn'", kind: "album", caption: "One sustained guitar chord", year: 2209 },
          accused: { title: "'Undertow'", kind: "album", caption: "The chord pitched down and looped", year: 2236 },
        },
        registration: reg("Estate of G. Chord", "SR-5-209-771", 2209),
        claim: { text: "The Estate says Snippet sampled the master and slowed it. Pitching a stolen recording down does not make it his own." },
      }),
      onDoctrine({
        id: "L10-S3",
        caption: "GrooveMaster Music v. ChopShop Beats",
        summary:
          "ChopShop Beats sampled the famous four-bar drum break off GrooveMaster's master and sold it as a production kit. Everyone samples that break, they say — 'it's basically public property.'",
        works: {
          original: { title: "'The Cold Sweat Break'", kind: "album", caption: "A four-bar drum break", year: 2205 },
          accused: { title: "'ChopShop Vol. 3'", kind: "album", caption: "The break resold in a beat kit", year: 2236 },
        },
        registration: reg("GrooveMaster Music", "SR-4-205-902", 2205),
        claim: { text: "GrooveMaster says the whole kit is built on its recorded break. 'Everyone does it' is not a license." },
      }),
      onDoctrine({
        id: "L10-S4",
        caption: "Reel Rights v. DJ Liftoff",
        summary:
          "DJ Liftoff dropped a recorded vocal ad-lib — a single shouted 'yeah!' — into the drop of his club anthem. One word, he says, 'and it's just a noise.'",
        works: {
          original: { title: "'Higher Still'", kind: "album", caption: "The shouted 'yeah!' ad-lib", year: 2218 },
          accused: { title: "'Liftoff (Club Mix)'", kind: "album", caption: "The ad-lib dropped into the beat", year: 2236 },
        },
        registration: reg("Reel Rights", "SR-6-218-114", 2218),
        claim: { text: "Reel Rights says Liftoff sampled the actual vocal off its master. A one-word take is still a take." },
      }),
      onDoctrine({
        id: "L10-S5",
        caption: "Bassline Holdings v. Filcher Fresh",
        summary:
          "Filcher Fresh looped a two-bar bassline sampled straight from Bassline Holdings' master. It's just a bassline, he argues — 'anyone could play those notes.'",
        works: {
          original: { title: "'Deep Pocket'", kind: "album", caption: "A recorded two-bar bassline", year: 2211 },
          accused: { title: "'Fresh Pockets'", kind: "album", caption: "The bassline looped wholesale", year: 2236 },
        },
        registration: reg("Bassline Holdings", "SR-5-211-620", 2211),
        claim: { text: "Bassline Holdings says he copied the recorded performance, not just the notes. Playing it yourself is fine — sampling it is not." },
      }),
      onDoctrine({
        id: "L10-S6",
        caption: "WaxWorks v. CrateDigger Cade",
        summary:
          "CrateDigger Cade dug up an obscure soul 45, sampled a single cymbal crash off the master, and sprinkled it across an album. 'It's one hit of a cymbal,' he says. 'Come on.'",
        works: {
          original: { title: "'Midnight Soul'", kind: "album", caption: "A single crash cymbal", year: 2202 },
          accused: { title: "'Digging Deep'", kind: "album", caption: "The crash reused throughout", year: 2236 },
        },
        registration: reg("WaxWorks", "SR-4-202-455", 2202),
        claim: { text: "WaxWorks says Cade sampled its recording, obscure or not. Small and forgotten is still someone's master." },
      }),
      onDoctrine({
        id: "L10-S7",
        caption: "Deep Cut Records v. Splice & Dice",
        summary:
          "Splice & Dice sampled a two-second flute loop off Deep Cut's master and built their signature single around it. The flute is 'barely a hook,' they say — 'more of a texture.'",
        works: {
          original: { title: "'Reeds at Dawn'", kind: "album", caption: "A recorded flute loop", year: 2216 },
          accused: { title: "'Dawn Chorus'", kind: "album", caption: "The flute loop under a new melody", year: 2236 },
        },
        registration: reg("Deep Cut Records", "SR-6-216-207", 2216),
        claim: { text: "Deep Cut says the whole single rides its recorded flute. Calling it 'texture' does not clear the master." },
      }),
      onDoctrine({
        id: "L10-S8",
        caption: "Session Estate v. HookHijack",
        summary:
          "HookHijack sampled an organ stab off a session player's master and quantized it into a trap beat. 'I changed the tempo and the key,' they protest.",
        works: {
          original: { title: "'Church Money'", kind: "album", caption: "A recorded organ stab", year: 2207 },
          accused: { title: "'Collection Plate'", kind: "album", caption: "The stab chopped into a trap beat", year: 2236 },
        },
        registration: reg("Session Estate", "SR-5-207-889", 2207),
        claim: { text: "The Estate says the organ came off its tape. Re-tempoing a sampled recording does not re-author it." },
      }),
      onDoctrine({
        id: "L10-S9",
        caption: "Choir Holdings v. Two-Bar Tony",
        summary:
          "Two-Bar Tony sampled a soaring gospel wail — two bars of one singer — off Choir Holdings' master and hung his chorus on it. 'It's two bars,' he says. 'I could've hummed it.'",
        works: {
          original: { title: "'Rise Up'", kind: "album", caption: "A recorded gospel wail", year: 2213 },
          accused: { title: "'Sunday Money'", kind: "album", caption: "The wail sampled into a hook", year: 2236 },
        },
        registration: reg("Choir Holdings", "SR-6-213-540", 2213),
        claim: { text: "Choir Holdings says he used the actual voice off the record. Humming it would be legal — copying the recording is not." },
      }),
      onDoctrine({
        id: "L10-S10",
        caption: "FunkVault Holdings v. GrabBag Records",
        summary:
          "GrabBag Records sampled a grunted 'unh!' — a single funk exclamation — off a FunkVault master and used it as a snare-adjacent accent all album. 'It's a grunt,' they say.",
        works: {
          original: { title: "'Get Down'", kind: "album", caption: "A recorded funk grunt", year: 2204 },
          accused: { title: "'Grab It'", kind: "album", caption: "The grunt used as a percussion hit", year: 2236 },
        },
        registration: reg("FunkVault Holdings", "SR-4-204-118", 2204),
        claim: { text: "FunkVault says even a grunt off its tape is its recording. Size is not a defense to sampling." },
      }),
      onDoctrine({
        id: "L10-S11",
        caption: "Horn Section Music v. PitchDown Posse",
        summary:
          "PitchDown Posse sampled a single saxophone lick off Horn Section's master, dropped it an octave, and looped it into a slow jam. 'Unrecognizable once I pitched it,' they claim.",
        works: {
          original: { title: "'Last Call'", kind: "album", caption: "A recorded sax lick", year: 2210 },
          accused: { title: "'After Hours'", kind: "album", caption: "The lick pitched down and looped", year: 2236 },
        },
        registration: reg("Horn Section Music", "SR-5-210-663", 2210),
        claim: { text: "Horn Section says the lick came straight off its master. Pitch-shifting a sample does not launder it." },
      }),
      onDoctrine({
        id: "L10-S12",
        caption: "MasterTape Music v. Vinyl Vulture",
        summary:
          "Vinyl Vulture sampled a warm string swell — under two seconds — off MasterTape's recording and buried it in the intro of a ballad. 'You can barely hear it,' the Vulture insists.",
        works: {
          original: { title: "'Velvet Room'", kind: "album", caption: "A recorded string swell", year: 2215 },
          accused: { title: "'Velvet Hours'", kind: "album", caption: "The swell buried in a new intro", year: 2236 },
        },
        registration: reg("MasterTape Music", "SR-6-215-301", 2215),
        claim: { text: "MasterTape says a sample you can 'barely hear' is a sample all the same. It took the recording." },
      }),
      onDoctrine({
        id: "L10-S13",
        caption: "GrooveMaster Music v. Sub-Second Sy",
        summary:
          "Sub-Second Sy sampled a sub-bass drop — well under a second — off a GrooveMaster master and stacked it under every kick on his mixtape. 'It's a millisecond,' he says.",
        works: {
          original: { title: "'Quake'", kind: "album", caption: "A recorded sub-bass drop", year: 2219 },
          accused: { title: "'Aftershock'", kind: "album", caption: "The drop layered under new kicks", year: 2236 },
        },
        registration: reg("GrooveMaster Music", "SR-6-219-774", 2219),
        claim: { text: "GrooveMaster says he sampled its recorded low end wholesale. A fraction of a second is still a physical take." },
      }),
      onDoctrine({
        id: "L10-S14",
        caption: "Reel Rights v. BreakBoost",
        summary:
          "BreakBoost sampled a tambourine shake off Reel Rights' master and used it as the only percussion in a lo-fi track. 'A tambourine,' they scoff. 'Who owns a tambourine?'",
        works: {
          original: { title: "'Shake It Loose'", kind: "album", caption: "A recorded tambourine shake", year: 2206 },
          accused: { title: "'Loose Ends'", kind: "album", caption: "The shake as the sole percussion", year: 2236 },
        },
        registration: reg("Reel Rights", "SR-4-206-228", 2206),
        claim: { text: "Reel Rights owns the recording of that tambourine, not the instrument. BreakBoost sampled the master." },
      }),
      onDoctrine({
        id: "L10-S15",
        caption: "Soul Session Co. v. SampleSquad",
        summary:
          "SampleSquad lifted a spoken-word snippet — a crooned 'come closer' — from the intro of a soul ballad and looped it as their hook. 'It's three words,' they say.",
        works: {
          original: { title: "'Come Closer'", kind: "album", caption: "A recorded spoken intro", year: 2208 },
          accused: { title: "'Closer Still'", kind: "album", caption: "The phrase looped into a hook", year: 2236 },
        },
        registration: reg("Soul Session Co.", "SR-5-208-947", 2208),
        claim: { text: "Soul Session says the actual voice off its master carries the whole song. Three words sampled is three words too many." },
      }),
      onDoctrine({
        id: "L10-S16",
        caption: "Chord Estate v. Nabb Nation",
        summary:
          "Nabb Nation sampled a single bright piano chord off the Chord Estate's master and let it ring at the top of each verse. 'One chord,' they say. 'It's practically a fact of nature.'",
        works: {
          original: { title: "'First Light'", kind: "album", caption: "A recorded piano chord", year: 2212 },
          accused: { title: "'Daybreak'", kind: "album", caption: "The chord ringing over new verses", year: 2236 },
        },
        registration: reg("Estate of G. Chord", "SR-5-212-560", 2212),
        claim: { text: "The Estate says Nabb sampled its recorded chord, not the abstract harmony. A chord is an idea; this recording is not." },
      }),
      onDoctrine({
        id: "L10-S17",
        caption: "Sir Snippet v. WhistleWorks",
        summary:
          "Turned defendant, Sir Snippet finds WhistleWorks sampled a jaunty whistle motif — two seconds — off his own master and looped it in a jingle. Suddenly two seconds matters a great deal.",
        works: {
          original: { title: "'Snippet's Theme'", kind: "album", caption: "A recorded whistle motif", year: 2222 },
          accused: { title: "'Whistle While'", kind: "album", caption: "The motif looped into a jingle", year: 2236 },
        },
        registration: reg("Sir Snippet", "SR-6-222-411", 2222),
        claim: { text: "Snippet says WhistleWorks sampled his master outright. The Bureau notes he once called the same take 'too trivial to matter.'" },
      }),
      onDoctrine({
        id: "L10-S18",
        caption: "Laugh Track Ltd. v. GigglGrab",
        summary:
          "GigglGrab sampled a distinctive recorded laugh — a single cackle — off Laugh Track's master and used it as a recurring punchline in a comedy album. 'It's a laugh,' they say. 'It's air.'",
        works: {
          original: { title: "'The Cackle'", kind: "album", caption: "A recorded cackling laugh", year: 2217 },
          accused: { title: "'Punchlines'", kind: "album", caption: "The laugh as a recurring accent", year: 2236 },
        },
        registration: reg("Laugh Track Ltd.", "SR-6-217-882", 2217),
        claim: { text: "Laugh Track says the recorded laugh is its master. Sampling a laugh is sampling a recording." },
      }),
      onDoctrine({
        id: "L10-S19",
        caption: "Synthwave Estate v. BlipBandit",
        summary:
          "BlipBandit sampled a single synth blip off a Synthwave master and used it as the arpeggio spine of a whole EP. 'A blip,' they say. 'It's one note of a machine.'",
        works: {
          original: { title: "'Neon Grid'", kind: "album", caption: "A recorded synth blip", year: 2221 },
          accused: { title: "'Grid Runner'", kind: "album", caption: "The blip arpeggiated across an EP", year: 2236 },
        },
        registration: reg("Synthwave Estate", "SR-6-221-135", 2221),
        claim: { text: "Synthwave says the blip is a recording of its patch, sampled off the master. Machine-made or not, it copied the tape." },
      }),
      onDoctrine({
        id: "L10-S20",
        caption: "FunkVault Holdings v. Producer Kool Steal",
        summary:
          "Producer Kool Steal sampled a wah-guitar lick off a FunkVault master for a blockbuster film score. Two seconds, buried under strings — 'nobody at the premiere heard it,' he says.",
        works: {
          original: { title: "'Slick Ride'", kind: "album", caption: "A recorded wah-guitar lick", year: 2203 },
          accused: { title: "'Chase Sequence'", kind: "film", caption: "The lick sampled into a film cue", year: 2236 },
        },
        registration: reg("FunkVault Holdings", "SR-4-203-676", 2203),
        claim: { text: "FunkVault says the film cue samples its master. Whether the audience noticed does not clear the recording." },
      }),
      onDoctrine({
        id: "L10-S21",
        caption: "Percussion Estate v. CongaCrook",
        summary:
          "CongaCrook sampled a conga fill off the Percussion Estate's master and looped it under a movie trailer's climax. 'It's a drum,' they say. 'You can't own a drum.'",
        works: {
          original: { title: "'Fire Dance'", kind: "album", caption: "A recorded conga fill", year: 2209 },
          accused: { title: "'Trailer Cut'", kind: "film", caption: "The fill looped under a trailer", year: 2236 },
        },
        registration: reg("Percussion Estate", "SR-5-209-330", 2209),
        claim: { text: "The Estate owns the recording of that fill, not congas in general. The trailer sampled the master." },
      }),
      onDoctrine({
        id: "L10-S22",
        caption: "Crowd Noise Co. v. ChantChiseler",
        summary:
          "ChantChiseler sampled a stadium 'hey!' chant off Crowd Noise's master and built a sports anthem on the loop. 'It's a crowd,' they argue. 'It's the public making noise.'",
        works: {
          original: { title: "'Home Ground'", kind: "album", caption: "A recorded crowd chant", year: 2214 },
          accused: { title: "'Match Day'", kind: "album", caption: "The chant looped into an anthem", year: 2236 },
        },
        registration: reg("Crowd Noise Co.", "SR-6-214-991", 2214),
        claim: { text: "Crowd Noise says its recording of that chant is a master like any other. Sampling it needs a license." },
      }),
      onDoctrine({
        id: "L10-S23",
        caption: "Scratch Estate v. TurntableThief",
        summary:
          "TurntableThief sampled a signature record scratch off the Scratch Estate's master and used it as a transition between every track. 'A scratch isn't music,' they say. 'It's noise between songs.'",
        works: {
          original: { title: "'Cut & Run'", kind: "album", caption: "A recorded turntable scratch", year: 2201 },
          accused: { title: "'Transitions'", kind: "album", caption: "The scratch as a track segue", year: 2236 },
        },
        registration: reg("Scratch Estate", "SR-4-201-208", 2201),
        claim: { text: "The Estate says the scratch is a fixed recording on its master. Calling it 'noise' does not clear the sample." },
      }),
      onDoctrine({
        id: "L10-S24",
        caption: "Bell Master Co. v. CowbellCrook",
        summary:
          "CowbellCrook sampled a cowbell pattern off Bell Master's recording and looped it as the backbone of a novelty hit. 'More cowbell is a meme,' they say. 'It belongs to everyone.'",
        works: {
          original: { title: "'Ranch Groove'", kind: "album", caption: "A recorded cowbell pattern", year: 2216 },
          accused: { title: "'More Bell'", kind: "album", caption: "The pattern looped into a hit", year: 2236 },
        },
        registration: reg("Bell Master Co.", "SR-6-216-742", 2216),
        claim: { text: "Bell Master says the recorded pattern is its master. A meme about cowbell is not a license to sample one." },
      }),
      onDoctrine({
        id: "L10-S25",
        caption: "Hi-Hat Holdings v. TickTockThief",
        summary:
          "TickTockThief sampled a crisp hi-hat pattern off Hi-Hat Holdings' master and quantized it into a drill beat. 'It's a hi-hat,' they say. 'Every song has one.'",
        works: {
          original: { title: "'Tight & Right'", kind: "album", caption: "A recorded hi-hat pattern", year: 2220 },
          accused: { title: "'Drill Time'", kind: "album", caption: "The hi-hat quantized into a beat", year: 2236 },
        },
        registration: reg("Hi-Hat Holdings", "SR-6-220-159", 2220),
        claim: { text: "Hi-Hat Holdings says the recorded pattern came off its master. Ubiquity of hi-hats does not excuse copying this one." },
      }),
      onDoctrine({
        id: "L10-S26",
        caption: "Vocalese Estate v. AdLibArtist",
        summary:
          "AdLibArtist sampled a melismatic vocal run — a scatted phrase — off the Vocalese Estate's master and chopped it into a hook. 'I rearranged the syllables,' they say. 'It's new.'",
        works: {
          original: { title: "'Scat Fever'", kind: "album", caption: "A recorded vocal run", year: 2211 },
          accused: { title: "'Chopped & Screwed'", kind: "album", caption: "The run chopped into a hook", year: 2236 },
        },
        registration: reg("Vocalese Estate", "SR-5-211-483", 2211),
        claim: { text: "The Estate says the syllables came off its recorded voice. Rearranging a sample is still using the master." },
      }),
      onDoctrine({
        id: "L10-S27",
        caption: "GameTone Music v. JingleJacker",
        summary:
          "JingleJacker sampled a chiming victory motif off GameTone's master and used it as the level-up sound in a best-selling game. 'It's a game beep,' they say. 'It's functional.'",
        works: {
          original: { title: "'Victory Theme'", kind: "album", caption: "A recorded chime motif", year: 2223 },
          accused: { title: "'Level Up!'", kind: "code", caption: "The chime as an in-game cue", year: 2236 },
        },
        registration: reg("GameTone Music", "SR-6-223-620", 2223),
        claim: { text: "GameTone says the game samples its recorded chime. Wiring a master into software does not make the take functional or free." },
      }),

      // =====================================================================
      // MIS-CITATION / narrowing callbacks — wrong rule cited, INFRINGES stands. ~5
      // =====================================================================
      onDoctrine({
        id: "L10-S28",
        caption: "Master Lease Co. v. TimeShift Tim",
        summary:
          "TimeShift Tim sampled a two-second drum fill off a master and cites the Time-Shift Rule — 'private, non-commercial home taping.' Except he pressed it onto a charting single and sold it.",
        works: {
          original: { title: "'Roll Call'", kind: "album", caption: "A recorded drum fill", year: 2212 },
          accused: { title: "'Overtime'", kind: "album", caption: "The fill sampled into a hit single", year: 2236 },
        },
        registration: reg("Master Lease Co.", "SR-5-212-808", 2212),
        claim: {
          text: "Tim cites the Time-Shift Rule to bless the sample. But home time-shifting has nothing to do with selling a master someone else recorded.",
          citedPrecedentId: "sony-universal",
          citedCorrectly: false,
        },
      }),
      onDoctrine({
        id: "L10-S29",
        caption: "FunkVault Holdings v. Parody Pete",
        summary:
          "Parody Pete sampled a horn line off a FunkVault master and cites the Parody Rule, calling his track a 'send-up.' But he mocks nothing — he just wanted the sound of that horn.",
        works: {
          original: { title: "'Big Brass'", kind: "album", caption: "A recorded horn line", year: 2210 },
          accused: { title: "'Bigger Brass'", kind: "album", caption: "The horn sampled, straight-faced", year: 2236 },
        },
        registration: reg("FunkVault Holdings", "SR-5-210-274", 2210),
        claim: {
          text: "Pete cites the Parody Rule to justify the sample. But parody excuses re-creating a work to mock it — not lifting the actual recording for its groove.",
          citedPrecedentId: "campbell-acuff",
          citedCorrectly: false,
        },
      }),
      onDoctrine({
        id: "L10-S30",
        caption: "Riff Estate v. FactFinder Fry",
        summary:
          "FactFinder Fry sampled a guitar riff off a master and cites the Facts Rule — 'a two-note riff is just a fact, no spark of originality.' The Bureau notes he copied the recording, not the notes.",
        works: {
          original: { title: "'Two Notes'", kind: "album", caption: "A recorded guitar riff", year: 2208 },
          accused: { title: "'Just The Facts'", kind: "album", caption: "The riff sampled off the tape", year: 2236 },
        },
        registration: reg("Riff Estate", "SR-5-208-517", 2208),
        claim: {
          text: "Fry cites the Facts Rule, calling the riff uncopyrightable. But the sound recording is protected regardless — he took the master, not an abstract fact.",
          citedPrecedentId: "feist-rural",
          citedCorrectly: false,
        },
      }),
      onDoctrine({
        id: "L10-S31",
        caption: "Method Music v. IdeaImp",
        summary:
          "IdeaImp sampled a signature bass groove off a master and cites the Expression Rule — 'a groove is a method, an unprotectable idea.' But he copied the recorded performance, not a technique.",
        works: {
          original: { title: "'The Method'", kind: "album", caption: "A recorded bass groove", year: 2207 },
          accused: { title: "'Idea Man'", kind: "album", caption: "The groove sampled wholesale", year: 2236 },
        },
        registration: reg("Method Music", "SR-5-207-361", 2207),
        claim: {
          text: "IdeaImp cites the Expression Rule, calling the groove a mere method. But a sound recording of that groove is protected expression — he sampled the master.",
          citedPrecedentId: "baker-selden",
          citedCorrectly: false,
        },
      }),
      onDoctrine({
        id: "L10-S32",
        caption: "Vault Estate v. Scoop Sampler",
        summary:
          "Scoop Sampler pulled a lead vocal ad-lib off a leaked, still-unreleased master and cites the Heart Rule — as if a small quote of a published memoir were the issue. It's an uncleared sample, plainly.",
        works: {
          original: { title: "'Unreleased'", kind: "album", caption: "A vocal ad-lib off a leaked master", year: 2235 },
          accused: { title: "'First Leak'", kind: "album", caption: "The ad-lib sampled before release", year: 2236 },
        },
        registration: reg("Vault Estate", "SR-6-235-092", 2235),
        // Leaked, still-unreleased master → the nature chip must read as unpublished
        // (this is the only pool case that cites the Heart Rule).
        factors: { ...SAMPLED, nature: { creative: true, unpublished: true } },
        claim: {
          text: "Scoop cites the Heart Rule as if this were a fair-use quote. It is not — it is a physical sample of a sound recording, and no amount is too small.",
          citedPrecedentId: "harper-row",
          citedCorrectly: false,
        },
      }),

      // =====================================================================
      // COUNTER-EXAMPLES — re-performance / interpolation, no sample taken. FAIR_USE. ~8
      // =====================================================================
      counterEx({
        id: "L10-S33",
        caption: "FunkVault Holdings v. The Replayers",
        summary:
          "FunkVault sued over a horn line it swore was sampled. The Replayers proved they re-performed every note in the studio — not one frame of the original recording was used.",
        works: {
          original: { title: "'Brass Fever'", kind: "album", caption: "The original master horn line", year: 2214 },
          accused: { title: "'Fever Redux'", kind: "album", caption: "A from-scratch re-performance", year: 2236 },
        },
        registration: reg("FunkVault Holdings", "SR-6-214-338", 2214),
        claim: {
          text: "FunkVault assumes the horn was sampled. But the Sampling Rule guards the master, and no master was taken — the band played it live in the room.",
          citedPrecedentId: "bridgeport-dimension",
          citedCorrectly: false,
        },
      }),
      counterEx({
        id: "L10-S34",
        caption: "Chord Estate v. Cover Combo",
        summary:
          "Cover Combo recorded a licensed, wholly re-performed cover of a Chord Estate song — new singers, new session players, a new master. The Estate cries 'sample!' The Bureau hears no sample.",
        works: {
          original: { title: "'Slow Burn'", kind: "album", caption: "The original recording", year: 2209 },
          accused: { title: "'Slow Burn (Live)'", kind: "album", caption: "A licensed re-recorded cover", year: 2236 },
        },
        registration: reg("Estate of G. Chord", "SR-5-209-771", 2209),
        claim: { text: "The Estate says the cover copied its master. But nothing was sampled — the Combo built a fresh recording note by note." },
      }),
      counterEx({
        id: "L10-S35",
        caption: "Bassline Holdings v. Session Cats",
        summary:
          "Session Cats interpolated a famous bassline by re-playing it themselves, cleared through the composition license. No slice of the Holdings master appears anywhere in their track.",
        works: {
          original: { title: "'Deep Pocket'", kind: "album", caption: "The original recorded bassline", year: 2211 },
          accused: { title: "'Pocket Change'", kind: "album", caption: "The bassline re-played from scratch", year: 2236 },
        },
        registration: reg("Bassline Holdings", "SR-5-211-620", 2211),
        factors: F.publishedSnippet,
        claim: { text: "Bassline Holdings assumes a sample. The Sampling Rule protects the recording — but the Cats performed the line themselves, so it never applies." },
      }),
      counterEx({
        id: "L10-S36",
        caption: "Horn Section Music v. Brass Revival",
        summary:
          "Brass Revival transcribed a sax lick and had a live horn section re-perform it for a tribute record. Horn Section swears they hear its master; the waveform proves a brand-new performance.",
        works: {
          original: { title: "'Last Call'", kind: "album", caption: "The original recorded sax lick", year: 2210 },
          accused: { title: "'Last Call (Tribute)'", kind: "album", caption: "A live re-performance", year: 2236 },
        },
        registration: reg("Horn Section Music", "SR-5-210-663", 2210),
        claim: { text: "Horn Section assumes its recording was lifted. But a re-performed lick copies no master — the Sampling Rule has nothing to bite on." },
      }),
      counterEx({
        id: "L10-S37",
        caption: "Sir Snippet v. Interpolation Inc.",
        summary:
          "Sir Snippet — playing plaintiff again — accuses Interpolation Inc. of sampling his whistle. They re-whistled it themselves for a licensed interpolation. No take of his master survives in the file.",
        works: {
          original: { title: "'Snippet's Theme'", kind: "album", caption: "The original recorded whistle", year: 2222 },
          accused: { title: "'Whistler's Reply'", kind: "album", caption: "A re-whistled interpolation", year: 2236 },
        },
        registration: reg("Sir Snippet", "SR-6-222-411", 2222),
        factors: F.publishedSnippet,
        claim: { text: "Snippet insists it's a sample. But they recorded a fresh whistle — the Sampling Rule guards masters, and no master was copied." },
      }),
      counterEx({
        id: "L10-S38",
        caption: "GrooveMaster Music v. Studio Redo",
        summary:
          "Studio Redo rebuilt a drum break from the ground up — new kit, new room, new engineer — to dodge clearance costs. GrooveMaster claims a sample; A/B testing shows two different recordings.",
        works: {
          original: { title: "'The Cold Sweat Break'", kind: "album", caption: "The original recorded break", year: 2205 },
          accused: { title: "'Cold Sweat (Redo)'", kind: "album", caption: "A re-recorded drum break", year: 2236 },
        },
        registration: reg("GrooveMaster Music", "SR-4-205-902", 2205),
        claim: { text: "GrooveMaster assumes its master was sampled. Re-recording the same break is not sampling — no protected recording was taken." },
      }),
      counterEx({
        id: "L10-S39",
        caption: "Choir Holdings v. New Voices",
        summary:
          "New Voices hired a fresh vocalist to re-sing a gospel wail for a licensed remake. Choir Holdings insists the original singer's master was sampled; the vocal is provably a new take.",
        works: {
          original: { title: "'Rise Up'", kind: "album", caption: "The original recorded wail", year: 2213 },
          accused: { title: "'Rise Again'", kind: "album", caption: "A newly-sung re-performance", year: 2236 },
        },
        registration: reg("Choir Holdings", "SR-6-213-540", 2213),
        claim: { text: "Choir Holdings assumes a sample of its master. But a different singer re-performed the line — the Sampling Rule never engages." },
      }),
      counterEx({
        id: "L10-S40",
        caption: "Percussion Estate v. Live Kit Co.",
        summary:
          "Live Kit Co. re-played a conga fill on a real conga for a documentary score, cleared as an interpolation. The Estate hears its record; the stems show a wholly separate performance.",
        works: {
          original: { title: "'Fire Dance'", kind: "album", caption: "The original recorded conga fill", year: 2209 },
          accused: { title: "'Fire Dance (Doc Cut)'", kind: "film", caption: "A re-played conga fill", year: 2236 },
        },
        registration: reg("Percussion Estate", "SR-5-209-330", 2209),
        claim: { text: "The Estate assumes its master was sampled. It was re-performed — no recording was copied, so the Sampling Rule does not apply." },
      }),

      // =====================================================================
      // THRESHOLD DISTRACTORS — a gate decides before the merits. DISMISS. ~10
      // =====================================================================

      // -- accused predates the "original" (independent creation) x3 --
      threshold({
        id: "L10-S41",
        caption: "LateClaim Records v. First Press",
        summary:
          "LateClaim insists First Press sampled its master. But First Press's record came out four years before LateClaim's ever existed — the 'sampled' track predates the 'original.'",
        works: {
          original: { title: "'Latecomer'", kind: "album", caption: "The 'original' master, 2232", year: 2232 },
          accused: { title: "'Early Bird'", kind: "album", caption: "Released 2228 — years earlier", year: 2228 },
        },
        accusedPredatesOriginal: true,
        controllingPrecedentId: "R-INDEPENDENT",
        registration: reg("LateClaim Records", "SR-6-232-410", 2232),
        claim: { text: "LateClaim cries sampling, but its master is the younger recording. You cannot sample a track that came out after yours." },
      }),
      threshold({
        id: "L10-S42",
        caption: "FunkVault Holdings v. Vintage Vault",
        summary:
          "FunkVault swears Vintage Vault lifted its bassline. Vintage Vault's pressing is a decade older — if anyone did the copying, it wasn't the earlier record.",
        works: {
          original: { title: "'Fresh Cut'", kind: "album", caption: "FunkVault master, 2233", year: 2233 },
          accused: { title: "'Old Groove'", kind: "album", caption: "Pressed 2223 — a decade prior", year: 2223 },
        },
        accusedPredatesOriginal: true,
        controllingPrecedentId: "R-INDEPENDENT",
        registration: reg("FunkVault Holdings", "SR-6-233-118", 2233),
        claim: { text: "FunkVault alleges a sample. But the accused recording predates its master by ten years — no copying was possible." },
      }),
      threshold({
        id: "L10-S43",
        caption: "Echo Estate v. Original Source",
        summary:
          "The Echo Estate says Original Source sampled its horn stab. In fact Original Source recorded the stab first — the Estate's own 'master' arrived years later, sounding suspiciously familiar.",
        works: {
          original: { title: "'Echo Chamber'", kind: "album", caption: "The Estate's master, 2231", year: 2231 },
          accused: { title: "'Ground Zero'", kind: "album", caption: "Recorded 2226 — the earlier work", year: 2226 },
        },
        accusedPredatesOriginal: true,
        controllingPrecedentId: "R-INDEPENDENT",
        registration: reg("Echo Estate", "SR-6-231-773", 2231),
        claim: { text: "The Estate claims a sample, but its recording is the later one. Chronology forecloses the theft it alleges." },
      }),

      // -- wrong body of law (trademark / patent) x2 --
      threshold({
        id: "L10-S44",
        caption: "SoundMark Co. v. Rival Records",
        summary:
          "SoundMark is furious a rival label's name and logo 'sound and look just like ours,' confusing fans in the racks. There is no sample here — it's a brand-confusion complaint in the wrong Bureau.",
        works: {
          original: { title: "SoundMark", kind: "logo", caption: "Label name + logo", year: 2224 },
          accused: { title: "SoundMarq", kind: "logo", caption: "A rival label's name + logo", year: 2236 },
        },
        wrongBodyOfLaw: true,
        controllingPrecedentId: "R-VENUE",
        registration: reg("SoundMark Co.", "—", 2224),
        claim: { text: "SoundMark says the rival's name 'steals our brand and confuses our fans.' That is trademark, not a copyright sample — wrong venue." },
      }),
      threshold({
        id: "L10-S45",
        caption: "ChopTech Inc. v. Rival Rig",
        summary:
          "ChopTech claims a rival sampler infringes its patented time-stretch algorithm — the invention that makes chopping samples so clean. A machine's method is a patent question, not a copyright one.",
        works: {
          original: { title: "The ChopTech Engine", kind: "code", caption: "A patented DSP algorithm", year: 2225 },
          accused: { title: "Rival Rig 9", kind: "code", caption: "A competing sampler's engine", year: 2236 },
        },
        wrongBodyOfLaw: true,
        controllingPrecedentId: "R-VENUE",
        registration: reg("ChopTech Inc.", "—", 2225),
        claim: { text: "ChopTech says the rival copied its time-stretch invention. An algorithm's function is patent law — the copyright Bureau cannot hear it." },
      }),

      // -- forged / invalid registration x2 --
      threshold({
        id: "L10-S46",
        caption: "PhantomMaster v. Beat Broker",
        summary:
          "PhantomMaster waves a sound-recording certificate to prove the sampled master is theirs. The seal is forged, the number format never existed, and it's dated a year the Bureau was shut.",
        works: {
          original: { title: "'Ghost Take'", kind: "album", caption: "Master 'registered' 2230", year: 2230 },
          accused: { title: "'Ghost Take (flip)'", kind: "album", caption: "A track using the same groove", year: 2236 },
        },
        controllingPrecedentId: "R-REGISTRATION",
        registration: reg("PhantomMaster", "SR-9-XX-000-000", 2230, false),
        claim: { text: "PhantomMaster produces a certificate to claim the master — but the seal is forged and the number is impossible on its face." },
      }),
      threshold({
        id: "L10-S47",
        caption: "Bogus Masters LLC v. Loop Lord",
        summary:
          "Bogus Masters claims Loop Lord sampled its recording and flashes a registration to prove ownership. The certificate's serial runs backward and the Bureau seal is a photocopy.",
        works: {
          original: { title: "'Paper Trail'", kind: "album", caption: "A 'registered' master", year: 2229 },
          accused: { title: "'Loop Lord Vol. 1'", kind: "album", caption: "A beat tape under dispute", year: 2236 },
        },
        controllingPrecedentId: "R-REGISTRATION",
        registration: reg("Bogus Masters LLC", "SR-00-229-∞", 2229, false),
        claim: { text: "Bogus Masters leans entirely on a certificate — and the certificate is a forgery. Without a valid registration, the claim collapses." },
      }),

      // -- copyright term expired (public domain) x1 --
      threshold({
        id: "L10-S48",
        caption: "Antiquarian Audio v. Field Recorder",
        summary:
          "Antiquarian Audio sues over a sampled birdsong field recording — captured so long ago that even the Bureau's 'Life + 500 years' clock ran out. The master is in the public domain.",
        works: {
          original: { title: "'Dawn Aviary'", kind: "album", caption: "An ancient field recording", year: 1699 },
          accused: { title: "'Birdcore'", kind: "album", caption: "The recording sampled into a track", year: 2236 },
        },
        inPublicDomain: true,
        controllingPrecedentId: "R-TERM",
        registration: reg("Antiquarian Audio", "SR-0-699-001", 1699),
        claim: { text: "Antiquarian says the sample needs a license. But this recording's term expired centuries ago — it is free for anyone to use." },
      }),

      // -- broken chain of title (ownership) x1 --
      threshold({
        id: "L10-S49",
        caption: "Defunct Label Co. v. Chop King",
        summary:
          "Defunct Label sues over a sampled master, but the masters reverted to the artist years ago in a rights-reversion the label never contested. It is suing over a recording it no longer owns.",
        works: {
          original: { title: "'Reverted'", kind: "album", caption: "Master owned by the artist now", year: 2213 },
          accused: { title: "'King Cuts'", kind: "album", caption: "A track sampling that master", year: 2236 },
        },
        ownershipValid: false,
        controllingPrecedentId: "R-OWNERSHIP",
        registration: reg("Defunct Label Co.", "SR-5-213-902", 2213),
        claim: { text: "Defunct Label demands sampling royalties on a master that reverted to the artist. It has no standing — broken chain of title." },
      }),

      // -- uncopyrightable subject matter x1 --
      threshold({
        id: "L10-S50",
        caption: "SignalTone Ltd. v. Beatsmith",
        summary:
          "SignalTone claims Beatsmith sampled its 'recording' — the standardized emergency-broadcast test tone, a flat mechanical beep with no author and no expression. There is nothing protectable to sample.",
        works: {
          original: { title: "'The Test Tone'", kind: "album", caption: "A standardized alert beep", year: 2222 },
          accused: { title: "'Alert Mode'", kind: "album", caption: "The beep used as a percussion hit", year: 2236 },
        },
        copyrightable: false,
        controllingPrecedentId: "baker-selden",
        registration: reg("SignalTone Ltd.", "SR-6-222-004", 2222),
        claim: { text: "SignalTone claims the sample needs clearance. But a functional, authorless test tone is not protected expression — there is no recording to protect." },
      }),
    ],

    boss: {
      id: "L10-BOSS",
      caption: "Bridgeport Music v. Dimension Films",
      era: "2000s",
      year: 2236,
      summary:
        "A platinum hip-hop crew took a two-second guitar chord from a funk master, lowered its pitch, and looped it beneath a track that a film studio then put in its movie. The rights holder demands royalties, credit, or an injunction pulling the film. The defense: two seconds is simply too small to matter.",
      works: {
        original: { title: "'Get Off Your Ass and Jam'", kind: "album", caption: "The funk master with the guitar chord", year: 2205 },
        accused: { title: "'100 Miles and Runnin''", kind: "film", caption: "The chord pitched, looped, put to film", year: 2236 },
      },
      factors: SAMPLED,
      ...clean,
      decisiveFactorKeys: ["amount.substantial", "amount.heart"],
      registration: reg("Bridgeport Music", "SR-4-205-792", 2205),
      claim: {
        text: "The defense insists a two-second, pitched-down, looped snippet is de minimis — far too trivial to infringe. But it is a physical take off the master, and for a sound recording no amount is too small.",
      },
      controllingPrecedentId: "bridgeport-dimension",
      baselineRuling: "FAIR_USE",
      flips: [{ precedentId: "bridgeport-dimension", ruling: "INFRINGES" }],
      intendedRuling: "INFRINGES",
      isBoss: true,
      epilogue: {
        realCase: "Bridgeport Music v. Dimension Films (2005)",
        text: "N.W.A. sampled a two-second guitar chord from Funkadelic's 'Get Off Your Ass and Jam,' pitched it down and looped it in '100 Miles and Runnin',' which reached film via Dimension Films. The Sixth Circuit rejected any de minimis defense for sound recordings: 'Get a license or do not sample.' The bright-line rule reshaped how every producer cleared samples — until the Ninth Circuit split with it in VMG Salsoul v. Ciccone (2016), reviving the de minimis defense and leaving the country divided over how small is too small.",
      },
    },
  },
};

export default master;
