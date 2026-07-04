/**
 * Campaign state (DESIGN.md §4, §8) — the Papers, Please loop as a level spine.
 *
 * Per level:
 *   briefing  → the working rule is assigned
 *   docket    → drill synopses; each stamp → result; pass ALL synopses to master
 *   result    → in-frame upheld/reversed strip (no real-case reveal)
 *   collapsed → 3 strikes; the docket resets and you re-drill
 *   bossIntro → the landmark case is summoned
 *   boss      → decide the real case (a wrong ruling is reversed; re-argue)
 *   canonize  → the working rule becomes PERMANENT law + the real-case reveal
 * then advance to the next level, or `graduated`.
 *
 * All grading goes through the pure engine against `permanent + workingRule`.
 *
 * Two onboarding invariants the redesign restores (README P0/P1):
 *   - a wrong ruling books its STRIKE (and pay hit) on the STAMP, so the HUD and the
 *     result strip read "Strike 1 of 3" live, not a beat late on PROCEED;
 *   - `encountered` grows the Rulebook one rule at a time, as cases put rules in play.
 */

import { useMemo, useReducer } from "react";
import type { Case, Regime, Ruling } from "../engine/types";
import { evaluate, type Verdict } from "../engine/evaluate";
import type { Terminology } from "../engine/factors";
import { regimeOf } from "../engine/regimes";
import { LEVELS, CASE_BY_ID } from "../content/levels";
import { BASELINE_PRECEDENT_IDS, PRECEDENT_BY_ID } from "../content/precedents";

export type Phase =
  | "briefing"
  | "docket"
  | "result"
  | "collapsed"
  | "bossIntro"
  | "boss"
  | "canonize"
  | "graduated";

export const STRIKE_LIMIT = 3;

/** Display names for the five bodies of law the campaign rotates through. */
const DIVISION_NAMES: Record<Regime, string> = {
  copyright: "Copyright",
  trademark: "Trademark",
  patent: "Patent",
  "trade-secret": "Trade Secrets",
  cfaa: "Computer Access",
};

export interface Division {
  id: Regime;
  name: string;
  /** The level indices that belong to this division, in campaign order. */
  levelIndexes: number[];
}

/**
 * The campaign's divisions in first-appearance order, each carrying its level
 * indices. Derived once from the level spine, so authoring new masters re-chapters
 * the arc automatically. This is what lets the HUD show "chapter N of 5" instead of a
 * lone "docket 12 of 31" — reframing a long queue as a career across a handful of
 * divisions (the onboarding motivation fix).
 */
export const CAMPAIGN_DIVISIONS: Division[] = (() => {
  const order: Regime[] = [];
  const byRegime = new Map<Regime, number[]>();
  LEVELS.forEach((lvl, i) => {
    const r = (lvl.regime ?? "copyright") as Regime;
    if (!byRegime.has(r)) {
      byRegime.set(r, []);
      order.push(r);
    }
    byRegime.get(r)!.push(i);
  });
  return order.map((id) => ({ id, name: DIVISION_NAMES[id], levelIndexes: byRegime.get(id)! }));
})();

export type DivisionStatus = "done" | "current" | "upcoming";

/** The HUD's chaptered read of where a given level sits in the division arc. */
export function divisionProgressOf(levelIndex: number) {
  const index = Math.max(
    0,
    CAMPAIGN_DIVISIONS.findIndex((d) => d.levelIndexes.includes(levelIndex)),
  );
  const division = CAMPAIGN_DIVISIONS[index];
  const docketInDivision = division.levelIndexes.indexOf(levelIndex) + 1;
  return {
    name: division.name,
    /** 0-based position of the current division in the arc. */
    index,
    /** Total number of divisions in the campaign (the rail's segment count). */
    count: CAMPAIGN_DIVISIONS.length,
    docketInDivision,
    divisionSize: division.levelIndexes.length,
    rail: CAMPAIGN_DIVISIONS.map((d, i): { name: string; status: DivisionStatus } => ({
      name: d.name,
      status: i < index ? "done" : i === index ? "current" : "upcoming",
    })),
  };
}

