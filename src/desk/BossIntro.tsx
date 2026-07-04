/**
 * The boss summons (DESIGN.md §5.1, §8). Mastery proven, the docket escalates:
 * the real landmark case reaches the high bench. Heightened ceremony; the ruling
 * itself happens on the desk with the boss framing.
 */

import type { Level } from "../engine/types";
import { Frame } from "./Frame";

export function BossIntro({ level, onProceed }: { level: Level; onProceed: () => void }) {
  return (
    <div className="overlay">
      <Frame art="slip-opinion" className="slip slip--boss" as="section" label="Landmark case summoned">
        <div className="slip__stamp slip__stamp--boss">THE HIGH BENCH</div>
        <p className="slip__lede">
          You have mastered the working rule. A landmark case has reached the Bureau&apos;s high bench —
          the one that will settle <strong>{level.title}</strong> for good.
        </p>
        <p className="slip__lede">
          Rule correctly and the doctrine becomes <strong>permanent law</strong>, carried into every
          docket that follows.
        </p>
        <button type="button" className="btn btn--primary" onClick={onProceed}>
          Take the bench
        </button>
      </Frame>
    </div>
  );
}
