/**
 * The copyright registration certificate exhibit (DESIGN.md §2, §11).
 * The ornate border is a container; the fields are DOM overlaid on it. A forged
 * seal is flagged so the player can catch it — the copyright analogue of a
 * forged passport seal.
 */

import type { Registration } from "../engine/types";
import { Frame } from "./Frame";

export function Certificate({ reg }: { reg: Registration }) {
  return (
    <Frame art="certificate" className={`certificate${reg.valid ? "" : " certificate--forged"}`} as="section" label="Registration certificate">
      <header className="certificate__head">Bureau of Intellectual Property Adjudication</header>
      <div className="certificate__title">Certificate of Registration</div>
      <dl className="certificate__fields">
        <div>
          <dt>Registrant</dt>
          <dd>{reg.registrant}</dd>
        </div>
        <div>
          <dt>Reg. No.</dt>
          <dd>{reg.number}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{reg.year}</dd>
        </div>
      </dl>
      <div className={`certificate__seal${reg.valid ? "" : " certificate__seal--forged"}`} aria-hidden>
        {reg.valid ? "✶" : "✗"}
      </div>
      <div className="certificate__sealnote">{reg.valid ? "SEAL" : "SEAL — INVALID"}</div>
    </Frame>
  );
}
