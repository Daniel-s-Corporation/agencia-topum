"use client";

import { motion, type Transition } from "motion/react";
import { useId } from "react";
import { SYMBOL_PATHS } from "@/lib/logo-paths";

export const DRAW_EASE: Transition["ease"] = [0.65, 0, 0.35, 1];

// Construction lines borrowed from the logo's blueprint: base, axis, the 45° flanks and
// the golden circles. Coordinates live in the symbol's own space (1095 × 671).
const GUIDES = [
  "M-110 668H1205",
  "M548 -150V760",
  "M-60 668L548 -80L1156 668",
  "M180 668L548 220L916 668",
];
const CIRCLES = [
  { cx: 548, cy: 300, r: 380 },
  { cx: 900, cy: 520, r: 150 },
  { cx: 900, cy: 520, r: 93 },
];

const PARTS = [
  { key: "base", d: SYMBOL_PATHS.base, delay: 0.55, rise: 46 },
  { key: "ridge", d: SYMBOL_PATHS.ridge, delay: 0.85, rise: 30 },
  { key: "peak", d: SYMBOL_PATHS.peak, delay: 1.15, rise: 16 },
] as const;

export const FILL_AT = 2.1;

/**
 * The TOPUM symbol drafted over its blueprint, base first, then filled with the
 * Neon Horizon gradient. `play` starts it; `keepGuides` leaves the blueprint visible.
 */
export function LogoConstruction({
  play,
  keepGuides = false,
  className,
}: {
  play: boolean;
  keepGuides?: boolean;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const state = play ? "on" : "off";
  const guideOpacity = keepGuides ? 1 : 0;

  return (
    <svg viewBox="-130 -170 1355 950" className={`overflow-visible ${className ?? ""}`} aria-hidden>
      <defs>
        <linearGradient id={`fill-${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--pink)" />
          <stop offset="0.5" stopColor="var(--sunset)" />
          <stop offset="1" stopColor="var(--ink)" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <motion.g
        stroke="var(--neon)"
        strokeWidth={2}
        fill="none"
        initial="off"
        animate={state}
        variants={{ off: { opacity: 0.55 }, on: { opacity: [0.55, 0.55, guideOpacity * 0.55] } }}
        transition={{ duration: 3.6, times: [0, 0.7, 1] }}
      >
        {GUIDES.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            variants={{ off: { pathLength: 0 }, on: { pathLength: 1 } }}
            transition={{ duration: 1.1, delay: i * 0.12, ease: DRAW_EASE }}
          />
        ))}
        {CIRCLES.map((c, i) => (
          <motion.circle
            key={i}
            {...c}
            variants={{ off: { pathLength: 0 }, on: { pathLength: 1 } }}
            transition={{ duration: 1.4, delay: 0.25 + i * 0.15, ease: DRAW_EASE }}
          />
        ))}
      </motion.g>

      <g filter={`url(#glow-${id})`}>
        {PARTS.map((p, i) => (
          <motion.path
            key={p.key}
            d={p.d}
            stroke="var(--sunset)"
            strokeWidth={4}
            strokeLinejoin="round"
            fill={`url(#fill-${id})`}
            initial="off"
            animate={state}
            variants={{
              off: { pathLength: 0, fillOpacity: 0, y: p.rise, strokeOpacity: 1 },
              on: { pathLength: 1, fillOpacity: 1, y: 0, strokeOpacity: 0 },
            }}
            transition={{
              pathLength: { duration: 1.3, delay: p.delay, ease: DRAW_EASE },
              y: { duration: 1.6, delay: p.delay, ease: DRAW_EASE },
              fillOpacity: { duration: 0.6, delay: FILL_AT + i * 0.12 },
              strokeOpacity: { duration: 0.4, delay: FILL_AT + 0.6 },
            }}
          />
        ))}
      </g>
    </svg>
  );
}
