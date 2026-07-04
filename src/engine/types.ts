/**
 * Precedent, Please — content & engine schema (DESIGN.md §9).
 *
 * Everything the game grades is authored data; a pure function (`evaluate`)
 * grades it. No randomness beyond a seeded shuffle, no model, no API.
 *
 * This file is the single source of truth for the content schema. `docs/CASE_TEMPLATE.md`
 * describes these same shapes in prose for case authors.
 */

/** The three stamps the examiner can slam down (DESIGN.md §1). */
export type Ruling = "INFRINGES" | "FAIR_USE" | "DISMISS";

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
}

/**
 * The four fair-use factors (1976 Act §107), authored as booleans and surfaced
 * to the player as plain-language chips (DESIGN.md §3). Chip labels live in
 * `factors.ts` so the same data renders casual or authentic.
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
 * Before `precedentId` is unlocked, `Case.baselineRuling` controls; after, `ruling`
 * controls. For cases that never flip, omit this and `baselineRuling` is the answer.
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
  /** Diegetic filing year (drives the date-checker vs. the term clock). */
  year: number;
  /** One-line plain-language framing shown at the top of the dossier. */
  summary: string;

  works: { original: Exhibit; accused: Exhibit };
  factors: Factors;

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

  /** The precedent that actually controls the merits, for the epilogue reveal. */
  controllingPrecedentId?: string;

  /** Correct stamp under the baseline (Day-1) rulebook, before any flip unlocks. */
  baselineRuling: Ruling;
  /** If present, the ruling once `flip.precedentId` is unlocked. */
  flip?: Flip;

  /** AI-era case: no fixed answer — graded on internal consistency (DESIGN.md §6). */
  isOpen?: boolean;

  /** Obra-Dinn-style reveal shown after the player rules (DESIGN.md §5.4). */
  epilogue: {
    /** The real case this mirrored, e.g. "Feist v. Rural (1991)". */
    realCase: string;
    /** What really happened and its cultural fallout. */
    text: string;
  };

  /**
   * If set, a SLIP OPINION hands down these precedents *before* this case is
   * presented in the docket — the morning-bulletin beat (DESIGN.md §4).
   */
  unlocksBefore?: string[];
}
