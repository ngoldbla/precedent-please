/**
 * Hand-authored rule tables for the exhibit-commission spec (docs/exhibit-commission.csv).
 *
 * Everything subjective lives HERE; `derive.ts` is pure plumbing that fills these
 * templates from case data. The load-bearing doctrine (ART_MANIFEST.md carve-out,
 * `src/desk/exhibitArt.ts`): **Exhibit B is a controlled edit of Exhibit A — the picture
 * shows *similarity*, never *legality*.** Parody and satire must look the same; the
 * Rulebook decides. So each archetype's templates say what must MATCH, what must
 * DIFFER, and what the generated pair must never leak.
 */

import type { Exhibit } from "../../src/engine/types";

// ---- global style ------------------------------------------------------------------

/** Shared closing clause on every prompt — the house look for all baked exhibits. */
export const STYLE_BLOCK =
  "Flat archival evidence-exhibit presentation, photographed straight-on, neutral studio " +
  "lighting, plain warm-gray backdrop, single centered subject, muted worn-bureaucracy " +
  "palette, subtle paper grain, dark-satire government-dossier mood.";

/**
 * Standing constraints for every generation (one CSV column, same every row — repeated
 * so a row is a self-contained commission brief).
 */
export const NEGATIVE_CONSTRAINTS =
  "No captions, watermarks, labels, or UI text outside the artifact itself. No real-world " +
  "brands, logos, artist styles, or celebrity likenesses — fictional names only. No " +
  "decorative border or frame (the game supplies the frame). One artifact only; no " +
  "hands, desks, or surrounding scene.";

// ---- per-kind medium templates -----------------------------------------------------

export interface MediumSpec {
  /** Prompt fragment naming the physical medium. */
  frag: string;
  /**
   * Whether the artifact itself may carry legible text (Ideogram's strength). Diegetic
   * text = part of the work (a form's field labels, a logo wordmark) — never UI text;
   * the DOM still overlays title/caption/year tags.
   */
  diegeticText: boolean;
}

export const MEDIUM: Record<Exhibit["kind"], MediumSpec> = {
  album: { frag: "a square music-album cover artwork, printed record sleeve", diegeticText: true },
  code: {
    frag: "a computer monitor photographed straight-on, showing a code editor with syntax-highlighted source code",
    diegeticText: true,
  },
  book: { frag: "an open printed book, a typeset two-page spread", diegeticText: true },
  // Non-diegetic frags carry the no-text rule inline: the pilot showed the trailing
  // constraints block alone doesn't stop Ideogram from captioning photographs.
  photo: { frag: "a glossy photographic print with a thin white border, absolutely no text or lettering anywhere in the image", diegeticText: false },
  sculpture: { frag: "a product photograph of a three-dimensional object on a plain plinth, absolutely no text or lettering anywhere in the image", diegeticText: false },
  film: { frag: "a single widescreen film-frame still, absolutely no text or lettering anywhere in the image", diegeticText: false },
  logo: { frag: "a flat brand logo lockup printed large on plain packaging", diegeticText: true },
  form: { frag: "a printed official form document with ruled fields, boxes, and stamps", diegeticText: true },
};

// ---- deterministic art-direction anchors -------------------------------------------
// The anchor clause is the shared "skeleton" A and B both cite, replacing img2img:
// same palette + composition words (and the same seed) hold the pair together.

export const PALETTES = [
  "burnt amber", "muted teal", "ochre", "slate blue", "sage green", "oxblood red",
  "mustard yellow", "charcoal", "dusty rose", "verdigris", "parchment cream", "ink black",
];

export const COMPOSITIONS = [
  "subject centered with generous margins",
  "subject offset left, calm negative space right",
  "a strong diagonal from lower-left to upper-right",
  "strictly symmetrical, axis-centered",
  "a tight crop on the subject's focal detail",
  "layered horizontal bands",
];

// ---- relation classes (the metric gate) --------------------------------------------

export type RelationClass = "copy" | "partial" | "reworked" | "independent";

/**
 * Automated pass/fail thresholds per relation class, applied by
 * scripts/validate-exhibits.ts.
 *
 * CALIBRATED against the 2026-07 pilot (4 pairs): raw dHash proved alignment-sensitive
 * (a visually perfect diptych copy scored 26 from the split's slight zoom, while two
 * genuinely different banded posters scored 13), so the copy/partial gates lean on
 * hue distance + structure correlation, with dHash only as a loose sanity bound.
 * Reference points: perfect copy pair → dHash 26, hue 0.12, struct 0.54; different
 * banded pair → dHash 13, hue 0.51, struct 0.79; unrelated pair → hue 0.78, struct 0.18.
 * Re-tune as more pilot data lands (n is still small).
 *
 * dHash: 64-bit difference hash, Hamming distance. hueDist: 0..1 hue-histogram distance.
 * structSim: 0..1 grayscale luma correlation.
 */
