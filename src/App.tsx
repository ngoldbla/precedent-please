/**
 * App shell — the locked, single-screen desk (handoff §3). One screen that never
 * scrolls: HUD (flex:none) · stage (flex:1, holds the case + drawers + result strip)
 * · StampBar (flex:none, pinned bottom). All reference material lives in pull-out
 * drawers anchored inside the stage, so they never cover the HUD or the stamps.
 *
 * The `useCampaign` phase machine is unchanged in shape — only the presentation:
 * the result becomes an in-frame strip, and the phase overlays (briefing / boss /
 * canonize / collapsed) become Carbon bottom-sheet cards.
 */

import { useState } from "react";
import { useCampaign } from "./state/useCampaign";
import { Hud } from "./desk/Hud";
import { Desk } from "./desk/Desk";
import { StampBar } from "./desk/StampBar";
import { ResultStrip } from "./desk/ResultStrip";
import { RulebookDrawer, rulebookView } from "./desk/RulebookDrawer";
import { RegistrationDrawer } from "./desk/RegistrationDrawer";
import { ExhibitDrawer } from "./desk/ExhibitDrawer";
import { BriefingCard } from "./desk/BriefingCard";
import { BossIntro } from "./desk/BossIntro";
import { CanonizeCard } from "./desk/CanonizeCard";
import { CollapsedCard } from "./desk/CollapsedCard";
import { Welcome } from "./desk/Welcome";

type DrawerName = "rb" | "reg" | "exh";

/** Per-tab flag so the cold open shows once a session, not on every hot-reload. */
const BOOT_KEY = "pp:booted";
const bootedThisSession = (() => {
  try {
    return sessionStorage.getItem(BOOT_KEY) === "1";
  } catch {
    return false;
  }
})();

export default function App() {
  const {
    state,
    actions,
    level,
    currentCase,
    showingBoss,
    queuePosition,
    regimeSpec,
    rotatedInto,
    defenseUnlocked,
    strikeLimit,
    totalLevels,
    division,
  } = useCampaign();

  const [drawer, setDrawer] = useState<DrawerName | null>(null);
  const [citeTarget, setCiteTarget] = useState<string | null>(null);
  // The one-time cold open (splash → orientation) runs before the desk boots, so the
  // first thing a player sees is the pitch — not an abrupt Docket-1 briefing. It shows
  // once per browser-tab session: survives a hot-reload/refresh, resets in a new tab.
  const [booted, setBooted] = useState(bootedThisSession);
  const enter = () => {
    try {
      sessionStorage.setItem(BOOT_KEY, "1");
    } catch {
      // sessionStorage can throw in private modes / sandboxed frames — the flag is a
      // nicety, so fall back to in-memory state and never block entering the desk.
    }
    setBooted(true);
  };

  const { phase } = state;
  const canStamp = phase === "docket" || phase === "boss";
  const modalDrawer = drawer === "reg" || drawer === "exh";

  const closeDrawers = () => {
    setDrawer(null);
    setCiteTarget(null);
  };
  const openDrawer = (d: DrawerName) => setDrawer(d);
  const checkCite = () => {
    setCiteTarget(currentCase?.claim.citedPrecedentId ?? null);
    setDrawer("rb");
  };
  // Advancing always dismisses any open drawer so the next case starts clean.
  const proceed = () => {
    closeDrawers();
    actions.proceed();
  };

  const rbView = rulebookView(state.permanent, state.encountered, level?.workingPrecedentId, currentCase?.regime);
  const caseLabel = showingBoss ? "Boss" : `${queuePosition.index} / ${queuePosition.total}`;
  const graduated = phase === "graduated";

  if (!booted) {
    return (
      <div className="app">
        <div className="screen">
          <Welcome totalLevels={totalLevels} onEnter={enter} />
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="screen">
        <Hud
          division={division}
          caseLabel={caseLabel}
          strikes={state.strikes}
          strikeLimit={strikeLimit}
          pay={state.salary}
          term={state.term}
          onTerm={actions.setTerm}
          onHelp={() => openDrawer("rb")}
        />

        <div className="stage">
          {currentCase && !graduated && (
            <Desk
              c={currentCase}
              term={state.term}
              onOpenExhibit={() => openDrawer("exh")}
              onOpenReg={() => openDrawer("reg")}
              onCheckCite={checkCite}
            />
          )}

          {/* Rulebook openers — rail tab (desktop) / bar above the stamps (mobile). */}
          {currentCase && !graduated && (
            <>
              <button className="railtab" type="button" onClick={() => openDrawer("rb")} aria-label="Open the Rulebook">
                <span className="ic" aria-hidden>▤</span> Rulebook <span className="c">· {rbView.shownCount} of {rbView.total}</span>
              </button>
              <button className="sheetbar" type="button" onClick={() => openDrawer("rb")}>
                Rulebook<span className="c">{rbView.shownCount} of {rbView.total} in play</span><span className="ar">▲</span>
              </button>
            </>
          )}

          {phase === "result" && state.lastVerdict && (
            <ResultStrip
              result={state.lastVerdict}
              regime={currentCase?.regime}
              strikes={state.strikes}
              strikeLimit={strikeLimit}
              nextLabel={state.inBoss ? "Re-argue ▸" : "Next case ▸"}
              onProceed={proceed}
            />
          )}

          {/* Scrim only for the modal drawers (Reg / Exhibit); Rulebook is non-modal. */}
          <div className={`scrim${modalDrawer ? " is-open" : ""}`} onClick={closeDrawers} aria-hidden />
          <RulebookDrawer
            open={drawer === "rb"}
            onClose={closeDrawers}
            permanent={state.permanent}
            encountered={state.encountered}
            workingId={level?.workingPrecedentId}
            regime={currentCase?.regime}
            term={state.term}
            citedId={citeTarget}
          />
          <RegistrationDrawer open={drawer === "reg"} onClose={closeDrawers} reg={currentCase?.registration} />
          <ExhibitDrawer open={drawer === "exh"} onClose={closeDrawers} works={currentCase?.works} />

          {/* Phase cards — Carbon bottom-sheets over the stage. */}
          {phase === "briefing" && level && (
            <BriefingCard
              level={level}
              division={division}
              rotationDepartment={rotatedInto?.department ?? null}
              term={state.term}
              onProceed={proceed}
            />
          )}
          {phase === "bossIntro" && level && <BossIntro level={level} onProceed={proceed} />}
          {phase === "canonize" && level && state.lastVerdict && (
            <CanonizeCard
              level={level}
              result={state.lastVerdict}
              isLast={state.levelIndex + 1 >= totalLevels}
              onProceed={proceed}
            />
          )}
          {phase === "collapsed" && <CollapsedCard onProceed={proceed} />}

          {graduated && (
            <section className="done" aria-label="Career complete">
              <h1>The rulebook is written</h1>
              <p className="done__line">
                {totalLevels} doctrines settled · {state.totalUpheld} upheld · {state.totalReversed} reversed on appeal.
              </p>
              <p className="done__flavor">
                Every precedent you set is permanent now. Somewhere, the next examiner inherits the
                rulebook you wrote — and the AI-era docket is already stacking up.
              </p>
              <div className="sheetcard__actions">
                <button type="button" className="btn btn--primary" onClick={actions.restart}>
                  Begin a new career
                </button>
              </div>
            </section>
          )}
        </div>

        <StampBar disabled={!canStamp} spec={regimeSpec} defenseUnlocked={defenseUnlocked} onStamp={actions.stamp} />
      </div>
    </div>
  );
}
