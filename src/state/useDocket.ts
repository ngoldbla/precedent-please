/**
 * Docket game state (DESIGN.md §2, §4, §8).
 *
 * Drives the core loop as an explicit phase machine:
 *
 *   slip  → a SLIP OPINION hands down new precedent(s) before certain cases
 *   case  → the desk is live; the player inspects and stamps
 *   epilogue → the verdict + the "what really happened" reveal card
 *   done  → the docket is cleared
 *
 * All grading goes through the pure engine; this hook only sequences it.
 */

import { useMemo, useReducer } from "react";
import type { Ruling } from "../engine/types";
import { evaluate, type Verdict } from "../engine/evaluate";
import type { Terminology } from "../engine/factors";
import { CASES } from "../content/cases";
import { BASELINE_PRECEDENT_IDS } from "../content/precedents";

export type Phase = "slip" | "case" | "epilogue" | "done";

export interface DocketState {
  term: Terminology;
  index: number; // position in CASES
  unlocked: string[]; // precedent ids in force
  phase: Phase;
  /** Precedent ids the pending SLIP OPINION is handing down. */
  pendingSlip: string[];
  /** The verdict + the stamp that produced it, for the epilogue card. */
  lastVerdict: (Verdict & { stamp: Ruling }) | null;
  correctCount: number;
  reversals: number;
}

type Action =
  | { type: "SET_TERM"; term: Terminology }
  | { type: "ACK_SLIP" }
  | { type: "STAMP"; stamp: Ruling }
  | { type: "NEXT" }
  | { type: "RESTART" };

/** Precedents this case hands down that aren't already in force. */
function newUnlocksFor(index: number, unlocked: string[]): string[] {
  const c = CASES[index];
  if (!c?.unlocksBefore) return [];
  return c.unlocksBefore.filter((id) => !unlocked.includes(id));
}

/** Compute the phase for arriving at `index`: a slip bulletin first, else the case. */
function arriveAt(index: number, unlocked: string[]): Pick<DocketState, "phase" | "pendingSlip" | "index"> {
  if (index >= CASES.length) return { phase: "done", pendingSlip: [], index };
  const pending = newUnlocksFor(index, unlocked);
  return { phase: pending.length ? "slip" : "case", pendingSlip: pending, index };
}

function init(): DocketState {
  const unlocked = [...BASELINE_PRECEDENT_IDS];
  return {
    term: "casual",
    unlocked,
    lastVerdict: null,
    correctCount: 0,
    reversals: 0,
    ...arriveAt(0, unlocked),
  };
}

function reducer(state: DocketState, action: Action): DocketState {
  switch (action.type) {
    case "SET_TERM":
      return { ...state, term: action.term };

    case "ACK_SLIP": {
      // Hand down the pending precedents, then present the case.
      const unlocked = [...state.unlocked, ...state.pendingSlip];
      return { ...state, unlocked, phase: "case", pendingSlip: [] };
    }

    case "STAMP": {
      if (state.phase !== "case") return state;
      const c = CASES[state.index];
      const verdict = evaluate(action.stamp, c, state.unlocked);
      return {
        ...state,
        phase: "epilogue",
        lastVerdict: { ...verdict, stamp: action.stamp },
        correctCount: state.correctCount + (verdict.outcome === "correct" ? 1 : 0),
        reversals: state.reversals + (verdict.outcome === "reversed" ? 1 : 0),
      };
    }

    case "NEXT": {
      const next = state.index + 1;
      return { ...state, lastVerdict: null, ...arriveAt(next, state.unlocked) };
    }

    case "RESTART":
      return init();

    default:
      return state;
  }
}

export function useDocket() {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  const actions = useMemo(
    () => ({
      setTerm: (term: Terminology) => dispatch({ type: "SET_TERM", term }),
      ackSlip: () => dispatch({ type: "ACK_SLIP" }),
      stamp: (stamp: Ruling) => dispatch({ type: "STAMP", stamp }),
      next: () => dispatch({ type: "NEXT" }),
      restart: () => dispatch({ type: "RESTART" }),
    }),
    [],
  );

  const currentCase = state.index < CASES.length ? CASES[state.index] : null;

  return { state, actions, currentCase, totalCases: CASES.length };
}
