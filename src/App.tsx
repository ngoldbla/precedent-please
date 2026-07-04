/**
 * App shell — the booth around the desk (DESIGN.md §7, §8). HUD readout
 * (day / quota / accuracy / reversals), the casual↔authentic toggle, and the
 * phase router: slip opinion → desk → epilogue → done.
 */

import { useDocket } from "./state/useDocket";
import { Frame } from "./desk/Frame";
import { Desk } from "./desk/Desk";
import { Rulebook } from "./desk/Rulebook";
import { StampBar } from "./desk/StampBar";
import { SlipOpinion } from "./desk/SlipOpinion";
import { EpilogueCard } from "./desk/EpilogueCard";

export default function App() {
  const { state, actions, currentCase, totalCases } = useDocket();
  const dayNo = Math.min(state.index + 1, totalCases);

  return (
    <Frame art="desk-bg" className="booth" as="article" label="Examiner's desk">
      <header className="hud">
        <Frame art="hud-plate" className="hud__plate">
          <span className="hud__title">Precedent, Please</span>
          <span className="hud__sub">Examiner #4471 · Bureau of Intellectual Property Adjudication</span>
        </Frame>
        <div className="hud__stats">
          <Stat label="Case" value={`${dayNo} / ${totalCases}`} />
          <Stat label="Upheld" value={String(state.correctCount)} tone="good" />
          <Stat label="Reversed" value={String(state.reversals)} tone={state.reversals ? "bad" : undefined} />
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
        {currentCase && (state.phase === "case" || state.phase === "epilogue") ? (
          <div className="play__cols">
            <Desk c={currentCase} term={state.term} />
            <div className="play__side">
              <Rulebook unlocked={state.unlocked} term={state.term} />
              <StampBar disabled={state.phase !== "case"} onStamp={actions.stamp} />
            </div>
          </div>
        ) : null}

        {state.phase === "done" && (
          <Frame art="epilogue-bg" className="done" as="section" label="Docket cleared">
            <h1 className="done__title">Docket cleared</h1>
            <p className="done__line">
              {state.correctCount} upheld · {state.reversals} reversed on appeal, across {totalCases} cases.
            </p>
            <p className="done__flavor">
              The backlog never ends. Somewhere a takedown bot is already drafting tomorrow&apos;s docket.
            </p>
            <button type="button" className="btn btn--primary" onClick={actions.restart}>
              New docket
            </button>
          </Frame>
        )}
      </main>

      {state.phase === "slip" && (
        <SlipOpinion precedentIds={state.pendingSlip} term={state.term} onAck={actions.ackSlip} />
      )}

      {state.phase === "epilogue" && currentCase && state.lastVerdict && (
        <EpilogueCard
          c={currentCase}
          result={state.lastVerdict}
          isLast={state.index + 1 >= totalCases}
          onNext={actions.next}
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
