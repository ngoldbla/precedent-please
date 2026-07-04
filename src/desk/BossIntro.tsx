/**
 * The boss summons (DESIGN.md §5.1, §8) — a Carbon bottom-sheet. Mastery proven, the
 * real landmark case reaches the high bench; the ruling itself happens on the desk
 * behind this card. Copy unchanged from the original.
 */

import type { Level } from "../engine/types";

export function BossIntro({ level, onProceed }: { level: Level; onProceed: () => void }) {
  return (
    <section className="sheetcard sheetcard--accent" aria-label="Landmark case summoned">
      <span className="sheetcard__tag sheetcard__tag--boss">THE HIGH BENCH</span>
      <h3>{level.title}</h3>
      <p>
        You have mastered the working rule. A landmark case has reached the Bureau&apos;s high bench —
        the one that will settle <strong>{level.title}</strong> for good.
      </p>
      <p>
        Rule correctly and the doctrine becomes <strong>permanent law</strong>, carried into every
        docket that follows.
      </p>
      <div className="sheetcard__actions">
        <button type="button" className="btn btn--primary" onClick={onProceed} autoFocus>
          Take the bench
        </button>
      </div>
    </section>
  );
}