/**
 * Seeded draw (docs/CASE_FACTORY.md §7). A master level carries a large pool of
 * fictional drills; the docket is a fixed-seed subset of that pool — a small,
 * varied slice instead of all ~50, drawn deterministically (never `Math.random`,
 * so grading is reproducible everywhere — DESIGN.md §8, §9). The seed is a constant
 * today, so a given level always draws the same slice; that is what lets the initial
 * draw, the mastery target, and a re-drill agree without threading the drawn set
 * through state. Wiring in a per-day/per-session seed (a shareable Daily Docket) is a
 * future extension that only changes the seed expression in `drawnSynopsisIds`.
 */
export const DRAW_COUNT = 10;
/** Base docket seed; XORed with the level to give each level its own stable draw. */
const DOCKET_SEED = 0x9e3779b9;

/** mulberry32 — a tiny deterministic PRNG (seed in, uniform [0,1) out). */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A seeded Fisher–Yates shuffle — pure, reproducible from `seed`. */
function seededShuffle<T>(arr: readonly T[], seed: number): T[] {
  const a = [...arr];
  const rnd = mulberry32(seed);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * The synopsis ids drilled this level: the whole pool when it is small (the six
 * built-in levels are unchanged), else a seeded `DRAW_COUNT`-case draw of the pool.
 * Deterministic in `levelIndex`, so the queue, the mastery target, and a re-drill all
 * agree without threading the drawn set through state.
 */
export function drawnSynopsisIds(levelIndex: number): string[] {
  const lvl = LEVELS[levelIndex];
  if (!lvl) return [];
  const ids = lvl.synopses.map((s) => s.id);
  if (ids.length <= DRAW_COUNT) return ids;
  return seededShuffle(ids, (DOCKET_SEED ^ (levelIndex + 1)) >>> 0).slice(0, DRAW_COUNT);
}

export interface CampaignState {
  term: Terminology;
  levelIndex: number;
  /** Canonized precedent ids in force forever (starts as the baseline grammar). */
  permanent: string[];
  /** Rulebook pages the player has seen put in play, ever (progressive disclosure). */
  encountered: string[];
  phase: Phase;
  /** Synopsis ids not yet passed this level (queue head is the current one). */
  queue: string[];
  /** Synopsis ids passed this level. */
  passed: string[];
  strikes: number;
  /** True while the result strip is for the boss (vs a drill synopsis). */
  inBoss: boolean;
  lastVerdict: (Verdict & { stamp: Ruling; caseId: string }) | null;
  totalUpheld: number;
  totalReversed: number;
  salary: number;
}

type Action =
  | { type: "SET_TERM"; term: Terminology }
  | { type: "STAMP"; stamp: Ruling }
  | { type: "PROCEED" }
  | { type: "RESTART" };

function levelSlice(levelIndex: number): Pick<CampaignState, "levelIndex" | "phase" | "queue" | "passed" | "strikes" | "inBoss" | "lastVerdict"> {
  return {
    levelIndex,
    phase: "briefing",
    queue: drawnSynopsisIds(levelIndex),
    passed: [],
    strikes: 0,
    inBoss: false,
    lastVerdict: null,
  };
}

function init(): CampaignState {
  return withEncountered({
    term: "casual",
    permanent: [...BASELINE_PRECEDENT_IDS],
    encountered: ["R-COPYING"],
    totalUpheld: 0,
    totalReversed: 0,
    salary: 0,
    ...levelSlice(0),
  });
}

/** Precedents in force right now: permanent + the current level's working rule. */
export function activeIdsOf(state: CampaignState): string[] {
  const lvl = LEVELS[state.levelIndex];
  if (!lvl) return state.permanent;
  return state.permanent.includes(lvl.workingPrecedentId)
    ? state.permanent
    : [...state.permanent, lvl.workingPrecedentId];
}

/** Is the boss (not a drill synopsis) the case on the desk right now? */
export function isShowingBoss(state: CampaignState): boolean {
  return (
    state.phase === "bossIntro" ||
    state.phase === "boss" ||
    state.phase === "canonize" ||
    (state.phase === "result" && state.inBoss)
  );
}

/** The case currently on the desk (boss during the boss beats, else the queue head). */
export function currentCaseOf(state: CampaignState): Case | null {
  const lvl = LEVELS[state.levelIndex];
  if (!lvl) return null;
  return isShowingBoss(state) ? lvl.boss : (CASE_BY_ID[state.queue[0]] ?? null);
}

/**
 * The Rulebook pages a given case puts "in play" (README P0 · progressive Rulebook):
 * always R-COPYING, the level's working rule, the case's controlling precedent, and
 * whichever threshold predicate it turns on.
 */
function precedentsInPlay(c: Case, workingPrecedentId: string): string[] {
  const spec = regimeOf(c.regime);
  const ids = [spec.primaryRuleId, workingPrecedentId];
  if (c.controllingPrecedentId) ids.push(c.controllingPrecedentId);
  if (!c.copyrightable) ids.push(spec.gateRuleId.protectability);
  if (c.inPublicDomain) ids.push(spec.gateRuleId.validity);
  if (!c.ownershipValid) ids.push(spec.gateRuleId.ownership);
  if (c.accusedPredatesOriginal) ids.push(spec.gateRuleId.priority);
  if (c.wrongBodyOfLaw) ids.push(spec.gateRuleId.venue);
  if (c.registration && !c.registration.valid) ids.push(spec.gateRuleId.registration);
  return ids;
}

/** Fold the current case's in-play rules into `encountered` (monotonic, idempotent). */
function withEncountered(state: CampaignState): CampaignState {
  const lvl = LEVELS[state.levelIndex];
  const c = currentCaseOf(state);
  if (!lvl || !c) return state;
  const set = new Set(state.encountered);
  const before = set.size;
  for (const id of precedentsInPlay(c, lvl.workingPrecedentId)) set.add(id);
  return set.size === before ? state : { ...state, encountered: [...set] };
}

function grade(state: CampaignState, c: Case, stamp: Ruling): Verdict {
  return evaluate(stamp, c, activeIdsOf(state), PRECEDENT_BY_ID);
}

function coreReducer(state: CampaignState, action: Action): CampaignState {
  const lvl = LEVELS[state.levelIndex];

  switch (action.type) {
    case "SET_TERM":
      return { ...state, term: action.term };

    case "STAMP": {
      if (state.phase === "docket") {
        const c = CASE_BY_ID[state.queue[0]];
        const v = grade(state, c, action.stamp);
        const ok = v.outcome === "correct";
        // The strike (and pay hit) is booked HERE, on the stamp, so the HUD and the
        // result strip both read the post-increment count immediately (README P1).
        return {
          ...state,
          phase: "result",
          inBoss: false,
          lastVerdict: { ...v, stamp: action.stamp, caseId: c.id },
          totalUpheld: state.totalUpheld + (ok ? 1 : 0),
          totalReversed: state.totalReversed + (ok ? 0 : 1),
          strikes: ok ? state.strikes : Math.min(STRIKE_LIMIT, state.strikes + 1),
          salary: state.salary + (ok ? 5 : -5),
        };
      }
      if (state.phase === "boss") {
        const c = lvl.boss;
        const v = grade(state, c, action.stamp);
        if (v.outcome === "correct") {
          const permanent = state.permanent.includes(lvl.canonizes)
            ? state.permanent
            : [...state.permanent, lvl.canonizes];
          return {
            ...state,
            phase: "canonize",
            permanent,
            lastVerdict: { ...v, stamp: action.stamp, caseId: c.id },
            totalUpheld: state.totalUpheld + 1,
            salary: state.salary + 25,
          };
        }
        return {
          ...state,
          phase: "result",
          inBoss: true,
          lastVerdict: { ...v, stamp: action.stamp, caseId: c.id },
          totalReversed: state.totalReversed + 1,
          strikes: Math.min(STRIKE_LIMIT, state.strikes + 1),
          salary: state.salary - 10,
        };
      }
      return state;
    }

    case "PROCEED": {
      switch (state.phase) {
        case "briefing":
          return { ...state, phase: "docket" };

        case "collapsed":
          // Re-drill: fresh queue (same seeded draw), strikes cleared, progress reset.
          return { ...state, phase: "docket", queue: drawnSynopsisIds(state.levelIndex), passed: [], strikes: 0, lastVerdict: null };

        case "bossIntro":
          return { ...state, phase: "boss", lastVerdict: null };

        case "result": {
          if (state.inBoss) return { ...state, phase: "boss", inBoss: false, lastVerdict: null };
          const v = state.lastVerdict!;
          if (v.outcome === "correct") {
            const passed = [...state.passed, v.caseId];
            const queue = state.queue.filter((id) => id !== v.caseId);
            if (passed.length >= drawnSynopsisIds(state.levelIndex).length) {
              return { ...state, phase: "bossIntro", passed, queue, lastVerdict: null };
            }
            return { ...state, phase: "docket", passed, queue, lastVerdict: null };
          }
          // Wrong: the strike is already counted (on the stamp). Re-queue this
          // synopsis to the back and decide collapse vs. re-drill from that count.
          const queue = [...state.queue.filter((id) => id !== v.caseId), v.caseId];
          if (state.strikes >= STRIKE_LIMIT) {
            return { ...state, phase: "collapsed", queue, lastVerdict: null };
          }
          return { ...state, phase: "docket", queue, lastVerdict: null };
        }

        case "canonize": {
          const nextIndex = state.levelIndex + 1;
          if (nextIndex >= LEVELS.length) return { ...state, phase: "graduated", lastVerdict: null };
          return { ...state, ...levelSlice(nextIndex) };
        }

        default:
          return state;
      }
    }

    case "RESTART":
      return init();

    default:
      return state;
  }
}

/** Every transition folds newly-visible rules into `encountered` before returning. */
function reducer(state: CampaignState, action: Action): CampaignState {
  return withEncountered(coreReducer(state, action));
}

export function useCampaign() {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  const actions = useMemo(
    () => ({
      setTerm: (term: Terminology) => dispatch({ type: "SET_TERM", term }),
      stamp: (stamp: Ruling) => dispatch({ type: "STAMP", stamp }),
      proceed: () => dispatch({ type: "PROCEED" }),
      restart: () => dispatch({ type: "RESTART" }),
    }),
    [],
  );

  const level = LEVELS[state.levelIndex] ?? null;
  const showingBoss = isShowingBoss(state);
  const currentCase = currentCaseOf(state);
  // The drilled count is the seeded draw, not the whole pool (docs/CASE_FACTORY.md §7).
  const synopsisCount = level ? drawnSynopsisIds(state.levelIndex).length : 0;

  const activeIds = activeIdsOf(state);
  // The stamp faces / defense lock follow the case on the desk, so the loop stays a
  // single stamp bar across regimes (docs/CASE_FACTORY.md §3a, Option B).
  const regimeSpec = regimeOf(currentCase?.regime);
  const defenseUnlocked =
    regimeSpec.defenseUnlockedBy == null || activeIds.includes(regimeSpec.defenseUnlockedBy);
  // The division a rotation briefing announces when this level changes bodies of law.
  const prevRegime = state.levelIndex > 0 ? LEVELS[state.levelIndex - 1]?.regime ?? "copyright" : undefined;
  const rotatedInto =
    level && (level.regime ?? "copyright") !== (prevRegime ?? "copyright") ? regimeSpec : null;

  return {
    state,
    actions,
    level,
    currentCase,
    showingBoss,
    activeIds,
    /** The active case's regime presentation spec (stamp faces, threshold phrasings, …). */
    regimeSpec,
    /** The new division to announce at a briefing, or null when the regime is unchanged. */
    rotatedInto,
    mastery: { passed: state.passed.length, target: synopsisCount },
    /** For the HUD "Case n / m" readout (the boss is shown as "Boss"). */
    queuePosition: { index: Math.min(state.passed.length + 1, synopsisCount || 1), total: synopsisCount },
    /**
     * The defense (FAIR_USE) slot is a live stamp only once the regime's unlocking rule is
     * active — copyright waits for Sony's Time-Shift Rule; cross-IP regimes are open (README P0).
     */
    defenseUnlocked,
    strikeLimit: STRIKE_LIMIT,
    totalLevels: LEVELS.length,
    /** Chaptered progress for the HUD: which of the five divisions, and where within it. */
    division: divisionProgressOf(state.levelIndex),
  };
}
