"use client";

import { motion, type MotionValue } from "motion/react";
import { ART_SIZE, CAMPS, ROUTE_D, TONE_MATRICES } from "@/lib/method-route";

type Props = {
  /** 0..1, how much of the route is lit (follows the scroll). */
  progress: MotionValue<number>;
  active: number | null;
  onActive: (i: number | null) => void;
  labels: { n: string; title: string }[];
  className?: string;
};

/**
 * The method as a climb. The painted mountain is the base layer, recolored per
 * theme by an SVG color matrix; the route and camps are live SVG on top, traced
 * to sit exactly where the painting had them. On phones a fog bank in the
 * painting's own mist tones carries the base out to both screen edges.
 */
export function MethodMountain({ progress, active, onActive, labels, className = "" }: Props) {
  return (
    <svg
      viewBox={`0 0 ${ART_SIZE.w} ${ART_SIZE.h}`}
      className={`method-mountain block h-auto w-full overflow-visible ${className}`}
      role="img"
      aria-label="Montanha com a rota dos quatro acampamentos do método até a bandeira da TOPUM no topo"
    >
      <defs>
        <radialGradient id="mm-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="var(--mtn-sun)" stopOpacity="0.7" />
          <stop offset="0.72" stopColor="var(--mtn-sun)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--mtn-sun)" stopOpacity="0" />
        </radialGradient>
        {(Object.keys(TONE_MATRICES) as (keyof typeof TONE_MATRICES)[]).map((id) => (
          <filter key={id} id={`mm-tone-${id}`} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={TONE_MATRICES[id]} />
          </filter>
        ))}
        <filter id="mm-fog" x="-300" y="700" width="2136" height="600" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <linearGradient id="mm-floor" x1="0" y1="985" x2="0" y2="1180" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--night)" stopOpacity="0" />
          <stop offset="0.45" stopColor="var(--night)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--night)" />
        </linearGradient>
        <filter id="mm-glow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* Sun behind the peak */}
      <circle cx="930" cy="430" r="360" fill="url(#mm-sun)" />

      <image className="mm-art" href="/images/method-mountain.webp" width={ART_SIZE.w} height={ART_SIZE.h} />

      {/* Phone-only fog bank: closes the painting's ragged base from edge to edge.
          Its colors are the painting's mist, so the theme re-toning applies to it too. */}
      <g className="lg:hidden" aria-hidden>
        <g className="mm-art">
          <g filter="url(#mm-fog)">
            <rect x="-200" y="1010" width="1936" height="100" fill="#838aa8" />
            {/* Mid-tone body, rising at the sides where the painting is open */}
            <ellipse cx="-30" cy="955" rx="260" ry="115" fill="#9aa0bb" />
            <ellipse cx="1570" cy="930" rx="250" ry="125" fill="#9aa0bb" />
            <ellipse cx="760" cy="1035" rx="760" ry="60" fill="#9aa0bb" />
            {/* Sunlit cloud tops */}
            <ellipse cx="10" cy="895" rx="170" ry="62" fill="#c8c0d4" />
            <ellipse cx="250" cy="965" rx="190" ry="52" fill="#c8c0d4" />
            <ellipse cx="540" cy="990" rx="230" ry="44" fill="#c8c0d4" />
            <ellipse cx="880" cy="1005" rx="250" ry="40" fill="#c8c0d4" />
            <ellipse cx="1170" cy="975" rx="210" ry="54" fill="#c8c0d4" />
            <ellipse cx="1430" cy="925" rx="190" ry="70" fill="#c8c0d4" />
            <ellipse cx="1590" cy="870" rx="130" ry="80" fill="#c8c0d4" />
          </g>
        </g>
        <rect x="-200" y="985" width="1936" height="400" fill="url(#mm-floor)" />
      </g>

      {/* Route: a faint track that is always there, lit up as the page scrolls */}
      <path d={ROUTE_D} fill="none" stroke="var(--mtn-route)" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
      <motion.path
        d={ROUTE_D}
        fill="none"
        stroke="var(--sunset)"
        strokeWidth="22"
        strokeLinecap="round"
        filter="url(#mm-glow)"
        style={{ pathLength: progress }}
      />
      <motion.path
        d={ROUTE_D}
        fill="none"
        stroke="var(--pink)"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.9"
        style={{ pathLength: progress }}
      />
      <motion.path
        d={ROUTE_D}
        fill="none"
        stroke="var(--mtn-route)"
        strokeWidth="5"
        strokeLinecap="round"
        style={{ pathLength: progress }}
      />

      {/* Camps */}
      {CAMPS.map(([x, y], i) => {
        const on = active === i;
        const { n, title } = labels[i];
        const tipW = 70 + title.length * 20;
        return (
          <g
            key={n}
            className="mm-camp"
            data-active={on || undefined}
            onMouseEnter={() => onActive(i)}
            onMouseLeave={() => onActive(null)}
            onClick={() => onActive(i)}
          >
            <circle className="mm-pulse" cx={x} cy={y} r="34" fill="var(--sunset)" style={{ animationDelay: `${i * 0.5}s` }} />
            <g className="mm-node">
              <circle cx={x} cy={y} r="46" fill="var(--sunset)" opacity="0.45" filter="url(#mm-glow)" />
              <circle cx={x} cy={y} r="30" fill="var(--mtn-node)" stroke="var(--pink)" strokeWidth="9" />
              <circle cx={x} cy={y} r="35" fill="none" stroke="var(--sunset)" strokeWidth="2.5" />
            </g>
            {/* Larger hit area for the pointer and fingers */}
            <circle cx={x} cy={y} r="64" fill="transparent" />
            <g className="mm-tip" transform={`translate(${x + 56} ${y - 38})`}>
              <rect width={tipW} height="76" rx="38" fill="var(--night)" stroke="var(--sunset)" strokeWidth="2.5" />
              <text x="30" y="50" className="font-heading" fontSize="34" fontWeight="700">
                <tspan fill="var(--sunset)">{n}</tspan>
                <tspan fill="var(--ink)" dx="14">
                  {title}
                </tspan>
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
