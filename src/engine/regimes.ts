/**
 * The regime registry (docs/CASE_FACTORY.md §3a, Option B).
 *
 * The game grades every case with ONE deterministic three-slot grader
 * (`resolveRuling` → `INFRINGES | FAIR_USE | DISMISS`). What changes between bodies of
 * law — copyright, trademark, patent, trade secret, CFAA — is purely *presentation*:
 * the stamp faces, the evidence-chip vocabulary, the threshold ("DISMISS discrepancy")
 * phrasings, and which Rulebook page each gate puts in play. This module is the single
 * source of that per-regime vocabulary; nothing here touches correctness.
 *
 * The three canonical SLOTS (the `Ruling` values) read, per regime:
 *   - INFRINGES  → the claim succeeds (liable / infringing / misappropriated / unauthorized)
 *   - FAIR_USE   → an affirmative DEFENSE controls (fair use / non-infringing / independent dev / authorized)
 *   - DISMISS    → no valid claim at all (a threshold gate trips: unprotectable, expired,
 *                  no ownership, priority/independent, wrong division, forged seal)
 *
 * Per the locked design, "invalid / no violation / not a secret / no mark" is a threshold
 * failure and rides the DISMISS slot; the FAIR_USE slot is reserved for a true defense.
 *
 * The copyright entry mirrors the previously-hardcoded strings verbatim (StampBar,
 * `thresholdReason`, `thresholdChip`, `precedentsInPlay`, the Sony fair-use lock), so
 * copyright behavior is unchanged.
 */

import type { Regime, Ruling } from "./types";

/**
 * The six threshold gates, in the SAME priority order `thresholdReason`/`thresholdChip`
 * walk them. Each maps 1:1 onto a boolean on `Case`:
 *   protectability = !copyrightable      validity     = inPublicDomain
 *   ownership      = !ownershipValid      priority     = accusedPredatesOriginal
 *   venue          = wrongBodyOfLaw       registration = registration && !registration.valid
 */
export type Gate =
  | "protectability"
  | "validity"
  | "ownership"
  | "priority"
  | "venue"
  | "registration";

export const GATE_ORDER: readonly Gate[] = [
  "protectability",
  "validity",
  "ownership",
  "priority",
  "venue",
  "registration",
];

/** The on-screen face of one stamp slot for a regime. */
export interface StampFace {
  label: string;
  hint: string;
}

/** How a tripped gate reads: the reversal reason + the desk chip (casual/authentic). */
export interface ThresholdPhrasing {
  reason: string;
  casual: string;
  authentic: string;
}

export interface RegimeSpec {
  id: Regime;
  /** Division name, shown in the rotation briefing. */
  department: string;
  /** The three slot faces, keyed by the canonical `Ruling` value. */
  stamps: Record<Ruling, StampFace>;
  /**
   * The FAIR_USE (defense) slot is locked until this precedent is active. Copyright
   * locks it until Sony's Time-Shift Rule; the cross-IP regimes leave it open.
   */
  defenseUnlockedBy?: string;
  /** The note shown on the locked defense stamp (copyright: "Unlocks in Docket 3"). */
  defenseLockNote?: string;
  /** The "always in play" anchor rule (copyright: R-COPYING). */
  primaryRuleId: string;
  /** The Rulebook page each tripped gate puts in play (all same-regime precedent ids). */
  gateRuleId: Record<Gate, string>;
  /** The reversal reason + desk chip for each gate. */
  thresholds: Record<Gate, ThresholdPhrasing>;
}

// ===========================================================================
// COPYRIGHT — verbatim port of the previously-hardcoded strings.
// ===========================================================================
const copyright: RegimeSpec = {
  id: "copyright",
  department: "Copyright Division",
  stamps: {
    INFRINGES: { label: "Infringes", hint: "Copying + no defense holds" },
    FAIR_USE: { label: "Fair use", hint: "Copying, but a defense controls" },
    DISMISS: { label: "Dismiss", hint: "No valid claim at all" },
  },
  defenseUnlockedBy: "sony-universal",
  defenseLockNote: "Unlocks in Docket 3",
  primaryRuleId: "R-COPYING",
  gateRuleId: {
    protectability: "baker-selden",
    validity: "R-TERM",
    ownership: "R-OWNERSHIP",
    priority: "R-INDEPENDENT",
    venue: "R-VENUE",
    registration: "R-REGISTRATION",
  },
  thresholds: {
    protectability: {
      reason: "Not copyrightable — this is an idea, method, or blank form, not protected expression.",
      casual: "A method or blank form, not real expression?",
      authentic: "Idea / method, not expression (§102b)",
    },
    validity: {
      reason: "The copyright term has expired. This work is in the public domain — free to use.",
      casual: "Copyright term already expired?",
      authentic: "Term expired — public domain (§302)",
    },
    ownership: {
      reason: "Broken chain of title — the plaintiff does not actually own this right.",
      casual: "Broken chain of title — wrong owner?",
      authentic: "Ownership / standing defective",
    },
    priority: {
      reason: "The accused work predates the 'original.' No copying is possible — independent creation.",
      casual: "The accused work was made first?",
      authentic: "Independent creation — accused predates",
    },
    venue: {
      reason: "Wrong body of law — this is a trademark/patent complaint, not copyright.",
      casual: "Really a brand / trademark dispute?",
      authentic: "Trademark — wrong body of law",
    },
    registration: {
      reason: "The registration certificate is forged or invalid on its face.",
      casual: "Registration seal forged?",
      authentic: "Registration invalid on its face",
    },
  },
};

