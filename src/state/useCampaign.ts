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
import type { Case, Ruling } from "../engine/types";
import { evaluate, type Verdict } from "../engine/evaluate";
import type { Terminology } from "../engine/factors";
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
/** Fair Use is only ever correct once Sony (Docket 3) is in play (README P0). */
export const FAIR_USE_LEVEL_INDEX = 2;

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
  const lvl = LEVELS[levelIndex];
  return {
    levelIndex,
    phase: "briefing",
    queue: lvl.synopses.map((s) => s.id),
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
  const ids = ["R-COPYING", workingPrecedentId];
  if (c.controllingPrecedentId) ids.push(c.controllingPrecedentId);
  if (!c.copyrightable) ids.push("baker-selden");
  if (c.inPublicDomain) ids.push("R-TERM");
  if (!c.ownershipValid) ids.push("R-OWNERSHIP");
  if (c.accusedPredatesOriginal) ids.push("R-INDEPENDENT");
  if (c.wrongBodyOfLaw) ids.push("R-VENUE");
  if (c.registration && !c.registration.valid) ids.push("R-REGISTRATION");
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
          // Re-drill: fresh queue, strikes cleared, progress reset.
          return { ...state, phase: "docket", queue: lvl.synopses.map((s) => s.id), passed: [], strikes: 0, lastVerdict: null };

        case "bossIntro":
          return { ...state, phase: "boss", lastVerdict: null };

        case "result": {
          if (state.inBoss) return { ...state, phase: "boss", inBoss: false, lastVerdict: null };
          const v = state.lastVerdict!;
          if (v.outcome === "correct") {
            const passed = [...state.passed, v.caseId];
            const queue = state.queue.filter((id) => id !== v.caseId);
            if (passed.length >= lvl.synopses.length) {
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
  const synopsisCount = level?.synopses.length ?? 0;

  return {
    state,
    actions,
    level,
    currentCase,
    showingBoss,
    activeIds: activeIdsOf(state),
    mastery: { passed: state.passed.length, target: synopsisCount },
    /** For the HUD "Case n / m" readout (the boss is shown as "Boss"). */
    queuePosition: { index: Math.min(state.passed.length + 1, synopsisCount || 1), total: synopsisCount },
    /** Fair Use is a live stamp only from Docket 3 (Sony) onward (README P0). */
    fairUseUnlocked: state.levelIndex >= FAIR_USE_LEVEL_INDEX || state.permanent.includes("sony-universal"),
    strikeLimit: STRIKE_LIMIT,
    totalLevels: LEVELS.length,
  };
}