// RE-CALIBRATED against the 902-image campaign run (was tuned on 4 pilot pairs). The
// 32×32 luma-correlation `struct` metric proved far too strict: near-identical pairs
// with a small pose/crop shift (broadcast portraits, sculpture views, diptych gutter
// offset) scored struct 0.3–0.5 yet are visually the same artifact. The gate's job is
// to catch pairs that would MISLEAD a player — a "copy" that came out unrelated, or an
// "independent" pair that came out identical — not to enforce pixel alignment. So the
// bounds now flag only GROSS failure: real divergence needs BOTH hue drift AND collapsed
// structure; false rejection of good-but-imperfect pairs is the costlier error here.
export const CLASS_GATES: Record<
  RelationClass,
  { text: string; dHashMax?: number; dHashMin?: number; hueMax?: number; hueMin?: number; structMin?: number; structMax?: number }
> = {
  // hue-histogram distance is the reliable signal (palette = "same work" vs "re-skinned");
  // the struct floors are loose sanity bounds only, since high-frequency content (forms,
  // code, ledgers) decorrelates under downsampling even when visually identical.
  copy: {
    text: "AUTO copy-gate: hue-histogram distance ≤ 0.38 — the pair shares a palette (same artifact); real divergence into a different work fails.",
    hueMax: 0.38,
  },
  partial: {
    text: "AUTO partial-gate: hue-histogram distance ≤ 0.58 — the same underlying work, re-dressed; genuine unrelatedness fails.",
    hueMax: 0.58,
  },
  reworked: {
    text: "AUTO rework-gate: hue-histogram distance ≥ 0.22 — the surface visibly shifts (new skin over the same silhouette).",
    hueMin: 0.22,
  },
  independent: {
    text: "AUTO independent-gate: NOT the same image — dHash ≥ 10 OR structure ≤ 0.72; a near-identical pair would falsely read as copying.",
    // Fail only if BOTH near-identical hash AND near-identical structure (i.e. the same image).
    structMax: 0.72,
    dHashMin: 6,
  },
};

/**
 * The automated gate applied to the COMMISSIONED pair, per archetype. This follows what
 * the prompts ask the generator to produce (a fragment of A is *supposed* to hash far
 * from A), while `relation_class` keeps reporting the engine's procedural-floor math.
 * "manual" = metrics are not diagnostic for this pair type; humans verify, metrics are
 * recorded for calibration only.
 */
export const GATE_BY_ARCHETYPE: Record<Archetype, RelationClass | "manual"> = {
  "verbatim-copy": "copy",
  "neutral-threshold": "copy",
  "transformative-rework": "reworked",
  "independent-creation": "independent",
  "generic-partial": "partial",
  "method-shared": "partial",
  "facts-copied": "partial",
  "brand-confusion": "partial",
  "access-screens": "partial",
  "secret-exfiltration": "partial",
  "fragment-taken": "manual",
  "abstract-patent": "manual",
};

export const MANUAL_GATE_TEXT =
  "MANUAL gate: automated similarity metrics are not diagnostic for this pair type — verify by eye per the HUMAN check (metrics recorded for calibration only).";

// ---- archetypes ---------------------------------------------------------------------

export type Archetype =
  | "verbatim-copy"
  | "transformative-rework"
  | "independent-creation"
  | "method-shared"
  | "facts-copied"
  | "fragment-taken"
  | "neutral-threshold"
  | "brand-confusion"
  | "secret-exfiltration"
  | "abstract-patent"
  | "access-screens"
  | "generic-partial";

export interface ArchetypeSpec {
  /** What MUST match between A and B (QA sheet, human-readable). */
  similar: string;
  /** What MUST differ. */
  differ: string;
  /**
   * The playability clue: what the contrast tells the player — or, for neutral cases,
   * an explicit warning that the art must stay silent and where the real clue lives.
   */
  clue: string;
  /** Human validation sentence appended after the automatic class gate. */
  check: string;
  /** Extra prompt fragment for Exhibit B expressing the controlled difference. */
  deltaB: string;
}

