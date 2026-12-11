"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { SYMBOL_PATHS } from "@/lib/logo-paths";

/** The five stages of the symbol, top layer first. The last one is the icon on the phone. */
export const BUILD_STEPS = [
  {
    title: "Conceito",
    text: "O ponto de partida. Definimos a essência, os valores e a mensagem que a marca precisa transmitir.",
  },
  {
    title: "Estrutura",
    text: "Damos forma à estratégia. Estabelecemos os elementos visuais, proporções e hierarquia que sustentam a identidade.",
  },
  {
    title: "Abstração",
    text: "Transformamos ideias em linguagem visual. Simplificamos conceitos em formas, elementos e significados.",
  },
  {
    title: "Consolidação",
    text: "Unimos estratégia e expressão visual em uma identidade coesa, consistente e alinhada ao posicionamento da marca.",
  },
  {
    title: "Identidade final",
    text: "Uma identidade visual reconhecível, versátil e preparada para representar sua marca em todos os pontos de contato.",
  },
] as const;

type Stage = "concept" | "structure" | "abstract" | "solid";
const LAYERS: Stage[] = ["concept", "structure", "abstract", "solid"];

/* Geometry, in px, before the responsive scale. */
const PHONE_W = 200;
const PHONE_H = 410;
const INSET = 9;
const TILE = 184;
const CENTER_Y = 168; // where the icon sits on the screen
const layerZ = (i: number) => 64 + (LAYERS.length - 1 - i) * 90;

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 2800;

/* Blueprint lines in the symbol's own space (1095 × 671), as in logo-construction. */
const GUIDES = ["M-200 668H1300", "M548 -200V900", "M-60 668L548 -80L1156 668", "M180 668L548 220L916 668"];
const CIRCLES = [
  { cx: 548, cy: 300, r: 380 },
  { cx: 900, cy: 520, r: 150 },
];
const PARTS = [SYMBOL_PATHS.base, SYMBOL_PATHS.ridge, SYMBOL_PATHS.peak] as const;
const SKETCH = "M40 640 L300 360 L420 470 L620 140 L860 450 L960 370 L1070 520";
const VIEWBOX = "-90 -150 1275 971";

/* ------------------------------------------------------------------ */
/* The symbol at each stage.                                          */
/* ------------------------------------------------------------------ */

function StageArt({ stage }: { stage: Stage }) {
  return (
    <svg viewBox={VIEWBOX} className="absolute inset-[14px] h-[calc(100%-28px)] w-[calc(100%-28px)]">
      {stage === "concept" && (
        <>
          <path d={SKETCH} fill="none" stroke="var(--ink)" strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M620 140 L680 230 L630 215 L585 250" fill="none" stroke="var(--ink)" strokeOpacity={0.6} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
        </>
      )}

      {stage === "structure" && (
        <>
          <g fill="none" stroke="var(--sunset)" strokeWidth={9} strokeDasharray="28 18" opacity={0.7}>
            {GUIDES.map((d) => (
              <path key={d} d={d} />
            ))}
            {CIRCLES.map((c) => (
              <circle key={c.r} {...c} />
            ))}
          </g>
          {PARTS.map((d, i) => (
            <path key={i} d={d} fill="var(--ink)" fillOpacity={[0.22, 0.45, 0.85][i]} />
          ))}
        </>
      )}

      {stage === "abstract" &&
        PARTS.map((d, i) => (
          <path
            key={i}
            d={d}
            transform={`translate(0 ${[-70, -35, 0][i]})`}
            fill="var(--ink)"
            fillOpacity={0.08}
            stroke="var(--ink)"
            strokeWidth={12}
            strokeLinejoin="round"
          />
        ))}

      {stage === "solid" && PARTS.map((d, i) => <path key={i} d={d} fill="var(--ink)" />)}
    </svg>
  );
}

