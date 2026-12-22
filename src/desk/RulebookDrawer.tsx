/**
 * The Rulebook, in a right-rail drawer (desktop, non-modal) / bottom sheet (mobile).
 * Progressive disclosure (README P0): the working rule on top, then only the
 * permanent rules the player has actually put in play, then a "N more unlock…" note —
 * never all eight at once. Header reads "X of 8 in play".
 *
 * "Check the cite" opens this drawer scrolled to (and highlighting) the cited rule.
 */

import { PrivacyLinks } from "./PrivacyLinks";
import { useEffect, useRef } from "react";
import type { Terminology } from "../engine/factors";
import type { Precedent, Regime } from "../engine/types";
import { PRECEDENTS, PRECEDENT_BY_ID } from "../content/precedents";
import { regimeOf } from "../engine/regimes";

export interface RulebookView {
  /** The provisional working rule for this docket (undefined once canonized). */
  working?: Precedent;
  /** Permanent rules the player has encountered, in rulebook order. */
  rules: Precedent[];
  /** Working + permanent-in-play. */
  shownCount: number;
  /** Rules not yet unlocked. */
  lockedCount: number;
  /** Every rulebook page (denominator for "X of N"). */
  total: number;
}

/**
 * What the Rulebook shows right now — shared by the drawer and the rail-tab label.
 * Scoped to the active case's `regime` so a cross-IP division shows only its own pages
 * (and its own "always in play" anchor rule), never the whole cross-regime corpus.
 */
export function rulebookView(
  permanent: string[],
  encountered: string[],
  workingId?: string,
  regime?: Regime,
): RulebookView {
  const primaryRuleId = regimeOf(regime).primaryRuleId;
  const inRegime = PRECEDENTS.filter((p) => (p.regime ?? "copyright") === (regime ?? "copyright"));
  const working = workingId && !permanent.includes(workingId) ? PRECEDENT_BY_ID[workingId] : undefined;
  const rules = inRegime.filter(
    (p) => permanent.includes(p.id) && (p.id === primaryRuleId || encountered.includes(p.id)),
  );
  const shownCount = rules.length + (working ? 1 : 0);
  return { working, rules, shownCount, lockedCount: inRegime.length - shownCount, total: inRegime.length };
}

export function RulebookDrawer({
  open,
  onClose,
  permanent,
  encountered,
  workingId,
  regime,
  term,
  citedId,
}: {
  open: boolean;
  onClose: () => void;
  permanent: string[];
  encountered: string[];
  workingId?: string;
  /** The active case's regime — scopes which Rulebook pages appear. */
  regime?: Regime;
  term: Terminology;
  /** When set (via "check the cite"), scroll to and highlight this rule. */
  citedId?: string | null;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const { working, rules, shownCount, lockedCount, total } = rulebookView(permanent, encountered, workingId, regime);
  const text = (p: Precedent) => (term === "authentic" ? p.authenticText : p.plainText);

  // The cited rule may be out-of-regime or not-yet-encountered, so it wouldn't appear in
  // the progressive list — surface it explicitly so "check the cite" always has a target
  // to scroll to and highlight, rather than silently landing on the working rule.
  const alreadyShown = citedId != null && (working?.id === citedId || rules.some((p) => p.id === citedId));
  const citedExtra = citedId && !alreadyShown ? PRECEDENT_BY_ID[citedId] : undefined;

  // Scroll the cited rule into view when the drawer opens on a check-the-cite.
  useEffect(() => {
    if (!open || !citedId) return;
    const el = bodyRef.current?.querySelector(`[data-rule-id="${citedId}"]`);
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [open, citedId]);

  return (
    <aside className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open} aria-label="Rulebook">
      <div className="drawer__hd">
        <div className="mob-handle" aria-hidden />
        <h4>Rulebook</h4>
        <span className="sub">{shownCount} of {total} in play</span>
        <button className="drawer__x" type="button" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <div className="drawer__bd" ref={bodyRef}>
        <div className="rb-note">
          Rules appear as cases put them in play. Master this docket to make the working rule permanent —
          and reveal the real case behind it.
        </div>

        {citedExtra && (
          <div className="rule rule--cited" data-rule-id={citedExtra.id}>
            <div className="rule__hd">
              <span className="rule__nm">{citedExtra.title}</span>
              <span className="rule__tag cited">Cited</span>
            </div>
            <p className="rule__tx">{text(citedExtra)}</p>
            {term === "authentic" && citedExtra.realCase && <cite className="rule__cite">{citedExtra.realCase}</cite>}
          </div>
        )}

        {working && (
          <div className={`rule rule--working${citedId === working.id ? " rule--cited" : ""}`} data-rule-id={working.id}>
            <div className="rule__hd">
              <span className="rule__nm">{working.title}</span>
              <span className="rule__tag prov">Working</span>
            </div>
            <p className="rule__tx">{text(working)}</p>
          </div>
        )}

        {rules.map((p) => (
          <div className={`rule${citedId === p.id ? " rule--cited" : ""}`} data-rule-id={p.id} key={p.id}>
            <div className="rule__hd">
              <span className="rule__nm">{p.title}</span>
              <span className="rule__tag perm">Permanent</span>
            </div>
            <p className="rule__tx">{text(p)}</p>
            {term === "authentic" && p.realCase && <cite className="rule__cite">{p.realCase}</cite>}
          </div>
        ))}

        {lockedCount > 0 && (
          <div className="rb-locked">{lockedCount} more rule{lockedCount === 1 ? "" : "s"} unlock as later dockets put them in play.</div>
        )}

        <PrivacyLinks />
      </div>
    </aside>
  );
}