export const ARCHETYPES: Record<Archetype, ArchetypeSpec> = {
  "verbatim-copy": {
    similar: "Composition, palette, subject, and focal detail are near-identical — B is the same work reissued.",
    differ: "Only edition/packaging cues: cheaper print quality, a different edition dressing, at most a retitled corner.",
    clue: "B is a wholesale taking of A — supports the substantial/heart/market-substitute chips on the dossier.",
    check: "A player glancing at the pair must say 'same work, resold.' Any visible re-imagining is a defect.",
    deltaB: "This exhibit reproduces the counterpart work almost exactly: identical composition, identical palette, identical subject — rendered as a slightly cheaper, mass-produced reissue.",
  },
  "transformative-rework": {
    similar: "The underlying composition and subject silhouette are recognizably the same work.",
    differ: "The entire surface: a new palette, a new stylistic register (tone may flip earnest→mocking or vice versa), new texture.",
    clue: "B visibly re-imagines A while keeping its bones — supports the 'changed its meaning' chip. NOTE: the picture shows the rework, never whether the law forgives it (a Warhol-type rework can still infringe).",
    check: "Silhouette overlay should still align; palettes should not. The pair must NOT leak the verdict (no courtroom/thumbs-up/thumbs-down symbolism).",
    deltaB: "This exhibit keeps the counterpart's exact composition and subject silhouette but overhauls every surface: an entirely different palette, a different stylistic register and mood, different texture.",
  },
  "independent-creation": {
    similar: "Only the medium and broad genre — two works of the same kind that could share a shelf.",
    differ: "Composition, palette, arrangement, and focal subject are all genuinely unrelated.",
    clue: "The visual unrelatedness IS the clue: B was made first and owes nothing to A. Corroborated by the year tags the game overlays.",
    check: "If the two share a silhouette or layout the case becomes unplayable — it would read as copying. Regenerate B on a different seed until unrelated.",
    deltaB: "This exhibit is a genuinely different work in the same medium: a new composition, a new palette, a different focal subject. It must NOT echo the counterpart's layout.",
  },
  "method-shared": {
    similar: "The functional skeleton: column grid, menu tree, field layout, piece shapes, or declared structure — the SYSTEM carries over.",
    differ: "All ornament and dressing: branding, typography, color, decorative details are fresh.",
    clue: "What is shared is the method, not the expression — supports the idea/expression, menu-hierarchy, or API-structure reasoning on the dossier.",
    check: "Trace the structural lines: they must align between A and B. Trace the surface: it must not. If B also copies the ornament, the case wrongly reads as verbatim piracy.",
    deltaB: "This exhibit keeps the counterpart's functional skeleton — the same grid, hierarchy, and structural arrangement — but with entirely fresh branding, typography, coloring, and ornament.",
  },
  "facts-copied": {
    similar: "The data mass: the same dense body of entries, visibly the same information.",
    differ: "Typesetting, layout, and branding — the same facts re-set in a different dressing.",
    clue: "B took the information, not the expression — supports the 'just facts, not creative' chip.",
    check: "Both must read as data-dense listings of the same corpus; B must not mimic A's typography or page furniture.",
    deltaB: "This exhibit presents the same dense body of factual entries as the counterpart, but re-typeset: different layout, different typography, different branding.",
  },
  "fragment-taken": {
    similar: "B's content is recognizably a small piece of A — the excerpt matches a region/passage of the original.",
    differ: "Scale and completeness: A is the whole work; B is a fragment blown up in a new context.",
    clue: "The fragment is A's focal heart (or, where the dossier says otherwise, a minor passage) — the amount/heart chips decide, and the art must show WHICH region was taken.",
    check: "The excerpted region in B must be findable in A. If B reads as the whole work, the 'amount taken' evidence is contradicted.",
    deltaB: "This exhibit shows only a small excerpt of the counterpart work — the counterpart's focal passage or detail, enlarged and presented on its own in a new setting.",
  },
  "neutral-threshold": {
    similar: "Composition, palette, and subject — an ordinary, unremarkable copy pair.",
    differ: "Almost nothing; at most reissue-grade packaging cues.",
    clue: "THE ART MUST STAY SILENT. The dispositive clue is OFF-CANVAS (forged certificate seal, wrong body of law, expired term, broken chain of title, uncopyrightable subject) — the picture must not hint at dismissal or the player learns to read verdicts off pixels.",
    check: "Pair passes the copy-gate AND contains no dismissal symbolism (no seals, gavels, X marks, decay). It must be indistinguishable from an ordinary infringement pair.",
    deltaB: "This exhibit reproduces the counterpart work almost exactly: identical composition, identical palette, identical subject — an ordinary reissue with no editorializing.",
  },
  "brand-confusion": {
    similar: "Trade-dress DNA: the same lockup geometry, comparable crest/mascot silhouette, kindred palette — a shopper could mistake one for the other at three paces.",
    differ: "The wordmark text and the goods it sits on — a punning name, a different product category.",
    clue: "Confusing similarity of MARKS (not copying of a creative work) — supports the source-identifier / confusion chips; for wrong-venue copyright cases it signals 'this is a trademark grievance.'",
    check: "Both must read as brand marks in the same family; the joke name must be legible (Ideogram renders text well). Neither mark may resemble any real brand.",
    deltaB: "This exhibit is a brand lockup in the same visual family as the counterpart: same geometry and kindred palette, but bearing a different (punning) fictional name, presented on its own goods.",
  },
  "secret-exfiltration": {
    similar: "The documents' content fingerprint: the same diagrams/specs recognizably present in both.",
    differ: "Context of custody: A is the rightful confidential original (orderly, official); B is the same material re-housed in the taker's environment.",
    clue: "The same confidential material appears on both sides — supports the taken/used chips; whether taking was IMPROPER is decided by the dossier, never the picture.",
    check: "The shared technical content must be evident; B must not add 'theft' theatrics (no ski masks, no red stamps) — custody context only.",
    deltaB: "This exhibit shows the same technical documents and diagrams as the counterpart, re-housed in a different organization's working environment — new surroundings, same content.",
  },
  "abstract-patent": {
    similar: "The claimed concept: both depict the same generic process/scheme (flowchart logic, settlement steps).",
    differ: "Concrete embodiment: A is the patent-style schematic; B is a rival's working system implementing the same idea.",
    clue: "The overlap is the abstract IDEA, not a specific machine — supports the abstract-idea/eligibility chips.",
    check: "A must read as a generic schematic (boxes and arrows on paper); B as an operating system/screen. The shared logic must be traceable between them.",
    deltaB: "This exhibit shows a working, concrete system that implements the same generic process depicted in the counterpart schematic — same logical steps, embodied in a real operating product.",
  },
  "access-screens": {
    similar: "The same system/data is on screen in both — one platform, two moments of access.",
    differ: "The access context: A shows the system in its ordinary authorized state; B shows the same system during the disputed access (a login prompt, an export in progress, an off-hours session).",
    clue: "Same door, different manner of entry — supports the authorization/gates chips; the picture never says whether the entry was lawful.",
    check: "Both must clearly be the same interface. B's access cues must be neutral (no red warning overlays, no hacker clichés).",
    deltaB: "This exhibit shows the same system interface as the counterpart, captured during a different session: the same screens and data, with neutral cues of an access event in progress.",
  },
  "generic-partial": {
    similar: "Overall composition and palette clearly derive from A.",
    differ: "A meaningful minority of the surface: some regions re-drawn, re-colored, or re-set.",
    clue: "B took a real but partial amount from A — the factor chips on the dossier decide how much matters.",
    check: "The pair must read as 'same work, partly re-dressed' — neither a clone nor a re-imagining.",
    deltaB: "This exhibit keeps the counterpart's overall composition and palette but visibly reworks part of the surface: several regions re-drawn or re-colored while the rest stays faithful.",
  },
};

