import { useId } from "react";
import type { Pattern as PatternName } from "./designs";

const tiles: Record<PatternName, { size: number; svg: (c: string) => React.ReactNode }> = {
  claws: {
    size: 220,
    svg: (c) => (
      <g fill="none" stroke={c} strokeWidth="6" strokeLinecap="round">
        <path d="M40 30 C 52 90, 44 140, 58 190" />
        <path d="M80 20 C 96 80, 86 140, 104 200" />
        <path d="M120 30 C 134 90, 126 140, 140 190" />
      </g>
    ),
  },
  filigree: {
    size: 160,
    svg: (c) => (
      <g fill="none" stroke={c} strokeWidth="1.2">
        <path d="M0 80 C 40 20, 120 20, 160 80 C 120 140, 40 140, 0 80Z" />
        <circle cx="80" cy="80" r="22" />
        <path d="M80 0 C 60 40, 100 40, 80 80 C 60 120, 100 120, 80 160" />
      </g>
    ),
  },
  picado: {
    size: 120,
    svg: (c) => (
      <g fill={c}>
        <path d="M0 0 H120 V60 Q 105 78 90 60 Q 75 78 60 60 Q 45 78 30 60 Q 15 78 0 60Z" />
        <circle cx="30" cy="25" r="7" fill="none" stroke={c} />
        <circle cx="90" cy="25" r="7" fill="none" stroke={c} />
        <path d="M60 15 l6 12 h-12z" />
      </g>
    ),
  },
  waves: {
    size: 120,
    svg: (c) => (
      <g fill="none" stroke={c} strokeWidth="5" strokeLinecap="round">
        <path d="M0 40 Q 30 10 60 40 T 120 40" />
        <path d="M0 90 Q 30 60 60 90 T 120 90" />
      </g>
    ),
  },
  diamonds: {
    size: 60,
    svg: (c) => (
      <g fill="none" stroke={c} strokeWidth="1.5">
        <path d="M30 0 L60 30 L30 60 L0 30Z" />
        <circle cx="30" cy="30" r="2.5" fill={c} />
      </g>
    ),
  },
  dots: {
    size: 48,
    svg: (c) => (
      <g fill={c}>
        <circle cx="12" cy="12" r="6" />
        <circle cx="36" cy="36" r="6" />
      </g>
    ),
  },
  bubbles: {
    size: 180,
    svg: (c) => (
      <g fill="none" stroke={c} strokeWidth="3">
        <circle cx="40" cy="50" r="26" />
        <circle cx="130" cy="40" r="12" />
        <circle cx="110" cy="130" r="34" />
        <circle cx="30" cy="150" r="9" />
      </g>
    ),
  },
  rays: {
    size: 0,
    svg: () => null,
  },
  sparks: {
    size: 200,
    svg: (c) => (
      <g stroke={c} strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 10 }, (_, k) => {
          const a = (k * Math.PI) / 5;
          return <line key={k} x1={60 + 10 * Math.cos(a)} y1={60 + 10 * Math.sin(a)} x2={60 + 34 * Math.cos(a)} y2={60 + 34 * Math.sin(a)} />;
        })}
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k * Math.PI) / 4;
          return <line key={`b${k}`} x1={150 + 6 * Math.cos(a)} y1={150 + 6 * Math.sin(a)} x2={150 + 20 * Math.cos(a)} y2={150 + 20 * Math.sin(a)} />;
        })}
      </g>
    ),
  },
  checker: {
    size: 80,
    svg: (c) => (
      <g fill={c}>
        <rect x="0" y="0" width="40" height="40" />
        <rect x="40" y="40" width="40" height="40" />
      </g>
    ),
  },
};

export default function Pattern({ name, color, opacity = 0.12 }: { name: PatternName; color: string; opacity?: number }) {
  const uid = useId();
  if (name === "rays") {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: opacity * 2,
          background: `repeating-conic-gradient(from 0deg at 50% 110%, ${color} 0deg 6deg, transparent 6deg 18deg)`,
        }}
      />
    );
  }
  const t = tiles[name];
  const id = `pat-${name}-${uid.replace(/:/g, "")}`;
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity }}>
      <defs>
        <pattern id={id} width={t.size} height={t.size} patternUnits="userSpaceOnUse">
          {t.svg(color)}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
