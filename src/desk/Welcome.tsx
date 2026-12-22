/**
 * The cold-open — a two-beat boot sequence that runs once before the first briefing
 * (README onboarding). It solves two things the desk can't:
 *
 *   1. The game used to drop you straight onto Docket 1's briefing with no framing of
 *      who you are or what the stamp even is — an abrupt onboard.
 *   2. The HUD's "1 / 31" reads like a 3%-done progress bar, which is discouraging at
 *      the very first case. Here we reframe those 31 up front: not a queue to grind,
 *      but a CAREER across FIVE divisions of IP law, where the player personally
 *      canonizes each landmark. The number becomes a promise of breadth, not a chore.
 *
 * Two beats, both on the charcoal inverse-canvas so they bookend the dark `.done`
 * career-complete endcap. Splash (wordmark) → Orientation (the pitch + the five
 * divisions) → "Take the bench" cuts to the bright desk.
 *
 * Presentation only: nothing here touches the deterministic engine or campaign state.
 * The division counts are derived from LEVELS, so authoring new masters keeps them true.
 */

import { useEffect, useMemo, useState } from "react";
import type { Regime } from "../engine/types";
import { LEVELS } from "../content/levels";
import { PrivacyLinks } from "./PrivacyLinks";

/** The five divisions, in the order the campaign rotates through them (DESIGN.md §12). */
const DIVISIONS: { id: Regime; name: string; blurb: string }[] = [
  { id: "copyright", name: "Copyright", blurb: "Fair use, the public domain, the heart of the work" },
  { id: "trademark", name: "Trademark", blurb: "Confusion, genericide, nominative fair use" },
  { id: "patent", name: "Patent", blurb: "Claim coverage, prior art, what's even eligible" },
  { id: "trade-secret", name: "Trade Secrets", blurb: "Misappropriation vs. independent development" },
  { id: "cfaa", name: "Computer Access", blurb: "Authorization, and whether the gate was ever up" },
];

const SPLASH_MS = 2400;

export function Welcome({ totalLevels, onEnter }: { totalLevels: number; onEnter: () => void }) {
  const [stage, setStage] = useState<"splash" | "brief">("splash");

  // The splash auto-advances, but a click/keypress skips it. (Timers drive presentation
  // only — grading stays pure — so this never touches determinism.)
  useEffect(() => {
    if (stage !== "splash") return;
    const t = setTimeout(() => setStage("brief"), SPLASH_MS);
    return () => clearTimeout(t);
  }, [stage]);

  // Cases per division, derived from the real level spine so the pitch never lies.
  const counts = useMemo(() => {
    const by = new Map<Regime, number>();
    for (const lvl of LEVELS) {
      const r = (lvl.regime ?? "copyright") as Regime;
      by.set(r, (by.get(r) ?? 0) + 1);
    }
    return by;
  }, []);

  if (stage === "splash") {
    return (
      <button
        type="button"
        className="boot boot--splash frame frame--title-bg"
        onClick={() => setStage("brief")}
        aria-label="Enter the Bureau"
      >
        <p className="boot__kicker">Bureau of Intellectual Property Adjudication</p>
        <h1 className="boot__wordmark">
          Precedent,
          <br />
          Please
        </h1>
        <p className="boot__id">Examiner&nbsp;#4471 — report for duty</p>
        <span className="boot__hint">Click to continue</span>
      </button>
    );
  }

  return (
    <section className="boot boot--brief" aria-label="Orientation">
      <div className="boot__brief-inner">
        <p className="boot__kicker">Orientation · Examiner #4471</p>
        <h1 className="boot__title">You decide what the law becomes.</h1>

        <p className="boot__lead">
          Disputes land on your desk. You inspect the facts and slam down a stamp —
          <strong> Infringes</strong>, <strong>Fair use</strong>, or <strong>Dismiss</strong> — checked
          against a Rulebook that <em>grows</em> as you hand down each landmark ruling. No legal
          background required: everything you need to rule is already on the desk.
        </p>

        <p className="boot__lead">
          This is a <strong>career, not a queue</strong>. Ahead of you are{" "}
          <strong>{totalLevels} landmark dockets across five divisions</strong> of intellectual-property
          law. You start in Copyright; master it and you rotate onward. Every precedent you set becomes{" "}
          <strong>permanent law</strong>, carried into every case that follows — sometimes narrowing a
          rule you canonized a division ago.
        </p>

        <ol className="boot__divisions" aria-label="The five divisions you'll rotate through">
          {DIVISIONS.map((d, i) => {
            const n = counts.get(d.id) ?? 0;
            return (
              <li className="divcard" key={d.id}>
                <span className="divcard__step">{String(i + 1).padStart(2, "0")}</span>
                <span className="divcard__body">
                  <span className="divcard__name">{d.name} Division</span>
                  <span className="divcard__blurb">{d.blurb}</span>
                </span>
                {n > 0 && (
                  <span className="divcard__count">
                    {n}
                    <small>{n === 1 ? "docket" : "dockets"}</small>
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <p className="boot__loop">
          Each docket runs the same three beats: <strong>Brief</strong> the working rule ·{" "}
          <strong>Drill</strong> it to mastery · <strong>Canonize</strong> the real landmark case into
          permanent law.
        </p>

        <div className="boot__actions">
          <button type="button" className="btn btn--primary boot__cta" onClick={onEnter} autoFocus>
            Take the bench ▸
          </button>
          <span className="boot__actions-note">Docket 1 of {totalLevels} · Copyright Division</span>
        </div>
        <PrivacyLinks />
      </div>
    </section>
  );
}
