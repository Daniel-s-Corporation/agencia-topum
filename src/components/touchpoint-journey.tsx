"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";

/**
 * Customer journey as a single winding trail over five stage arrows. Inside each arch
 * floats a thought bubble with what the customer is wondering at that stage; hovering
 * (or focusing) a bubble opens it up to show the follow-up question and where it happens.
 */

type Stage = {
  name: string;
  color: string;
  thought: string;
  followUp: string;
  touchpoints: string[];
};

const STAGES: Stage[] = [
  {
    name: "Descoberta",
    color: "var(--neon)",
    thought: "Quem é essa marca?",
    followUp: "Isso é pra mim?",
    touchpoints: ["Redes sociais", "Conteúdo", "Google"],
  },
  {
    name: "Consideração",
    color: "var(--haze)",
    thought: "Posso confiar?",
    followUp: "O que dizem os clientes?",
    touchpoints: ["Perfil", "Site", "Avaliações"],
  },
  {
    name: "Contato",
    color: "var(--retro)",
    thought: "Como falo com alguém?",
    followUp: "Vão me responder rápido?",
    touchpoints: ["WhatsApp", "Formulário", "Agenda"],
  },
  {
    name: "Decisão",
    color: "var(--pink)",
    thought: "Como funciona na prática?",
    followUp: "Vale o investimento?",
    touchpoints: ["Atendimento", "Proposta", "Reunião"],
  },
  {
    name: "Pós-venda",
    color: "var(--sunset)",
    thought: "E se eu precisar de ajuda?",
    followUp: "Vale indicar para alguém?",
    touchpoints: ["Boas-vindas", "Suporte", "Indicação"],
  },
];

// Geometry (SVG units). Each stage is W wide; the trail is a chain of half-ellipses.
const W = 240;
const BAND_Y = 260;
const BAND_H = 44;
const RX = W / 2;
const RY = 170;
const VB = { x: -10, y: 50, w: 1240, h: 420 };

const up = (i: number) => i % 2 === 0;
const pctX = (x: number) => `${((x - VB.x) / VB.w) * 100}%`;
const pctY = (y: number) => `${((y - VB.y) / VB.h) * 100}%`;

const TRAIL = STAGES.reduce(
  (d, _, i) => `${d} A ${RX} ${RY} 0 0 ${up(i) ? 1 : 0} ${(i + 1) * W} ${BAND_Y}`,
  `M 0 ${BAND_Y}`,
);

function chevron(i: number) {
  const x = i * W;
  const t = BAND_Y - BAND_H / 2;
  const b = BAND_Y + BAND_H / 2;
  const tip = 18;
  const notch = i === 0 ? 0 : tip;
  return `${x},${t} ${x + W - 4},${t} ${x + W - 4 + tip},${BAND_Y} ${x + W - 4},${b} ${x},${b} ${x + notch},${BAND_Y}`;
}

const ease = [0.22, 1, 0.36, 1] as const;

