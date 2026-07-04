/**
 * The three stamps (DESIGN.md §1, §11). The imprints are rendered in-engine as
 * styled text — crisp, recolorable, zero per-mark art. A short "ka-chunk" via
 * Web Audio (synthesized, no asset) sells the slam.
 */

import { useRef } from "react";
import type { Ruling } from "../engine/types";

const STAMPS: { ruling: Ruling; label: string; hint: string }[] = [
  { ruling: "INFRINGES", label: "INFRINGES", hint: "Copying + no defense holds" },
  { ruling: "FAIR_USE", label: "FAIR USE", hint: "Copying, but a defense controls" },
  { ruling: "DISMISS", label: "DISMISS", hint: "No valid claim at all" },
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

export function StampBar({ disabled, onStamp }: { disabled?: boolean; onStamp: (r: Ruling) => void }) {
  const thunk = useThunk();
  return (
    <div className="stampbar" role="group" aria-label="Stamps">
      {STAMPS.map((s) => (
        <button
          key={s.ruling}
          type="button"
          className={`stamp stamp--${s.ruling.toLowerCase()}`}
          disabled={disabled}
          onClick={() => {
            thunk();
            onStamp(s.ruling);
          }}
        >
          <span className="stamp__imprint">{s.label}</span>
          <span className="stamp__hint">{s.hint}</span>
        </button>
      ))}
    </div>
  );
}
