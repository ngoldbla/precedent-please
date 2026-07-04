/**
 * The three stamps, pinned to the bottom of the locked screen (DESIGN.md §1, §11;
 * handoff §4). Flat Carbon squares — Infringes (error red), Dismiss (charcoal ink),
 * Fair Use (success green): a documented semantic-colour exception to Carbon's one
 * accent (handoff §8). A synthesized "ka-chunk" (Web Audio, no asset) sells the slam.
 *
 * Fair Use is LOCKED until Docket 3 (Sony), when it can first be correct — until then
 * it shows "Unlocks in Docket 3" and can't be pressed (README P0). Every stamp is
 * disabled while a result is showing.
 */

import { useRef } from "react";
import type { Ruling } from "../engine/types";

const STAMPS: { ruling: Ruling; label: string; hint: string }[] = [
  { ruling: "INFRINGES", label: "Infringes", hint: "Copying + no defense holds" },
  { ruling: "DISMISS", label: "Dismiss", hint: "No valid claim at all" },
  { ruling: "FAIR_USE", label: "Fair use", hint: "Copying, but a defense controls" },
];

/** Synthesize a percussive thunk — no audio asset needed (DESIGN.md §10). */
function useThunk() {
  const ctxRef = useRef<AudioContext | null>(null);
  return () => {
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = (ctxRef.current ??= new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.08);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } catch {
      /* audio is optional flavor; never let it break a ruling */
    }
  };
}

export function StampBar({
  disabled,
  fairUseUnlocked,
  onStamp,
}: {
  disabled?: boolean;
  fairUseUnlocked: boolean;
  onStamp: (r: Ruling) => void;
}) {
  const thunk = useThunk();
  return (
    <div className="stampbar" role="group" aria-label="Stamps">
      {STAMPS.map((s) => {
        const locked = s.ruling === "FAIR_USE" && !fairUseUnlocked;
        return (
          <button
            key={s.ruling}
            type="button"
            className={`stamp stamp--${s.ruling.toLowerCase()}${locked ? " lock" : ""}`}
            disabled={disabled || locked}
            aria-disabled={disabled || locked}
            onClick={() => {
              if (locked || disabled) return;
              thunk();
              onStamp(s.ruling);
            }}
          >
            <span className="v">{s.label}</span>
            {locked ? <span className="locknote">Unlocks in Docket 3</span> : <span className="h">{s.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}
