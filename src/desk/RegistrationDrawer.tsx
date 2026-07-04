/**
 * The registration certificate, in a modal drawer (handoff §4). Carbon
 * structured-list of the certificate fields; a forged seal shows a red ring + a red
 * flag so the DISMISS discrepancy is catchable (DESIGN.md §2). A non-copyright
 * "brand mark" registration (no real number) is flagged in amber, not red.
 */

import type { Registration } from "../engine/types";

export function RegistrationDrawer({
  open,
  onClose,
  reg,
}: {
  open: boolean;
  onClose: () => void;
  reg?: Registration;
}) {
  const bad = reg ? reg.valid === false : false;
  const brandMark = reg ? reg.number === "—" : false;

  return (
    <aside className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open} aria-label="Registration certificate">
      <div className="drawer__hd">
        <div className="mob-handle" aria-hidden />
        <h4>Registration certificate</h4>
        <button className="drawer__x" type="button" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <div className="drawer__bd">
        {!reg ? (
          <p className="reg-empty">No registration on file for this dispute.</p>
        ) : (
          <div className={`cert${bad ? " bad" : ""}`}>
            <h5>Certificate of Registration</h5>
            <div className="org">Bureau of Intellectual Property Adjudication</div>
            <div className="row"><span className="k">Registrant</span><span className="val">{reg.registrant}</span></div>
            <div className="row"><span className="k">Reg. no.</span><span className="val">{reg.number}</span></div>
            <div className="row"><span className="k">Year</span><span className="val">{reg.year}</span></div>
            <div className="seal" aria-hidden>{bad ? "VOID" : "SEAL"}</div>
            {bad && <div className="flag">Seal forged · number format impossible — the certificate fails on its face.</div>}
            {!bad && brandMark && <div className="flag warn">Brand mark, not a copyright registration.</div>}
          </div>
        )}
      </div>
    </aside>
  );
}