// ===========================================================================
// TRADEMARK — likelihood of confusion vs. nominative/expressive fair use.
// ===========================================================================
const trademark: RegimeSpec = {
  id: "trademark",
  department: "Trademark Division",
  stamps: {
    INFRINGES: { label: "Confusing", hint: "A valid mark, used as a source ID — likely confusion" },
    FAIR_USE: { label: "Nominative", hint: "Expressive / nominative / descriptive fair use controls" },
    DISMISS: { label: "No mark", hint: "Generic, abandoned, senior user, or wrong division" },
  },
  primaryRuleId: "TM-CONFUSION",
  gateRuleId: {
    protectability: "TM-DISTINCTIVE",
    validity: "TM-ABANDONMENT",
    ownership: "TM-OWNERSHIP",
    priority: "TM-SENIORITY",
    venue: "TM-VENUE",
    registration: "TM-SEAL",
  },
  thresholds: {
    protectability: {
      reason: "Not a protectable mark — the term is generic or purely functional. No trademark rights attach.",
      casual: "Just a generic name, not a real brand?",
      authentic: "Generic / functional — unprotectable",
    },
    validity: {
      reason: "The mark was abandoned — dropped from use, or become generic. It is no longer protectable.",
      casual: "Brand abandoned or gone generic?",
      authentic: "Abandonment / genericide",
    },
    ownership: {
      reason: "The plaintiff does not own the mark — no valid assignment or registration standing.",
      casual: "Broken chain — wrong owner of the mark?",
      authentic: "Mark ownership / standing defective",
    },
    priority: {
      reason: "A rival used the mark first — the plaintiff is the junior user. No priority, no claim.",
      casual: "Someone else used the brand first?",
      authentic: "Senior user prevails — no priority",
    },
    venue: {
      reason: "Wrong division — this is really a copyright or patent complaint, not a trademark one.",
      casual: "Really a copyright / patent dispute?",
      authentic: "Copyright / patent — wrong division",
    },
    registration: {
      reason: "The registration certificate for the mark is forged or invalid on its face.",
      casual: "Mark registration seal forged?",
      authentic: "Registration invalid on its face",
    },
  },
};

// ===========================================================================
// PATENT — infringement (claim coverage) vs. non-infringement; invalidity → DISMISS.
// ===========================================================================
const patent: RegimeSpec = {
  id: "patent",
  department: "Patent Division",
  stamps: {
    INFRINGES: { label: "Infringes", hint: "A valid claim, read on by the accused device" },
    FAIR_USE: { label: "Non-infringing", hint: "Outside the claims / exhausted — a defense controls" },
    DISMISS: { label: "Invalid", hint: "Abstract, anticipated, expired, or wrong division" },
  },
  primaryRuleId: "PAT-CLAIMS",
  gateRuleId: {
    protectability: "alice-cls",
    validity: "PAT-TERM",
    ownership: "PAT-OWNERSHIP",
    priority: "PAT-NOVELTY",
    venue: "PAT-VENUE",
    registration: "PAT-GRANT",
  },
  thresholds: {
    protectability: {
      reason: "Invalid — an abstract idea on a generic computer is not patent-eligible under §101.",
      casual: "Just an abstract idea on a generic computer?",
      authentic: "Ineligible subject matter (§101)",
    },
    validity: {
      reason: "The patent term has run — the invention is in the public domain, free for anyone to practice.",
      casual: "Patent term already expired?",
      authentic: "Term expired — public domain",
    },
    ownership: {
      reason: "Broken chain of title — the plaintiff is not the assignee and cannot sue on the patent.",
      casual: "Broken chain — wrong owner of the patent?",
      authentic: "Assignee / standing defective",
    },
    priority: {
      reason: "Anticipated — the prior art predates the filing. The claimed invention is not novel (§102).",
      casual: "Prior art came before the filing?",
      authentic: "Anticipated by prior art (§102)",
    },
    venue: {
      reason: "Wrong division — this is really a copyright or trademark complaint, not a patent one.",
      casual: "Really a copyright / trademark dispute?",
      authentic: "Copyright / trademark — wrong division",
    },
    registration: {
      reason: "The patent grant certificate is forged or invalid on its face.",
      casual: "Patent grant seal forged?",
      authentic: "Grant invalid on its face",
    },
  },
};

