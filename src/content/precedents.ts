/**
 * The Rulebook (DESIGN.md §4).
 *
 * Two tiers:
 *
 *  - **Baseline grammar** (`baseline: true`) — the threshold "document grammar"
 *    the examiner always has: copying, term, ownership, independence, venue,
 *    registration. Present from the first level, permanent.
 *
 *  - **Boss precedents** (`baseline: false`) — the six landmark doctrines. Each is
 *    a level's *working rule* (provisional) while it is drilled, and becomes
 *    permanent only when the player decides that level's boss (the real case).
 *
 * Every page teaches a real case, but the player never needs to recognize it
 * (DESIGN.md §3) — the real case is revealed when the boss is beaten.
 */

import type { Precedent } from "../engine/types";
import { MASTER_PRECEDENTS, MASTER_BASELINE_PRECEDENTS } from "./masters/registry";

export const PRECEDENTS: Precedent[] = [
  // ---------------------------------------------------------------------------
  // Baseline grammar — the starting rulebook (always in force).
  // ---------------------------------------------------------------------------
  {
    id: "R-COPYING",
    title: "The Copying Rule",
    era: "FOUNDATIONS",
    baseline: true,
    plainText:
      "If protected expression was copied and no defense applies, the claim succeeds. INFRINGES.",
    authenticText:
      "Copying of protected expression, proven by access plus substantial similarity and unexcused by any statutory or judge-made defense, constitutes infringement.",
  },
  {
    id: "R-TERM",
    title: "The Clock Rule",
    era: "FOUNDATIONS",
    baseline: true,
    plainText:
      "Copyright does not last forever. When the term runs out the work falls into the public domain — free to use. An expired copyright means DISMISS.",
    authenticText:
      "Copyright endures for a limited term (here, the Bureau's satirical 'Life + 500 years'). On expiry the work enters the public domain and may be freely used by anyone.",
  },
  {
    id: "R-OWNERSHIP",
    title: "The Ownership Rule",
    era: "FOUNDATIONS",
    baseline: true,
    plainText:
      "The plaintiff must actually own the right they are suing over. If the certificate names someone else, or the chain of title is broken, DISMISS.",
    authenticText:
      "Standing to sue requires legal or beneficial ownership of the exclusive right allegedly infringed. A broken chain of title — an unrecorded assignment, a work-made-for-hire owned by the employer — defeats the claim.",
  },
  {
    id: "R-INDEPENDENT",
    title: "The Independence Rule",
    era: "FOUNDATIONS",
    baseline: true,
    plainText:
      "Copyright only bars copying. If the accused work was made first, there was nothing to copy — independent creation is a complete defense. DISMISS.",
    authenticText:
      "Infringement requires actual copying; independent creation is a complete defense. Where the accused work predates the plaintiff's, copying is impossible as a matter of chronology.",
  },
  {
    id: "R-VENUE",
    title: "The Venue Rule",
    era: "FOUNDATIONS",
    baseline: true,
    plainText:
      "This Bureau adjudicates copyright only. If the complaint is really about a brand name, a logo used as a trademark, or an invention, it is the wrong body of law — DISMISS.",
    authenticText:
      "Copyright, trademark, and patent are distinct regimes. Confusion over source (trademark) or the function of an invention (patent) states no copyright claim and must be dismissed for want of subject-matter.",
  },
  {
    id: "R-REGISTRATION",
    title: "The Seal Rule",
    era: "FOUNDATIONS",
    baseline: true,
    plainText:
      "A valid registration certificate must back the claim. If the seal is forged, the number is impossible, or the certificate is invalid on its face, DISMISS.",
    authenticText:
      "A registration certificate is prima facie evidence of a valid copyright. A forged seal or a facially impossible certificate rebuts that presumption and leaves the claim unsupported.",
  },

  // ---------------------------------------------------------------------------
  // Boss precedents — a level's working rule, made permanent by beating its boss.
  // ---------------------------------------------------------------------------
  {
    id: "baker-selden",
    title: "The Expression Rule",
    era: "FOUNDATIONS",
    baseline: false,
    plainText:
      "Only original expression is protected — never the idea, method, system, or blank form it describes. If the claim is over one of those, DISMISS.",
    authenticText:
      "Copyright protects expression, not the idea, procedure, process, system, or method of operation it describes (17 U.S.C. §102(b)). Where idea and expression merge, the expression is unprotectable too.",
    realCase: "Baker v. Selden (1879)",
    year: 1879,
    realQuote: "The copyright of a book on book-keeping cannot secure the exclusive right to make the book-keeping system it explains.",
    narrows: ["R-COPYING"],
  },
  {
    id: "feist-rural",
    title: "The Facts Rule",
    era: "FOUNDATIONS",
    baseline: false,
    plainText:
      "Facts are not original to anyone. A garden-variety compilation — an alphabetized list — has no spark of creativity and is not protected. Copying raw facts is not infringement. DISMISS.",
    authenticText:
      "Originality, not effort, is the touchstone of copyrightability. Facts are discovered, not authored; a compilation is protected only in its original selection, coordination, or arrangement. 'Sweat of the brow' confers no protection.",
    realCase: "Feist Publications v. Rural Telephone (1991)",
    year: 1991,
    realQuote: "Sweat of the brow is not enough. — O'Connor, J.",
    narrows: ["R-COPYING"],
  },
  {
    id: "sony-universal",
    title: "The Time-Shift Rule",
    era: "1980s",
    baseline: false,
    plainText:
      "A private person recording a broadcast to watch it later, for free, at home, is fair use. Non-commercial time-shifting does not harm the market. FAIR USE.",
    authenticText:
      "Private, non-commercial time-shifting of freely broadcast television is a fair use; a device with substantial noninfringing uses does not create contributory liability.",
    realCase: "Sony Corp. v. Universal City Studios (1984)",
    year: 1984,
    realQuote: "Time-shifting for private home use is a noncommercial, nonprofit activity.",
    narrows: ["R-COPYING"],
  },
  {
    id: "harper-row",
    title: "The Heart Rule",
    era: "1980s",
    baseline: false,
    plainText:
      "Even a short quote can infringe if it takes the heart of the work — and scooping an unpublished work before its author can publish weighs hard against fair use. Taking the heart of an unpublished work: INFRINGES.",
    authenticText:
      "The scope of fair use is narrower with respect to unpublished works; the author's right of first publication weighs heavily. Taking the qualitative 'heart' of the work, however small in quantity, defeats the defense.",
    realCase: "Harper & Row v. Nation Enterprises (1985)",
    year: 1985,
    realQuote: "The heart of the book … the most interesting and moving parts of the entire manuscript.",
  },
  {
    id: "campbell-acuff",
    title: "The Parody Rule",
    era: "1990s",
    baseline: false,
    plainText:
      "A parody that targets and mocks the original — commenting on it, not just borrowing it — is transformative. Making money from it does not by itself defeat the defense. FAIR USE.",
    authenticText:
      "Parody that comments on or criticizes the original may claim fair use as a transformative work; commerciality is one factor, not dispositive. The parodist must conjure up enough of the original to be recognizable.",
    realCase: "Campbell v. Acuff-Rose Music (1994)",
    year: 1994,
    realQuote: "The heart of any parodist's claim … is the use of some elements of a prior author's composition to create a new one that comments on that author's works. — Souter, J.",
    narrows: ["R-COPYING"],
  },
  {
    id: "rogers-koons",
    title: "The Satire Line",
    era: "1990s",
    baseline: false,
    plainText:
      "Parody mocks the thing it copies. Satire borrows a work to comment on something else — society, the world. If the copying does not target the original, it is not parody, and the defense fails. INFRINGES.",
    authenticText:
      "Where the borrowed work is merely a vehicle to comment on society at large rather than the object of the commentary, the use is satire, not parody, and has weaker claim to fair use because the parodic justification for copying is absent.",
    realCase: "Rogers v. Koons (1992)",
    year: 1992,
    realQuote: "The copying was so deliberate as to suggest that defendants … could nab the property of another.",
    narrows: ["campbell-acuff"],
  },

  // ---------------------------------------------------------------------------
  // Cross-IP baseline grammar — each non-copyright regime's always-in-play anchor +
  // threshold-gate pages (`baseline: true`), shipped from inside its master file and
  // collected by the registry (docs/CASE_FACTORY.md §3a). These are permanent day-one;
  // the Rulebook only *shows* the pages of the division on the desk.
  // ---------------------------------------------------------------------------
  ...MASTER_BASELINE_PRECEDENTS,

  // ---------------------------------------------------------------------------
  // Master precedents — the chronological arc beyond the six built-ins. Each lives
  // in its own `src/content/masters/*.master.ts` and is collected by the glob
  // registry, in `chronoIndex` order (docs/CASE_FACTORY.md §3, §5).
  // ---------------------------------------------------------------------------
  ...MASTER_PRECEDENTS,
];

/** Ids of the rulebook pages that ship in force from the first level. */
export const BASELINE_PRECEDENT_IDS: string[] = PRECEDENTS.filter((p) => p.baseline).map((p) => p.id);

/** Lookup by id. */
export const PRECEDENT_BY_ID: Record<string, Precedent> = Object.fromEntries(
  PRECEDENTS.map((p) => [p.id, p]),
);