// ---- doctrine overlays --------------------------------------------------------------
// Keyed by `controllingPrecedentId`. Adds doctrine-specific art direction on top of the
// archetype so, e.g., every Lotus drill actually shows a menu tree carried over.

export interface Overlay {
  /** Which archetype on-doctrine merits cases of this precedent use. */
  archetype: Archetype;
  /** Extra prompt fragment for Exhibit A. */
  a?: string;
  /** Extra prompt fragment for Exhibit B. */
  b?: string;
  /** Doctrine-specific clue refinement appended to the archetype clue. */
  clue?: string;
}

export const DOCTRINE_OVERLAY: Record<string, Overlay> = {
  "baker-selden": {
    archetype: "method-shared",
    a: "The page pairs explanatory prose with a blank ruled ledger/form grid.",
    b: "The same ruled grid logic — columns, totals, sequence — under different prose, headings, and typography.",
    clue: "The shared element is the bookkeeping SYSTEM and its blank forms — exactly what copyright cannot own.",
  },
  "feist-rural": {
    archetype: "facts-copied",
    a: "Dense alphabetized listing columns — names, addresses, numbers.",
    b: "The same listings absorbed into a visibly larger, differently-branded compilation.",
  },
  "sony-universal": {
    archetype: "verbatim-copy",
    a: "A broadcast image with over-the-air transmission cues.",
    b: "The same picture as a home recording — slight tape softness, otherwise identical.",
    clue: "The copy is perfect and total; what saves or damns it (private time-shift vs. sale) lives in the dossier chips, not the picture.",
  },
  "harper-row": {
    archetype: "fragment-taken",
    a: "A thick unpublished manuscript, its central confession passage visibly the typographic focal point.",
    b: "A newspaper/magazine page quoting exactly that focal passage, large.",
  },
  "campbell-acuff": {
    archetype: "transformative-rework",
    a: "Earnest, sincere cover design — wholesome and commercial.",
    b: "The same composition redone crude and mocking — a raucous send-up register.",
  },
  "rogers-koons": {
    // The engine authors satire cases as non-transformative (a faithful, wholesale
    // taking — often across media), so on canvas they read as COPIES, not reworks.
    archetype: "verbatim-copy",
    clue: "The taking is faithful and wholesale — this satire looks exactly as guilty as a bootleg. Whether 'commenting on society' excuses it is the Rulebook's satire line, never the picture.",
  },
  "ccnv-reid": {
    archetype: "verbatim-copy",
    a: "The commissioned work itself, presented as the commissioning party's exhibit.",
    b: "The very same work, presented from the maker's studio custody.",
    clue: "A and B are the SAME work — the fight is over who owns it (hire vs. independent contractor), which no picture can show. The art must stay a neutral twin pair.",
  },
  "lotus-borland": {
    archetype: "method-shared",
    a: "A spreadsheet screen with a deep, labeled command-menu hierarchy visible.",
    b: "A visibly different program whose menu tree matches the original's command hierarchy item for item.",
  },
  "suntrust-houghton": {
    archetype: "transformative-rework",
    a: "A romantic, nostalgic book jacket register.",
    b: "The same design inverted to a critical, unsparing register telling the other side.",
  },
  "bridgeport-dimension": {
    archetype: "fragment-taken",
    a: "A full album-side's artwork with a visible signature riff motif.",
    b: "A tiny slice of that motif, looped/repeated as a design element in a new work.",
    clue: "The taken piece is TINY — the doctrine asks whether any sample at all needs a license; the art shows the smallness.",
  },
  "jacobsen-katzer": {
    archetype: "verbatim-copy",
    a: "Source code with a prominent license/attribution header block at the top.",
    b: "The same code with the header block conspicuously absent.",
    clue: "The code is identical; the missing attribution header is the visible wound — the license conditions decide.",
  },
  "mattel-mga": {
    archetype: "generic-partial",
    a: "Rough preliminary concept sketches pinned as a sheet.",
    b: "Polished finished products clearly grown from those sketches.",
    clue: "B evolved from A — the fight is over who owned the sketch ideas (employment contract), which the dossier decides.",
  },
  "tetris-xio": {
    archetype: "method-shared",
    a: "A falling-block puzzle screen: distinct piece shapes, well proportions, preview panel.",
    b: "A different-looking build reproducing the same piece shapes, well geometry, and screen arrangement.",
    clue: "Game RULES are free; this pair shares the audiovisual LOOK — piece shapes, well size, layout — which is expression.",
  },
  "oracle-google-api": {
    archetype: "method-shared",
    a: "An API reference screen: package/class/method declaration tree, no implementation bodies.",
    b: "A different platform's code re-declaring the same names and structure over its own implementations.",
  },
  "cambridge-patton": {
    archetype: "fragment-taken",
    a: "A scholarly book, one chapter visibly marked within the whole.",
    b: "A course e-reserve screen offering exactly that limited chapter.",
    clue: "The amount is a limited chapter of a whole book — the picture shows the modest proportion.",
  },
  "drauglis-kappa": {
    archetype: "verbatim-copy",
    a: "A photographic print, credited on its own terms.",
    b: "The identical photo used as a commercial product cover, credit relegated to the back.",
    clue: "The photo is reused wholesale and credited — WHERE the credit sits and what the license demands decide, off-canvas.",
  },
  "star-athletica": {
    archetype: "method-shared",
    a: "A garment bearing bold stripe/chevron/color-block surface decoration.",
    b: "A rival garment of different cut carrying the identical decorative arrangement.",
    clue: "The DECORATION carries over, the useful garment does not — separability is the question; the art isolates the surface design as the shared element.",
  },
  "williams-gaye": {
    archetype: "transformative-rework",
    a: "A cover design radiating a distinct party-groove era mood.",
    b: "A new work with no copied lines yet unmistakably the same mood, energy, and texture.",
    clue: "NOTHING literal matches — only the feel. The pair must share atmosphere while sharing no drawn element; whether 'feel' is protectable is the doctrine.",
  },
  "genius-google": {
    archetype: "facts-copied",
    a: "A lyrics page with distinctive typographic apostrophe styling.",
    b: "A search-result box showing the same words, the telltale apostrophe pattern intact.",
    clue: "The same transcription surfaces verbatim (watermark and all) — but the WORDS belong to the songwriters; whose claim this is decides.",
  },
  "google-oracle": {
    archetype: "method-shared",
    a: "An API declaration tree on screen — names and structure only.",
    b: "A new platform re-declaring those names over visibly its own engine.",
  },
  "warhol-goldsmith": {
    archetype: "transformative-rework",
    a: "A studio portrait photograph, documentary register.",
    b: "The same portrait flattened, high-contrast, boldly recolored — an art-print register serving the same magazine-cover purpose.",
    clue: "The rework is aesthetically loud but serves the SAME licensing purpose — purpose, not style, decides; the art must show heavy restyle of an identical pose.",
  },
  "jack-daniels": {
    archetype: "brand-confusion",
    a: "A famous product's trade dress: bottle silhouette, label geometry.",
    // Pilot: without "three-dimensional retail product" B inherited A's flat print style.
    b: "A REAL three-dimensional retail product photographed like a store listing — a physical novelty item molded/manufactured in the famous product's silhouette and label geometry, wearing its own punning brand name, unmistakably merchandise for sale (not a print or poster).",
  },
  "alice-cls": {
    archetype: "abstract-patent",
    a: "A patent-style flowchart schematic of a generic intermediated process.",
    b: "A rival's operating platform screen performing those same generic steps.",
  },
  "waymo-uber": {
    archetype: "secret-exfiltration",
    a: "Confidential engineering files: sensor schematics, board layouts, test documents.",
    b: "The same schematics resident in another company's engineering environment.",
  },
  "van-buren": {
    archetype: "access-screens",
    a: "A restricted records database in ordinary authorized use.",
    b: "The same database mid-query in an off-book session.",
  },
  "tiffany-ebay": {
    archetype: "brand-confusion",
    a: "A luxury mark in its authentic presentation.",
    b: "A marketplace listing grid where that mark appears among third-party offers of varying authenticity.",
    clue: "The mark itself is genuine on both sides — the question is WHO must police the listings, decided in the dossier.",
  },
  "pepsico-redmond": {
    archetype: "secret-exfiltration",
    a: "Confidential strategy binders and pricing charts, orderly and sealed.",
    b: "A rival office where nothing carried over EXCEPT what a departing head could hold in mind — an empty desk, the same market on the whiteboard.",
    clue: "No files moved: B shows the same battlefield without the documents. Inevitable disclosure is the doctrine; the art shows absence, not theft.",
  },
  "hiq-linkedin": {
    archetype: "access-screens",
    a: "Public profile pages as any browser sees them.",
    b: "The same public pages flowing into a scraper's aggregate dashboard.",
  },
  "dupont-kolon": {
    archetype: "secret-exfiltration",
    a: "A proprietary manufacturing process document set.",
    b: "A newly built rival production line whose settings mirror those documents.",
  },
  "epic-tata": {
    archetype: "access-screens",
    a: "A credentialed support portal, documents behind a login.",
    b: "The same portal's documents amassed in a consultant's bulk download tray.",
  },
  "us-sinovel": {
    archetype: "secret-exfiltration",
    a: "Proprietary control source code on the owner's screen.",
    b: "The identical code running inside another company's turbine fleet console.",
  },
};