function AppIcon({ size }: { size: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <div
      className="relative grid place-items-center rounded-[24%] border border-white/15 bg-[linear-gradient(160deg,#1d1f27,#0b0c10)] shadow-[0_10px_30px_-8px_var(--sunset)]"
      style={{ width: size, height: size }}
    >
      <svg viewBox="-60 -110 1215 891" className="w-[72%]">
        <defs>
          <linearGradient id={`ic-${id}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="var(--pink)" />
            <stop offset="0.55" stopColor="var(--sunset)" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        {PARTS.map((d, i) => (
          <path key={i} d={d} fill={`url(#ic-${id})`} />
        ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The isometric phone with the symbol's layers floating above it.    */
/* ------------------------------------------------------------------ */

function PhoneStack({ played, active, instant }: { played: boolean; active: number; instant: boolean }) {
  const t = (delay: number) => (instant ? { duration: 0 } : { duration: 0.9, delay, ease: EASE });
  const finalActive = active === LAYERS.length;

  return (
    <div
      role="img"
      aria-label="Telefone com as etapas do símbolo TOPUM em camadas, do conceito no topo até o ícone final na tela"
      className="relative h-[660px] w-full [perspective:3400px] [perspective-origin:50%_30%]"
    >
      <div
        className="absolute left-1/2 top-[70%] [transform-style:preserve-3d]"
        style={{
          width: PHONE_W,
          height: PHONE_H,
          marginLeft: -PHONE_W / 2,
          marginTop: -PHONE_H / 2,
          transform: "rotateX(60deg) rotateZ(-38deg)",
        }}
      >
        {/* floor glow */}
        <div
          aria-hidden
          className="absolute -inset-16 rounded-[80px] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sunset)_45%,transparent),transparent)] blur-2xl"
          style={{ transform: "translateZ(-24px)" }}
        />

        {/* body thickness */}
        {[12, 10, 8, 6, 4, 2].map((d) => (
          <div
            key={d}
            aria-hidden
            className="absolute inset-0 rounded-[34px]"
            style={{
              transform: `translateZ(${-d}px)`,
              background: d === 2 ? "color-mix(in srgb, var(--sunset) 55%, #1a1c22)" : "#23252c",
            }}
          />
        ))}

        {/* front of the phone */}
        <div className="absolute inset-0 rounded-[34px] border border-white/15 bg-[#0c0d11]">
          <motion.div
            className="absolute overflow-hidden rounded-[26px] bg-[linear-gradient(180deg,#0e1016,#1b1530_55%,color-mix(in_srgb,var(--pink)_45%,#1b1530))]"
            style={{ inset: INSET }}
            initial={false}
            animate={{
              opacity: played ? 1 : 0.15,
              boxShadow: finalActive
                ? "0 0 0 1.5px var(--sunset), 0 0 40px -6px var(--sunset)"
                : "0 0 0 1px rgba(255,255,255,0.06), 0 0 0 0 transparent",
            }}
            transition={played && !instant ? { duration: 0.8, delay: active < 0 ? 1.7 : 0 } : { duration: 0 }}
          >
            {/* wallpaper ridge */}
            <svg viewBox="0 0 182 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[34%] w-full">
              <path d="M0 70 L30 44 L52 58 L84 22 L118 56 L142 40 L182 66 V120 H0Z" fill="#2a1d3d" />
              <path d="M0 96 L36 74 L70 90 L110 64 L150 88 L182 78 V120 H0Z" fill="#120f1c" />
            </svg>
            <div className="absolute inset-x-[14px] top-[11px] flex items-center justify-between text-white">
              <span className="text-[8px] font-semibold">10:24</span>
              <span className="h-[6px] w-[12px] rounded-[2px] border border-white/80 p-px">
                <span className="block h-full w-3/4 rounded-[1px] bg-white" />
              </span>
            </div>
            <div
              className="absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[8px]"
              style={{ top: CENTER_Y - INSET + 10 }}
            >
              <AppIcon size={86} />
              <span className="font-heading text-[11px] font-semibold tracking-[0.22em] text-white">TOPUM</span>
            </div>
          </motion.div>
          <span aria-hidden className="absolute left-1/2 top-[16px] h-[14px] w-[56px] -translate-x-1/2 rounded-full bg-black" />
        </div>

        {/* floating layers, top first */}
        {LAYERS.map((stage, i) => {
          const z = layerZ(i);
          const isActive = active === i;
          const dimmed = active >= 0 && !isActive;
          return (
            <motion.div
              key={stage}
              className="absolute overflow-hidden rounded-[36px] border bg-[linear-gradient(150deg,color-mix(in_srgb,var(--ink)_10%,transparent),color-mix(in_srgb,var(--night)_55%,transparent))]"
              style={{ width: TILE, height: TILE, left: (PHONE_W - TILE) / 2, top: CENTER_Y - TILE / 2 }}
              initial={false}
              animate={
                played
                  ? {
                      opacity: dimmed ? (finalActive ? 0.35 : 0.6) : 1,
                      transform: `translateZ(${z + (isActive ? 22 : 0)}px)`,
                      borderColor: isActive
                        ? "var(--sunset)"
                        : "color-mix(in srgb, var(--ink) 25%, transparent)",
                      boxShadow: isActive
                        ? "0 0 36px -8px var(--sunset)"
                        : "0 24px 48px -24px rgba(0,0,0,0.7)",
                    }
                  : {
                      opacity: 0,
                      transform: `translateZ(${z + 140}px)`,
                      borderColor: "color-mix(in srgb, var(--ink) 25%, transparent)",
                      boxShadow: "0 24px 48px -24px rgba(0,0,0,0.7)",
                    }
              }
              transition={active < 0 ? t(0.15 + i * 0.32) : t(0)}
            >
              <StageArt stage={stage} />
              <span className="absolute right-[12px] top-[12px] rounded-full bg-night/80 px-[6px] py-[2px] text-[8px] font-semibold text-sunset ring-1 ring-sunset/40">
                0{i + 1}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section block: phone on the left, copy and stages on the right.     */
/* ------------------------------------------------------------------ */

export function PhoneBuild({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(-1);
  const [paused, setPaused] = useState(false);

  // After the layers land, start walking through the stages.
  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => setActive(0), reduce ? 0 : 2600);
    return () => clearTimeout(id);
  }, [inView, reduce]);

  useEffect(() => {
    if (active < 0 || paused || reduce) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % BUILD_STEPS.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, paused, reduce]);

  return (
    <div className="mt-24 grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
      <div
        ref={ref}
        className="cyber-grid relative grid place-items-center overflow-hidden rounded-2xl border border-storm bg-plum/40 backdrop-blur-sm"
      >
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--pink)_18%,transparent),transparent_65%)]" />
        <div className="relative w-full origin-center scale-[0.72] -my-20 sm:my-0 sm:scale-100 xl:scale-[1.18]">
          <PhoneStack played={inView} active={active} instant={reduce} />
        </div>
      </div>

      <div>
        {children}
        <ol className="mt-8 space-y-1" onMouseLeave={() => setPaused(false)}>
          {BUILD_STEPS.map((s, i) => {
            const on = active === i;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onMouseEnter={() => {
                    setPaused(true);
                    setActive(i);
                  }}
                  onFocus={() => {
                    setPaused(true);
                    setActive(i);
                  }}
                  onBlur={() => setPaused(false)}
                  className={`group flex w-full gap-4 border-l-2 py-2.5 pl-4 text-left transition-colors duration-300 ${
                    on ? "border-sunset" : "border-storm hover:border-haze"
                  }`}
                >
                  <span className={`font-heading text-sm font-semibold transition-colors ${on ? "text-sunset" : "text-ink/40"}`}>
                    0{i + 1}
                  </span>
                  <span>
                    <span className={`label block transition-colors ${on ? "text-sunset" : "text-ink/70"}`}>{s.title}</span>
                    <span className={`mt-1 block text-sm transition-colors ${on ? "text-ink/80" : "text-ink/50"}`}>{s.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
