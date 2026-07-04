/**
 * The docket-collapsed beat (DESIGN.md §8) — a Carbon bottom-sheet. Three reversals
 * void the docket and send it back down; the working rule is unchanged and the cases
 * re-drill. A clean, on-theme fail loop: more paperwork, never a game-over.
 */

export function CollapsedCard({ onProceed }: { onProceed: () => void }) {
  return (
    <section className="sheetcard sheetcard--bad" aria-label="Docket collapsed">
      <span className="sheetcard__tag sheetcard__tag--bad">DOCKET COLLAPSED</span>
      <p>
        Three reversals on appeal. The Bureau voids the docket and sends it back down. The working rule
        hasn&apos;t changed — re-argue the cases and prove you have it.
      </p>
      <div className="sheetcard__actions">
        <button type="button" className="btn btn--primary" onClick={onProceed} autoFocus>
          Re-open the docket
        </button>
      </div>
    </section>
  );
}