// ---- boss bespoke descriptions ------------------------------------------------------
// Hero art direction per boss, derived ONLY from the game's fictionalized captions —
// never the real artworks/brands the cases mirror. `a`/`b` REPLACE the caption-derived
// subject clause; archetype/overlay still supply the delta and validation.
//
// Boss `works` titles are often the REAL landmark titles ("String of Puppies",
// "Blurred Lines", "Java API") — those must never enter a prompt (fictional-names rule;
// fal's content filter actually blocked one). So bespoke rows suppress the data title;
// `titleA`/`titleB` opt back in with a safe fictional wordmark where baked text helps.

export interface Bespoke {
  a: string;
  b: string;
  titleA?: string;
  titleB?: string;
}

/**
 * Per-drill-case subject overrides — the drill analogue of BOSS_BESPOKE, used ONLY to
 * neutralize prompts whose case captions/summaries trip the provider content filter
 * (trophy-hunting, plantation-slavery, celebrity-portrait imagery). The doctrine clue
 * is unchanged; only the depicted subject is reworded to safe, generic language. Keyed
 * by case id; consumed exactly like BOSS_BESPOKE.
 */
export const SUBJECT_OVERRIDE: Record<string, Bespoke> = {
  // Plantation/"below stairs" framing + "unsparing" inversion tripped the filter.
  "L9-S21": {
    a: "An open printed book, a two-page spread of a genteel period estate drama, warm nostalgic jacket styling.",
    b: "A single widescreen film still restaging the same estate drama from the staff's downstairs vantage — same setting, plainer and more sober in tone. Absolutely no text or lettering anywhere in the image.",
  },
  // Star Athletica overlay hard-codes "garment"; this case is dinnerware. Override to match.
  "L17-S2": {
    a: "A product photograph of a decorative dinner plate with a hand-painted floral rim border, on a plain plinth. No text anywhere.",
    b: "A product photograph of a plainer discount dinner plate carrying the identical floral rim border arrangement, on a plain plinth. No text anywhere.",
  },
  // "Wildlife-Shooter / hunt / trophy" reads as animal harm. Neutralize to nature photography.
  "L21-S9": {
    a: "A glossy fine-art nature photograph of wildlife in a landscape, thin white border. No text anywhere.",
    b: "A gallery art object that reproduces that same wildlife-landscape composition as a mounted, annotated conceptual piece — identical composition, art-object surface. No text anywhere.",
  },
  // Generic studio portrait — benign, given a clean override to avoid repeat blocks.
  "L21-S21": {
    a: "A glossy studio portrait photograph of an anonymous seated figure, soft light, thin white border. No text anywhere.",
    b: "A genuinely different studio portrait of a different anonymous figure in a different pose and palette — an unrelated photograph. No text anywhere.",
  },
};

