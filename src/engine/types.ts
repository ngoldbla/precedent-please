/**
 * Precedent, Please — content & engine schema (DESIGN.md §9).
 *
 * Everything the game grades is authored data; a pure function (`evaluate`)
 * grades it. No randomness beyond a seeded shuffle, no model, no API.
 *
 * This file is the single source of truth for the content schema. `docs/CASE_TEMPLATE.md`
 * describes these same shapes in prose for case authors.
 */

/**
 * The three stamps the examiner can slam down (DESIGN.md §1). These are also the
 * three regime-agnostic outcome SLOTS: `INFRINGES` = the claim succeeds (liable),
 * `FAIR_USE` = an affirmative defense controls, `DISMISS` = no valid claim at all.
 * Each `Regime` gives these slots its own on-screen faces (see `regimes.ts`), but the
 * grader (`resolveRuling`) only ever moves between these three values.
 */
export type Ruling = "INFRINGES" | "FAIR_USE" | "DISMISS";

/**
 * The body of law a case is decided under. Copyright is the original (and default)
 * regime; the cross-IP regimes reuse the same three-slot grader with their own stamp
 * faces, evidence chips, threshold phrasings, and Rulebook pages (docs/CASE_FACTORY.md
 * §3a, Option B). Absent on a case/level/precedent means `"copyright"`.
 */
export type Regime =
  | "copyright"
  | "trademark"
  | "patent"
  | "trade-secret"
  | "cfaa";

/** Career eras — the chronological arc the Rulebook grows across (DESIGN.md §4). */
export type Era =
  | "FOUNDATIONS"
  | "1980s"
  | "1990s"
  | "2000s"
  | "2010s"
  | "2020s"
  | "AI_ERA";

/**
 * A Rulebook page. Baseline rules ship unlocked on Day 1; precedent rules are
 * handed down mid-career via a SLIP OPINION and can `narrows`/`overrules` earlier
 * law — which re-grades what "correct" means (DESIGN.md §4).
 *
 * `realCase` is the real precedent this page teaches. Per the legibility contract
 * (DESIGN.md §3) the player never needs to recognize it — it surfaces only in the
 * Rulebook flavor and the epilogue reveal.
 */
export interface Precedent {
  id: string;
  /** Rulebook page title, e.g. "The Facts Rule". */
  title: string;
  era: Era;
  /** The body of law this page belongs to (default `"copyright"`). Scopes the Rulebook. */
  regime?: Regime;
  /** True for the Day-1 starting rulebook; false for precedents that unlock later. */
  baseline: boolean;
  /** Plain-language statement of the rule (casual mode). */
  plainText: string;
  /** Full doctrinal statement (authentic mode toggle, DESIGN.md §3). */
  authenticText: string;
  /** The real case this page is drawn from, revealed as flavor / in the Casebook. */
  realCase?: string;
  year?: number;
  /** A real quote used as Rulebook flavor / rhetoric (DESIGN.md §5.3). */
  realQuote?: string;
  /** Ids of precedents this one narrows (still good law, but limited). */
  narrows?: string[];
  /** Ids of precedents this one overrules outright. */
  overrules?: string[];
}

/**
 * One exhibit in the gallery: "The Work" (original) or the "Accused Work".
 * Rendered inside an `exhibit-frame` container — the frame is art, the contents
 * are DOM (DESIGN.md §11). `motif` drives a CSS/SVG treatment, never a bespoke image.
 */
export interface Exhibit {
  title: string;
  /** What kind of work, for the CSS motif inside the frame. */
  kind: "album" | "code" | "book" | "photo" | "sculpture" | "film" | "logo" | "form";
  /** One-line description shown under the frame. */
  caption: string;
  /** Optional year printed on the exhibit tag (drives the date-checker). */
  year?: number;
  /**
   * Optional baked-art key (relative to `public/art/exhibits/`, no extension) for a
   * bespoke exhibit image. Absent ⇒ the procedural floor renders (`exhibitArt.ts`).
   * Usually left to the generated manifest; author it only for hero/boss cases.
   */
  art?: string;
}

