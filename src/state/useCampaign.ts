/**
 * Campaign state (DESIGN.md §4, §8) — the Papers, Please loop as a level spine.
 *
 * Per level:
 *   briefing  → the working rule is assigned
 *   docket    → drill synopses; each stamp → result; pass ALL synopses to master
 *   result    → compact upheld/reversed flash (no real-case reveal)
 *   collapsed → 3 strikes; the docket resets and you re-drill
 *   bossIntro → the landmark case is summoned
 *   boss      → decide the real case (a wrong ruling is reversed; re-argue)
 *   canonize  → the working rule becomes PERMANENT law + the real-case reveal
 * then advance to the next level, or `graduated`.
 *
 * All grading goes through the pure engine against `permanent + workingRule`.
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

export interface CampaignState {
  term: Terminology;
  levelIndex: number;
  /** Canonized precedent ids in force forever (starts as the baseline grammar). */
  permanent: string[];
  phase: Phase;
  /** Synopsis ids not yet passed this level (queue head is the current one). */
  queue: string[];
  /** Synopsis ids passed this level. */
  passed: string[];
  strikes: number;
  /** True while the result flash is for the boss (vs a drill synopsis). */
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
  return {
    term: "casual",
    permanent: [...BASELINE_PRECEDENT_IDS],
    totalUpheld: 0,
    totalReversed: 0,
    salary: 0,
    ...levelSlice(0),
  };
}

/** Precedents in force right now: permanent + the current level's working rule. */
export function activeIdsOf(state: CampaignState): string[] {
  const lvl = LEVELS[state.levelIndex];
  if (!lvl) return state.permanent;
  return state.permanent.includes(lvl.workingPrecedentId)
    ? state.permanent
    : [...state.permanent, lvl.workingPrecedentId];
}

function grade(state: CampaignState, c: Case, stamp: Ruling): Verdict {
  return evaluate(stamp, c, activeIdsOf(state), PRECEDENT_BY_ID);
}

function reducer(state: CampaignState, action: Action): CampaignState {
  const lvl = LEVELS[state.levelIndex];

  switch (action.type) {
    case "SET_TERM":
      return { ...state, term: action.term };

    case "STAMP": {
      if (state.phase === "docket") {
        const c = CASE_BY_ID[state.queue[0]];
        const v = grade(state, c, action.stamp);
        const ok = v.outcome === "correct";
        return {
          ...state,
          phase: "result",
          inBoss: false,
          lastVerdict: { ...v, stamp: action.stamp, caseId: c.id },
          totalUpheld: state.totalUpheld + (ok ? 1 : 0),
          totalReversed: state.totalReversed + (ok ? 0 : 1),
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
          strikes: state.strikes + 1,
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
          // Wrong: strike, re-queue this synopsis to the back.
          const strikes = state.strikes + 1;
          const queue = [...state.queue.filter((id) => id !== v.caseId), v.caseId];
          if (strikes >= STRIKE_LIMIT) {
            return { ...state, phase: "collapsed", strikes, queue, lastVerdict: null };
          }
          return { ...state, phase: "docket", strikes, queue, lastVerdict: null };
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
  const showingBoss =
    state.phase === "bossIntro" ||
    state.phase === "boss" ||
    state.phase === "canonize" ||
    (state.phase === "result" && state.inBoss);
  const currentCase: Case | null = !level
    ? null
    : showingBoss
      ? level.boss
      : (CASE_BY_ID[state.queue[0]] ?? null);

  return {
    state,
    actions,
    level,
    currentCase,
    activeIds: activeIdsOf(state),
    mastery: { passed: state.passed.length, target: level?.synopses.length ?? 0 },
    strikeLimit: STRIKE_LIMIT,
    totalLevels: LEVELS.length,
  };
}