export const BOSS_BESPOKE: Record<string, Bespoke> = {
  "L1-BOSS": {
    titleA: "Selden's Condensed Ledger", titleB: "Baker's Ledger Companion",
    a: "An austere accountant's treatise open to a spread: dense explanatory prose on the left page, a pristine blank ledger grid of ruled columns and total boxes on the right.",
    b: "A rival publisher's plainer companion volume open to the same idea: different prose and headings, but the same column-and-totals ledger logic in its blank forms.",
  },
  "L2-BOSS": {
    titleA: "Rural White Pages", titleB: "Area-Wide Directory",
    a: "A thin small-town white-pages directory open to alphabetized subscriber columns — names, exchanges, numbers in strict order.",
    b: "A fatter regional directory whose columns visibly contain the same listings, swallowed into a bigger book with different branding.",
  },
  "L3-BOSS": {
    a: "A crisp broadcast-master film frame of a prime-time program, station-clean.",
    b: "The same frame as played back from a home videotape: identical picture, faint tape softness and tracking shimmer.",
  },
  "L4-BOSS": {
    titleA: "A Reckoning (manuscript)", titleB: "The Scoop Edition",
    a: "A thick unpublished presidential memoir manuscript, rubber-banded, its central confession page protruding as the visible heart.",
    b: "A rushed magazine spread quoting exactly that confession passage in large pull-quote type before the book ever shipped.",
  },
  "L5-BOSS": {
    titleA: "'Oh, Pretty Lady'", titleB: "'Pretty Lady (Crew Cut)'",
    a: "A tender, romantic rock-ballad single sleeve: an elegant photographed woman, soft-focus glamour, warm tones, earnest typography.",
    // Pilot ×2: "mocking register" alone kept rendering sincere. Name the devices —
    // in words the safety filter tolerates ("crude"/"rude face" got blocked).
    b: "The same sleeve layout redone as a goofy novelty parody: the elegant woman replaced by a wacky CARTOON caricature with exaggerated googly eyes and a huge grin, scrawled marker-pen typography over the same composition, clashing acid colors, cheap photocopied zine energy.",
  },
  "L6-BOSS": {
    // "postcard" invited baked captions twice in the pilot — keep it a plain photo.
    a: "A sentimental vintage studio photograph of a seated couple cradling an armful of identical puppies, gentle studio light, plain seamless backdrop.",
    b: "The same couple-and-puppies pose rendered as a large painted sculpture on a gallery plinth — identical arrangement, glossy kitsch surfaces.",
  },
  "L7-BOSS": {
    a: "A somber commissioned Nativity sculpture of homeless figures huddled over a steam grate, presented as the commissioning group's exhibit.",
    b: "The very same sculpture photographed in the sculptor's studio custody — identical work, different custody.",
  },
  "L8-BOSS": {
    a: "A veteran spreadsheet program's screen dominated by its deep labeled command-menu hierarchy.",
    b: "A visibly different rival program in compatibility mode: its own look, but the same command tree unfolding item for item.",
  },
  "L9-BOSS": {
    titleA: "'Gone with the Gale'", titleB: "'The Gale Done Gone'",
    a: "A plantation-romance epic's lush, nostalgic jacket: golden light over the great house.",
    b: "The same scene inverted: identical composition viewed from the quarters, unsparing palette, the romance stripped out.",
  },
  "L10-BOSS": {
    a: "A funk record sleeve built around one visible signature guitar-chord motif in its design.",
    b: "A film one-sheet where a tiny slice of that motif appears pitched down and looped as a repeating design element.",
  },
  "L11-BOSS": {
    titleA: "DecoderCommons",
    a: "Open-source decoder software on screen, a prominent license and contributors header block atop the code.",
    b: "A commercial suite showing the same code with the header block conspicuously gone.",
  },
  "L12-BOSS": {
    // "edgy fashion-doll" tripped the safety filter twice — neutral figurine language.
    a: "A pinned sheet of rough concept sketches for a line of stylized collectible toy figurines — confident pencil linework, margin notes, designer's tape at the corners.",
    b: "A glossy retail lineup of the finished collectible figurines unmistakably grown from those sketches, boxed-product photography.",
  },
  "L13-BOSS": {
    titleB: "Mino",
    a: "A falling-block puzzle screen: seven signature piece shapes in set colors, a tall well of exact proportions, ghost preview.",
    b: "A rival build with different chrome reproducing the same pieces, colors, well geometry, and arrangement exactly.",
  },
  "L14-BOSS": {
    a: "An API reference tree on screen: thousands of declaration lines, packages and method signatures, no bodies.",
    b: "A new mobile platform's code re-declaring the same tree, its own implementations beneath.",
  },
  "L15-BOSS": {
    titleB: "Course E-Reserves",
    a: "A stack of scholarly monographs, one chapter flagged within a whole volume.",
    b: "A university e-reserves screen offering exactly that flagged chapter to one course.",
  },
  "L16-BOSS": {
    a: "An aerial suburb photograph presented as a print, shared-license markings in its own margin.",
    b: "A commercial street atlas whose cover is that identical photograph, the credit visible only on the back panel.",
  },
  "L17-BOSS": {
    a: "A cheer uniform mannequin bearing bold registered stripes, chevrons, and color blocks.",
    b: "A rival uniform of different cut carrying the identical decorative arrangement.",
  },
  "L18-BOSS": {
    a: "A soul-classic sleeve radiating a packed-party groove: era typography, sweat-warm palette.",
    b: "A modern hit's sleeve sharing not one drawn element yet unmistakably the same party heat, energy, and texture.",
  },
  "L19-BOSS": {
    a: "A lyrics-site page, its transcription set in distinctive alternating curly-and-straight apostrophes.",
    b: "A search-results answer box showing the same words, the telltale apostrophe pattern intact.",
  },
  "L20-BOSS": {
    a: "The established language's API declaration tree on screen — names, structure, organization.",
    b: "A new phone platform re-declaring those names above an engine that is visibly its own.",
  },
  "L21-BOSS": {
    a: "A stark black-and-white studio portrait photograph of a musician, documentary register.",
    b: "The same pose flattened to high-contrast silkscreen blocks in loud orange — an identical face, an art-print skin, sold to the same kind of magazine cover.",
  },
  "L22-BOSS": {
    titleA: "OLD TENNESSEE", titleB: "Bad Beagle",
    a: "A famous square whiskey bottle with black-and-white label trade dress, product-photo formal.",
    b: "A squeaky rubber dog toy wearing that same square silhouette and label geometry, punning fictional name legible, sold as its maker's own product.",
  },
  "L23-BOSS": {
    a: "A patent-style flowchart schematic: boxes and arrows of a generic hold-and-settle escrow process on paper.",
    b: "A bank platform screen executing those same steps as a live clearing dashboard.",
  },
  "L24-BOSS": {
    a: "A confidential engineering trove: LiDAR schematics, circuit boards, test binders, all badged and orderly.",
    b: "The same schematics pinned in a startup's garage-lab war room, absorbed into a ride-hailing giant's program.",
  },
  "L25-BOSS": {
    a: "A law-enforcement plate database in ordinary authorized use, routine and institutional.",
    b: "The identical database mid-search in an after-hours session, one plate queried for private reasons.",
  },
  "L26-BOSS": {
    a: "A luxury jeweler's mark in flawless authentic presentation.",
    b: "An auction-site results grid where that mark repeats across third-party listings of visibly uneven quality.",
  },
  "L27-BOSS": {
    a: "Sealed strategy binders and pricing architecture charts of a beverage giant, confidential stamps and order.",
    b: "A rival sports-drink division's office: same market mapped on the whiteboard, an executive's empty inbox — nothing carried but a mind.",
  },
  "L28-BOSS": {
    a: "Public professional profiles as any browser renders them, open and ordinary.",
    b: "The same profiles streaming into a scraper's aggregate analytics dashboard after a cease-and-desist.",
  },
  "L29-BOSS": {
    a: "A para-aramid fiber process document set: reactor settings, line diagrams, decades of know-how.",
    b: "A rival fiber line abroad whose posted settings and line layout mirror those documents.",
  },
  "L30-BOSS": {
    a: "A credentialed support portal, its document library gated behind a login.",
    b: "A consultant's bulk-download tray heaped with that library's confidential files.",
  },
  "L31-BOSS": {
    a: "Turbine ride-through control source code on the owner's development screen.",
    b: "The identical code scrolling inside a foreign turbine fleet's field console.",
  },
};