/**
 * How a chip's YES/NO reads for the outcome: a YES either pushes toward a defense
 * (the FAIR_USE slot) or toward liability (the INFRINGES slot). Regime-neutral so the
 * copyright fair-use chips and the cross-IP chips share one vocabulary.
 */
export type ChipValence = "favors-defense" | "favors-liability";

/**
 * A pre-baked evidence chip a non-copyright regime supplies directly on a `Case`
 * (`factorChips`), instead of the copyright `Factors` object that `chipsFor` walks.
 * Same on-screen shape as a copyright factor chip; the regime authors the labels.
 */
export interface FactorChip {
  /** Stable id, referenced by `decisiveFactorKeys`. */
  key: string;
  casual: string;
  authentic: string;
  valence: ChipValence;
  value: boolean;
}

/**
 * The four fair-use factors (1976 Act §107), authored as booleans and surfaced
 * to the player as plain-language chips (DESIGN.md §3). Chip labels live in
 * `factors.ts` so the same data renders casual or authentic. Copyright cases carry
 * this; cross-IP cases carry `factorChips` instead.
 */
export interface Factors {
  /** Factor 1 — purpose & character. */
  purpose: {
    /** "Made money from it?" */
    commercial: boolean;
    /** "Changed its meaning?" — the transformative question. */
    transformative: boolean;
  };
  /** Factor 2 — nature of the work. */
  nature: {
    /** "Was the original creative (vs. just facts)?" */
    creative: boolean;
    /** "Was the original still unpublished?" */
    unpublished: boolean;
  };
  /** Factor 3 — amount & substantiality. */
  amount: {
    /** "Copied a lot?" */
    substantial: boolean;
    /** "Copied the heart of the work?" */
    heart: boolean;
  };
  /** Factor 4 — market effect. */
  market: {
    /** "Replaces the original on the market?" */
    substitutes: boolean;
  };
}

/**
 * A registration certificate exhibit (DESIGN.md §2). A forged/invalid seal is a
 * DISMISS discrepancy — the copyright analogue of a forged passport seal.
 */
export interface Registration {
  /** The party named as the owner on the certificate. */
  registrant: string;
  /** Registration number printed on the certificate. */
  number: string;
  year: number;
  /** False if the seal is forged / the certificate is invalid on its face. */
  valid: boolean;
}

/**
 * A case flips to a different ruling once its controlling precedent is handed
 * down. This is the "same facts, different answer" engine of the genre and an
 * honest model of time-bound law (DESIGN.md §4, §5.2).
 *
 * A case carries an ordered list of flips. `resolveRuling` starts from
 * `baselineRuling` and applies each flip whose `precedentId` is active, in order,
 * so the **last** active flip wins. That models a later precedent **narrowing** an
 * earlier one: e.g. a case reads FAIR_USE once Campbell (parody) is canonized, then
 * flips again to INFRINGES once Rogers v. Koons (satire ≠ parody) narrows it.
 */
export interface Flip {
  precedentId: string;
  ruling: Ruling;
}

/**
 * A fictional, legible dispute the player actually decides. The real precedent it
 * mirrors lives in the Rulebook and the epilogue — never as a win requirement
 * (DESIGN.md §3). Every correct ruling is derivable from the on-desk evidence +
 * the currently-unlocked Rulebook.
 */
export interface Case {
  id: string;
  /** `PLAINTIFF v. DEFENDANT`. */
  caption: string;
  era: Era;
  /**
   * The body of law this case is decided under (default `"copyright"`). Drives the
   * stamp faces, evidence-chip vocabulary, threshold phrasings, and Rulebook shown on
   * the desk — never the grader, which only sees `baselineRuling` + `flips`.
   */
  regime?: Regime;
  /** Diegetic filing year (drives the date-checker vs. the term clock). */
  year: number;
  /** One-line plain-language framing shown at the top of the dossier. */
  summary: string;

  works: { original: Exhibit; accused: Exhibit };
  /** The copyright fair-use factors (copyright cases). Cross-IP cases use `factorChips`. */
  factors?: Factors;
  /**
   * Pre-baked evidence chips for a non-copyright regime (used instead of `factors`).
   * `decisiveFactorKeys` marks which of these decide the case, exactly as for factors.
   */
  factorChips?: FactorChip[];