// ===========================================================================
// TRADE SECRET — misappropriation by improper means vs. independent development.
// ===========================================================================
const tradeSecret: RegimeSpec = {
  id: "trade-secret",
  department: "Trade Secrets Division",
  stamps: {
    INFRINGES: { label: "Misappropriated", hint: "A protected secret taken by improper means" },
    FAIR_USE: { label: "Fair means", hint: "Reverse-engineered or independently developed" },
    DISMISS: { label: "Not secret", hint: "Public knowledge, no ownership, or wrong division" },
  },
  primaryRuleId: "TS-MISAPPROP",
  gateRuleId: {
    protectability: "TS-SECRECY",
    validity: "TS-PUBLIC",
    ownership: "TS-OWNERSHIP",
    priority: "TS-PRIORITY",
    venue: "TS-VENUE",
    registration: "TS-SEAL",
  },
  thresholds: {
    protectability: {
      reason: "Not a trade secret — the information is publicly known or readily ascertainable. Nothing to protect.",
      casual: "Public knowledge, not a real secret?",
      authentic: "Not secret — readily ascertainable",
    },
    validity: {
      reason: "The secret has since become public — disclosed and un-protectable. The claim fails.",
      casual: "Secret already leaked to the public?",
      authentic: "Secrecy lost — now public",
    },
    ownership: {
      reason: "The plaintiff does not own the secret — no valid claim of ownership or standing.",
      casual: "Broken chain — wrong owner of the secret?",
      authentic: "Ownership / standing defective",
    },
    priority: {
      reason: "The defendant developed it independently, and earlier — no secret was taken.",
      casual: "Defendant built it first, on their own?",
      authentic: "Independent development — earlier",
    },
    venue: {
      reason: "Wrong division — this is really a copyright or patent complaint, not a trade-secret one.",
      casual: "Really a copyright / patent dispute?",
      authentic: "Copyright / patent — wrong division",
    },
    registration: {
      reason: "The confidentiality certificate on the desk is forged or invalid on its face.",
      casual: "Confidentiality seal forged?",
      authentic: "Confidentiality record invalid",
    },
  },
};

// ===========================================================================
// CFAA — access without authorization vs. authorized use (gates-up-or-down).
// ===========================================================================
const cfaa: RegimeSpec = {
  id: "cfaa",
  department: "Computer Access Division",
  stamps: {
    INFRINGES: { label: "Unauthorized", hint: "Broke through a gate they had no right to open" },
    FAIR_USE: { label: "Authorized", hint: "Within authorization — a defense controls" },
    DISMISS: { label: "No violation", hint: "Authorized access, public data, or wrong division" },
  },
  primaryRuleId: "CFAA-ACCESS",
  gateRuleId: {
    protectability: "CFAA-COVERAGE",
    validity: "van-buren",
    ownership: "CFAA-STANDING",
    priority: "CFAA-PRIOR",
    venue: "CFAA-VENUE",
    registration: "CFAA-CREDENTIAL",
  },
  thresholds: {
    protectability: {
      reason: "Not covered — public data on an open site is not a protected computer under the Act.",
      casual: "Public site anyone can visit?",
      authentic: "No access restriction — outside the CFAA",
    },
    validity: {
      reason: "No violation — the access was authorized. Misusing an authorized purpose is not exceeding access (gates-up-or-down).",
      casual: "Only the purpose was improper, not the access?",
      authentic: "Authorized access — gates-up (Van Buren)",
    },
    ownership: {
      reason: "No standing — the plaintiff is not the owner or operator of the system accessed.",
      casual: "Not the owner of the system?",
      authentic: "Standing defective — not the operator",
    },
    priority: {
      reason: "The access predates any restriction — there was no gate in place to exceed.",
      casual: "Accessed it before any restriction existed?",
      authentic: "Access predates the restriction",
    },
    venue: {
      reason: "Wrong division — this is really a copyright or trade-secret complaint, not a computer-access one.",
      casual: "Really a copyright / trade-secret dispute?",
      authentic: "Copyright / trade-secret — wrong division",
    },
    registration: {
      reason: "The access-authorization record on the desk is forged or invalid on its face.",
      casual: "Access credential forged?",
      authentic: "Authorization record invalid",
    },
  },
};

/** Every body of law the game can adjudicate, keyed by `Regime`. */
export const REGIMES: Record<Regime, RegimeSpec> = {
  copyright,
  trademark,
  patent,
  "trade-secret": tradeSecret,
  cfaa,
};

/** The presentation spec for a case/level's regime (default `"copyright"`). */
export const regimeOf = (regime?: Regime): RegimeSpec => REGIMES[regime ?? "copyright"];