// ---- tiers & pilot ------------------------------------------------------------------

export type Tier = "P0" | "P0b" | "P1" | "P2";

/** How many leading synopses of each master pool land in P1 (pools open with their contrast pair + on-doctrine cases). */
export const P1_SYNOPSES_PER_MASTER = 8;

/**
 * The pilot batch (user-approved: ≤ 20 instant credits). 10 pairs covering the
 * archetype × medium matrix; `diptych` pairs render as ONE 2:1 generation split at the
 * gutter (1 credit), others as two generations sharing a seed (2 credits) → 17 credits.
 */
export const PILOT: { caseId: string; mode: "pair" | "diptych"; why: string }[] = [
  { caseId: "L1-S2", mode: "pair", why: "photo · verbatim-copy · copy gate" },
  { caseId: "L1-S1", mode: "diptych", why: "form · method-shared · diptych trial on the lines layout" },
  { caseId: "L2-S1", mode: "pair", why: "book→code · facts-copied · cross-kind" },
  { caseId: "L3-S3", mode: "diptych", why: "album · neutral-threshold (forged seal) · diptych trial on canvas layout" },
  { caseId: "L4-S1", mode: "pair", why: "book · fragment-taken (heart of unpublished work)" },
  { caseId: "L5-BOSS", mode: "pair", why: "album · transformative-rework · boss bespoke" },
  { caseId: "L6-BOSS", mode: "pair", why: "photo→sculpture · kind-mismatch · manual-check path" },
  { caseId: "L8-S44", mode: "pair", why: "code · independent-creation · distinct-seed divergence gate" },
  { caseId: "L13-BOSS", mode: "diptych", why: "code · method-shared (game look) · diptych trial on screens" },
  { caseId: "L22-S1", mode: "pair", why: "logo→sculpture · trademark brand-confusion · Ideogram text strength" },
];
