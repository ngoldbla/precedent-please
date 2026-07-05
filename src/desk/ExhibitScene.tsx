/**
 * The procedural exhibit floor (critique.md B1, Tier 0). Renders one work of a case
 * as a deterministic, representational SVG — a framed "canvas" (album/photo/logo/…)
 * or a stack of "lines" (code/book/form). The composition + the A→B relationship are
 * computed in `exhibitArt.ts`; this file only paints them.
 *
 * The diagnostic signal rides **position** (silhouette) and **texture**, so it survives
 * grayscale and colour-blindness; palette is redundant reinforcement. Fully static —
 * no animation to gate behind `prefers-reduced-motion`.
 */

import type { Case } from "../engine/types";
import { composition, type Mark, type Role } from "./exhibitArt";

/** Texture overlay for one cell/bar — the grayscale-safe rework channel. */
function Texture({ m, x, y, w, h, dark }: { m: Mark; x: number; y: number; w: number; h: number; dark: boolean }) {
  if (m.texture === 0) return null;
  const ink = dark ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.72)";
  if (m.texture === 1) {
    // hatch — two diagonals
    return (
      <>
        <line x1={x} y1={y + h} x2={x + w} y2={y} stroke={ink} strokeWidth={1.4} />
        <line x1={x + w / 2} y1={y + h} x2={x + w} y2={y + h / 2} stroke={ink} strokeWidth={1.4} />
      </>
    );
  }
  // dots
  return <circle cx={x + w / 2} cy={y + h / 2} r={Math.min(w, h) * 0.18} fill={ink} />;
}

function Canvas({ comp, dark }: { comp: ReturnType<typeof composition>; dark: boolean }) {
  const { n, marks } = comp;
  const pad = 6;
  const cell = (100 - pad * 2) / n;
  const g = cell * 0.12;
  return (
    <>
      {marks.map((m, i) => {
        if (!m.on) return null;
        const col = i % n;
        const row = Math.floor(i / n);
        const x = pad + col * cell + g / 2;
        const y = pad + row * cell + g / 2;
        const w = cell - g;
        const h = cell - g;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill={m.color} />
            <Texture m={m} x={x} y={y} w={w} h={h} dark={dark} />
          </g>
        );
      })}
    </>
  );
}

function Lines({ comp, dark }: { comp: ReturnType<typeof composition>; dark: boolean }) {
  const { n, marks } = comp;
  const top = 12;
  const gap = (100 - top - 8) / n;
  const barH = gap * 0.5;
  return (
    <>
      {marks.map((m, i) => {
        const y = top + i * gap;
        const x = 8 + m.indent * 84;
        const w = Math.max(6, m.len * (92 - m.indent * 84));
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={barH} rx={1} fill={m.color} />
            <Texture m={m} x={x} y={y} w={w} h={barH} dark={dark} />
          </g>
        );
      })}
    </>
  );
}

export function ExhibitScene({ c, role, className }: { c: Case; role: Role; className?: string }) {
  const comp = composition(c, role);
  const bg = comp.dark ? "#161616" : "#f4f4f4";
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-hidden
    >
      <rect x={0} y={0} width={100} height={100} fill={bg} />
      {comp.layout === "canvas" ? <Canvas comp={comp} dark={comp.dark} /> : <Lines comp={comp} dark={comp.dark} />}
      {/* kind watermark — what sort of work this is, at a glance */}
      <text
        x={94}
        y={94}
        textAnchor="end"
        fontSize={11}
        fill={comp.dark ? "rgba(255,255,255,0.5)" : "rgba(22,22,22,0.42)"}
        fontFamily="inherit"
      >
        {comp.glyph}
      </text>
    </svg>
  );
}
