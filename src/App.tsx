/**
 * App shell — the booth around the desk (DESIGN.md §7, §8). HUD readout
 * (docket / mastery / strikes / pay), the casual↔authentic toggle, and the phase
 * router: briefing → drill (docket/result) → boss (intro/desk) → canonize → next,
 * with a collapse beat when strikes run out.
 */

import { useCampaign } from "./state/useCampaign";
import { Frame } from "./desk/Frame";
import { Desk } from "./desk/Desk";
import { Rulebook } from "./desk/Rulebook";
import { StampBar } from "./desk/StampBar";
import { BriefingCard } from "./desk/BriefingCard";
import { ResultFlash } from "./desk/ResultFlash";
import { BossIntro } from "./desk/BossIntro";
import { CanonizeCard } from "./desk/CanonizeCard";

export default function App() {
  const { state, actions, level, currentCase, mastery, strikeLimit, totalLevels } = useCampaign();
  const canStamp = state.phase === "docket" || state.phase === "boss";
  const deskVisible = currentCase && state.phase !== "graduated";

  return (
    <Frame art="desk-bg" className="booth" as="article" label="Examiner's desk">
      <header className="hud">
        <Frame art="hud-plate" className="hud__plate">
          <span className="hud__title">Precedent, Please</span>
          <span className="hud__sub">Examiner #4471 · Bureau of Intellectual Property Adjudication</span>
        </Frame>
        <div className="hud__stats">
          <Stat label="Docket" value={`${Math.min(state.levelIndex + 1, totalLevels)} / ${totalLevels}`} />
          <Stat label="Mastery" value={`${mastery.passed} / ${mastery.target}`} tone="good" />
          <Stat label="Strikes" value={`${state.strikes} / ${strikeLimit}`} tone={state.strikes ? "bad" : undefined} />
          <Stat label="Pay" value={`${state.salary}`} tone={state.salary < 0 ? "bad" : undefined} />
        </div>
        <div className="hud__toggle" role="group" aria-label="Terminology">
          <span className="hud__togglelabel">Terms</span>
          <button
            type="button"
            className={`seg ${state.term === "casual" ? "seg--on" : ""}`}
            aria-pressed={state.term === "casual"}
            onClick={() => actions.setTerm("casual")}
          >
            Casual
          </button>
          <button
            type="button"
            className={`seg ${state.term === "authentic" ? "seg--on" : ""}`}
            aria-pressed={state.term === "authentic"}
            onClick={() => actions.setTerm("authentic")}
          >
            Authentic
          </button>
        </div>
      </header>

      <main className="play">
        {deskVisible && currentCase && (
          <div className="play__cols">
            <Desk c={currentCase} term={state.term} />
            <div className="play__side">
              <Rulebook permanent={state.permanent} workingId={level?.workingPrecedentId} term={state.term} />
              <StampBar disabled={!canStamp} onStamp={actions.stamp} />
            </div>
          </div>
        )}

        {state.phase === "graduated" && (
          <Frame art="epilogue-bg" className="done" as="section" label="Career complete">
            <h1 className="done__title">The rulebook is written</h1>
            <p className="done__line">
              Six doctrines settled · {state.totalUpheld} upheld · {state.totalReversed} reversed on appeal.
            </p>
            <p className="done__flavor">
              Every precedent you set is permanent now. Somewhere, the next examiner inherits the
              rulebook you wrote — and the AI-era docket is already stacking up.
            </p>
            <button type="button" className="btn btn--primary" onClick={actions.restart}>
              Begin a new career
            </button>
          </Frame>
        )}
      </main>

      {state.phase === "briefing" && level && (
        <BriefingCard
          level={level}
          levelNo={state.levelIndex + 1}
          totalLevels={totalLevels}
          term={state.term}
          onProceed={actions.proceed}
        />
      )}

      {state.phase === "result" && state.lastVerdict && (
        <ResultFlash
          result={state.lastVerdict}
          strikes={state.strikes}
          strikeLimit={strikeLimit}
          onProceed={actions.proceed}
        />
      )}

      {state.phase === "collapsed" && level && (
        <div className="overlay">
          <Frame art="slip-opinion" className="slip slip--collapsed" as="section" label="Docket collapsed">
            <div className="slip__stamp slip__stamp--bad">DOCKET COLLAPSED</div>
            <p className="slip__lede">
              Three reversals on appeal. The Bureau voids the docket and sends it back down. The working
              rule hasn&apos;t changed — re-argue the cases and prove you have it.
            </p>
            <button type="button" className="btn btn--primary" onClick={actions.proceed}>
              Re-open the docket
            </button>
          </Frame>
        </div>
      )}

      {state.phase === "bossIntro" && level && <BossIntro level={level} onProceed={actions.proceed} />}

      {state.phase === "canonize" && level && state.lastVerdict && (
        <CanonizeCard
          level={level}
          result={state.lastVerdict}
          isLast={state.levelIndex + 1 >= totalLevels}
          onProceed={actions.proceed}
        />
      )}
    </Frame>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" }) {
  return (
    <div className={`stat${tone ? ` stat--${tone}` : ""}`}>
      <span className="stat__value">{value}</span>
      <span className="stat__label">{label}</span>
    </div>
  );
}