function Chips({ items, color }: { items: string[]; color: string }) {
  return (
    <ul className="flex flex-wrap justify-center gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className="label rounded-full border px-2.5 py-0.5 text-[0.58rem] text-ink"
          style={{ borderColor: `color-mix(in oklab, ${color} 60%, transparent)` }}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function TouchpointJourney() {
  const [active, setActive] = useState<number | null>(null);
  const dim = (i: number) => active !== null && active !== i;

  return (
    <>
      {/* Desktop: the trail with thought bubbles */}
      <div className="mt-14 hidden lg:block">
        <p className="label mb-4 text-center text-[0.62rem] text-lavender/80">Passe o mouse sobre os pensamentos</p>
        <div className="relative w-full" style={{ aspectRatio: `${VB.w} / ${VB.h}` }}>
          <svg
            viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden
          >
            <defs>
              <linearGradient id="trail-grad" x1="0" x2={STAGES.length * W} y1="0" y2="0" gradientUnits="userSpaceOnUse">
                {STAGES.map((s, i) => (
                  <stop key={s.name} offset={`${(i + 0.5) / STAGES.length}`} stopColor={s.color} />
                ))}
              </linearGradient>
            </defs>

            <motion.path
              d={TRAIL}
              fill="none"
              stroke="url(#trail-grad)"
              strokeWidth={4}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 2, ease }}
            />

            {STAGES.map((s, i) => (
              <g key={s.name} className="transition-opacity duration-300" style={{ opacity: dim(i) ? 0.35 : 1 }}>
                <polygon points={chevron(i)} style={{ fill: `color-mix(in oklab, ${s.color} 80%, black)` }} />
                <text
                  x={i * W + W / 2 + (i === 0 ? 0 : 7)}
                  y={BAND_Y + 5}
                  textAnchor="middle"
                  className="font-heading fill-white text-[14px] font-semibold uppercase tracking-[0.14em]"
                >
                  {s.name}
                </text>
                {/* The customer, at the peak of the stage's arch */}
                <circle
                  cx={i * W + RX}
                  cy={BAND_Y + (up(i) ? -RY : RY)}
                  r={active === i ? 11 : 8}
                  className="transition-all duration-300"
                  style={{ fill: s.color, stroke: "var(--plum)" }}
                  strokeWidth={4}
                />
              </g>
            ))}
          </svg>

          {/* Thought bubbles, one per arch, with their tail rising to the customer dot */}
          {STAGES.map((s, i) => {
            const top = up(i);
            const isActive = active === i;
            return (
              <div
                key={s.name}
                className={`absolute w-[16.5%] -translate-x-1/2 transition-opacity duration-300 ${top ? "" : "-translate-y-full"} ${isActive ? "z-20" : "z-10"}`}
                style={{
                  left: pctX(i * W + RX),
                  top: pctY(top ? BAND_Y - RY + 62 : BAND_Y + RY - 62),
                  opacity: dim(i) ? 0.35 : 1,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.25, ease }}
                  style={{ transformOrigin: top ? "50% 0%" : "50% 100%" }}
                >
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  aria-expanded={isActive}
                  className={`relative block w-full cursor-default rounded-[1.75rem] border bg-night/85 px-4 py-3 text-center outline-none backdrop-blur transition-all duration-300 ${
                    isActive ? "scale-[1.06]" : ""
                  }`}
                  style={{
                    borderColor: `color-mix(in oklab, ${s.color} ${isActive ? 100 : 55}%, transparent)`,
                    boxShadow: isActive ? `0 0 34px -6px ${s.color}` : undefined,
                  }}
                >
                  {/* Thought-bubble tail */}
                  <span
                    aria-hidden
                    className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border bg-night ${top ? "-top-5" : "-bottom-5"}`}
                    style={{ borderColor: `color-mix(in oklab, ${s.color} 55%, transparent)` }}
                  />
                  <span
                    aria-hidden
                    className={`absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${top ? "-top-8" : "-bottom-8"}`}
                    style={{ background: s.color }}
                  />

                  <span className="font-heading block text-[15px] font-medium italic leading-snug text-ink">
                    {s.thought}
                  </span>

                  {/* Revealed on hover */}
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="mt-2 block text-[13px] italic text-ink/70">{s.followUp}</span>
                      <span className="label mt-3 block text-[0.55rem] text-lavender">Onde acontece</span>
                      <span className="mt-1.5 block">
                        <Chips items={s.touchpoints} color={s.color} />
                      </span>
                    </span>
                  </span>
                </button>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <MobileJourney />
    </>
  );
}

/**
 * Mobile / tablet: a vertical trail. The line fills as you scroll and each stage
 * enters in sequence: the dot pops in, then the thought bubble floats up from it.
 */
function MobileJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });

  return (
    <div ref={ref} className="relative mt-12 lg:hidden">
      <div aria-hidden className="absolute bottom-2 left-[11px] top-2 w-1 rounded-full bg-storm/60" />
      <motion.div
        aria-hidden
        className="absolute bottom-2 left-[11px] top-2 w-1 origin-top rounded-full bg-gradient-to-b from-neon via-retro to-sunset"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
      />
      <ol className="space-y-8">
        {STAGES.map((s) => (
          <motion.li
            key={s.name}
            className="relative pl-10"
            initial={reduce ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ staggerChildren: 0.12 }}
          >
            <motion.span
              aria-hidden
              variants={{ hidden: { scale: 0 }, shown: { scale: 1 } }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              className="absolute left-0 top-0.5 h-[26px] w-[26px] rounded-full border-4 border-plum"
              style={{ background: s.color }}
            />
            <motion.h3
              variants={{ hidden: { opacity: 0, x: -12 }, shown: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.4, ease }}
              className="font-heading text-sm font-semibold uppercase tracking-[0.14em]"
              style={{ color: s.color }}
            >
              {s.name}
            </motion.h3>
            <motion.div
              variants={{ hidden: { opacity: 0, y: 24, scale: 0.94 }, shown: { opacity: 1, y: 0, scale: 1 } }}
              transition={{ duration: 0.55, ease }}
              className="relative mt-4 origin-top-left rounded-[1.5rem] border bg-night/70 px-4 py-3"
              style={{ borderColor: `color-mix(in oklab, ${s.color} 55%, transparent)` }}
            >
              <span aria-hidden className="absolute -left-3 -top-2 h-2.5 w-2.5 rounded-full border bg-night" style={{ borderColor: s.color }} />
              <p className="font-heading text-base font-medium italic text-ink">{s.thought}</p>
              <p className="mt-1 text-sm italic text-ink/70">{s.followUp}</p>
              <div className="mt-3 [&_ul]:justify-start">
                <Chips items={s.touchpoints} color={s.color} />
              </div>
            </motion.div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