  // ---- Threshold ("DISMISS discrepancy") predicates (DESIGN.md §2 table) ----
  /** Is the asserted work copyrightable expression at all? (idea/method/blank form → false) */
  copyrightable: boolean;
  /** Is the copyright still in force, or has the term expired into the public domain? */
  inPublicDomain: boolean;
  /** Does the plaintiff actually own the right (unbroken chain of title)? */
  ownershipValid: boolean;
  /** Does the accused work predate the "original"? (independent creation) */
  accusedPredatesOriginal: boolean;
  /** Is this really a trademark/patent claim in the wrong venue? */
  wrongBodyOfLaw: boolean;
  /** The registration certificate on the desk (optional). */
  registration?: Registration;

  // ---- The claim (DESIGN.md §2) ----
  claim: {
    text: string;
    /** A precedent the plaintiff/defendant cites — which may be misapplied. */
    citedPrecedentId?: string;
    /** False when the citation is a gotcha (e.g. Campbell cited for non-parody). */
    citedCorrectly?: boolean;
  };

  /**
   * The precedent that actually controls the merits. Used for the epilogue reveal
   * and, when the ruling isn't a threshold DISMISS, to source the plain-language
   * reason from that precedent's holding (see `explainRuling`).
   */
  controllingPrecedentId?: string;

  /** Correct stamp under the permanent rulebook alone, before any flip applies. */
  baselineRuling: Ruling;
  /** Ordered flips; the last one whose precedent is active wins (see `Flip`). */
  flips?: Flip[];

  /**
   * Authoring aid / machine-checked answer key (docs/CASE_FACTORY.md §5, Stage 2):
   * the stamp the author intends under this case's level active rulebook
   * (permanent-so-far + working rule). A content-integrity test asserts
   * `resolveRuling(case, activeDuring(level)) === intendedRuling`, so a pool case whose
   * skeleton (`baselineRuling` + `flips`) does not actually grade to the intended
   * answer fails CI instead of shipping. Required on generated master-pool cases.
   */
  intendedRuling?: Ruling;

  /**
   * The fair-use factor chips that actually decide this case, by their `chipsFor`
   * key (e.g. "purpose.transformative"). On a merits case these are surfaced with a
   * "decides this" marker and the rest are muted (DESIGN.md §3; README P1 "chips are
   * shown even when they don't decide"). Optional — an unauthored case renders all
   * factor chips plainly.
   */
  decisiveFactorKeys?: string[];

  /** AI-era case: no fixed answer — graded on internal consistency (DESIGN.md §6). */
  isOpen?: boolean;

  /** A boss case — the real landmark, presented with high-bench ceremony. */
  isBoss?: boolean;

  /**
   * Obra-Dinn-style reveal (DESIGN.md §5.4). Required on bosses (shown after the
   * ruling); optional on drill synopses, which get only a compact result flash.
   */
  epilogue?: {
    /** The real case this mirrored, e.g. "Feist v. Rural (1991)". */
    realCase: string;
    /** What really happened and its cultural fallout. */
    text: string;
  };
}

/**
 * A level: one doctrine, drilled then decided (DESIGN.md §4, §8). The player
 * scrutinizes the `synopses` against the rulebook until mastery, then faces the
 * `boss` — the real landmark case. A correct boss ruling canonizes `canonizes`
 * into the permanent rulebook, which may `narrows`/`overrules` earlier law.
 */
export interface Level {
  id: string;
  title: string;
  era: Era;
  /** The body of law this level is decided under (default `"copyright"`). */
  regime?: Regime;
  /** The provisional working rule in force during this level (id into PRECEDENTS). */
  workingPrecedentId: string;
  /** The drill: fictional analogues graded under permanent + working rules. */
  synopses: Case[];
  /** The real landmark case that ends the level. */
  boss: Case;
  /** Precedent id made permanent when the boss is decided correctly. */
  canonizes: string;
}
