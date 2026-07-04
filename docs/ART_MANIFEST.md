# Art Manifest — Precedent, Please

**The one rule:** every image is a **container or a background** with an **empty middle**. The game composites all text and data (names, dates, factor values, rule text, stamp marks) on top in the DOM. **No sprites, no character art, no baked-in text.** One good frame serves hundreds of cases.

- **Format:** PNG. Backgrounds opaque; frames/containers transparent.
- **9-slice:** any frame that holds variable-length text should have **stretchable borders + a plain center** so it scales cleanly. Keep decorative detail in the corners/edges, not the middle.
- **Aesthetic:** dark-satire bureaucracy — worn paper, government-issue ink, "Life + 500 years" dystopia. Bleak, warm, tactile.
- **Naming:** use the asset key below as the filename (e.g. `desk-bg.png`).
- **Delivery:** drop files anywhere for now; final home will be the prototype's `public/art/` (created when the prototype scaffold lands).

## Backgrounds (large, opaque)

| Key | Purpose | Notes / aspect |
|---|---|---|
| `desk-bg` | The examiner's desk / booth — the main play field. | ~16:9. Leave clear zones for the inbox, open dossier, rulebook, and stamp base. |
| `title-bg` | Menu / title screen. | Bureau seal, grim lobby energy. |
| `epilogue-bg` | Backdrop for "what really happened" reveal cards. | Neutral, quieter than the desk. |

## Containers / frames (transparent, ideally 9-slice)

| Key | Purpose | Notes |
|---|---|---|
| `folder-closed` | An incoming case file in the queue. | Reads as a closed manila file; the inbox item. |
| `dossier-open` | The open case-file backing panel (holds caption + evidence chips). | Large; 9-slice. The main reading surface. |
| `document-sheet` | Generic paper sheet for briefs/memos/"the Work" text. | Plain, margined, **9-slice** (variable text length). |
| `exhibit-frame` | Gallery mat for the two exhibits ("Work" + "Accused Work"), shown side by side. | Just the mat/border — contents inside are DOM (title + CSS motif/waveform). |
| `certificate` | Copyright registration certificate. | Ornate border + a seal area; blank fields overlaid with text/date. |
| `rulebook-cover` | The closed Rulebook. | Draggable object on the desk. |
| `rulebook-spread` | Open two-page book spread for rule text. | **9-slice** center for text; visible spine/gutter. |
| `casebook-cover` | The collectible law-library book (closed). | Distinct from the Rulebook. |
| `casebook-page` | Casebook interior page for collected entries. | 9-slice. |
| `stamp-base` | The stamp holder/lever apparatus on the desk. | The physical stamp object; the imprint itself is rendered in-engine. |
| `slip-opinion` | The "SLIP OPINION" morning bulletin sheet. | Distinct telegram/memo look — signals a new precedent. |
| `note-slip` | The Commons underground note (faction beat). | Furtive, hand-passed feel. |
| `bribe-envelope` | The Estate bribe envelope (faction beat). | Officious, moneyed. |

## Optional (pure CSS can substitute)

| Key | Purpose |
|---|---|
| `hud-plate` | Nameplate strip behind the day/quota/salary readout. |
| `evidence-card` | Textured card behind each factor chip. |
| `id-photo-frame` | Empty frame if a litigant ever needs a "face" — holds an abstract silhouette, **not** a sprite. |

## Explicitly NOT art assets (rendered in-engine)

- The three **stamp imprints** — `INFRINGES` / `FAIR USE` / `DISMISS` — styled SVG/CSS text. Keeps them crisp, recolorable, and localizable.
- All **factor chips** and their YES/NO states — DOM/CSS.
- Any **case-specific artwork** (album covers, code, sculptures) — represented by `exhibit-frame` + DOM/CSS content, never bespoke images.
