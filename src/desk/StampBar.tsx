/**
 * The three stamps, pinned to the bottom of the locked screen (DESIGN.md §1, §11;
 * handoff §4). Flat Carbon squares — liable (error red), Dismiss (charcoal ink),
 * defense (success green): a documented semantic-colour exception to Carbon's one
 * accent (handoff §8). A synthesized "ka-chunk" (Web Audio, no asset) sells the slam.
 *
 * The three slots (`INFRINGES / DISMISS / FAIR_USE`) keep their colours, but their
 * FACES come from the active case's regime (`regimes.ts`): copyright shows
 * Infringes / Dismiss / Fair use, patent shows Infringes / Invalid / Non-infringing, etc.
 *
 * The defense (FAIR_USE) slot is LOCKED until its regime's `defenseUnlockedBy` precedent
 * is active — copyright locks it until Docket 3 (Sony); the cross-IP regimes leave it
 * open. Every stamp is disabled while a result is showing.
 */

import { useEffect, useRef, useState } from "react";
import type { Ruling } from "../engine/types";
import type { RegimeSpec } from "../engine/regimes";

/** The fixed slot order on the bar (liable · dismiss · defense) — stable across regimes. */
const SLOT_ORDER: readonly Ruling[] = ["INFRINGES", "DISMISS", "FAIR_USE"];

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
  spec,
  defenseUnlocked,
  onStamp,
}: {
  disabled?: boolean;
  /** The active case's regime spec — supplies the three slot faces + defense lock. */
  spec: RegimeSpec;
  /** Whether the defense (FAIR_USE) slot is currently unlocked in this regime. */
  defenseUnlocked: boolean;
  onStamp: (r: Ruling) => void;
}) {
  const thunk = useThunk();
  // The slot the player just slammed — drives the CSS slam animation for one beat, so
  // the visual "ka-chunk" lands with the synthesized audio (CSS honours reduced-motion).
  const [slammed, setSlammed] = useState<Ruling | null>(null);
  const slamTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (slamTimer.current) clearTimeout(slamTimer.current); }, []);
  return (
    <div className="stampbar" role="group" aria-label="Stamps">
      {SLOT_ORDER.map((slot) => {
        const face = spec.stamps[slot];
        const locked = slot === "FAIR_USE" && spec.defenseUnlockedBy != null && !defenseUnlocked;
        return (
          <button
            key={slot}
            type="button"
            className={`stamp stamp--${slot.toLowerCase()}${locked ? " lock" : ""}${slammed === slot ? " slam" : ""}`}
            disabled={disabled || locked}
            aria-disabled={disabled || locked}
            onClick={() => {
              if (locked || disabled) return;
              thunk();
              setSlammed(slot);
              if (slamTimer.current) clearTimeout(slamTimer.current);
              slamTimer.current = setTimeout(() => setSlammed(null), 260);
              onStamp(slot);
            }}
          >
            <span className="v">{face.label}</span>
            {locked ? (
              <span className="locknote">{spec.defenseLockNote ?? "Locked"}</span>
            ) : (
              <span className="h">{face.hint}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
