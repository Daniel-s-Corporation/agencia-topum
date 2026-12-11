"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  LuClapperboard,
  LuClock,
  LuCoins,
  LuCrown,
  LuGem,
  LuMedal,
  LuMonitorSmartphone,
  LuMoveHorizontal,
  LuX,
} from "react-icons/lu";
import { HorizonLine, Reveal, SectionLabel, SectionTitle } from "@/components/ui";
import { PLANS_BY_TIER, SOLUTIONS, type PlanEntry, type Tier } from "@/lib/solutions";

const CATEGORY_ICON: Record<string, IconType> = {
  presenca: LuMonitorSmartphone,
  conteudo: LuClapperboard,
};

const CATEGORY_HINT: Record<string, string> = {
  presenca: "Site, Google e marca",
  conteudo: "Roteiro, gravação e edição",
};

// Levels read like medals: the higher the level, the more of the work is in our hands.
const TIERS: Record<Tier, { label: string; icon: IconType; color: string }> = {
  1: { label: "Bronze", icon: LuMedal, color: "#d08b5b" },
  2: { label: "Ouro", icon: LuCoins, color: "#e8b949" },
  3: { label: "Diamante", icon: LuGem, color: "#7fd4f5" },
  4: { label: "Sob medida", icon: LuCrown, color: "var(--sunset)" },
};

const ALL_TIERS = [1, 2, 3, 4] as Tier[];

// Desktop fan: up to four cards fit in a row; more than that splits in two (4 + 3 for all seven).
function toRows(plans: PlanEntry[]) {
  if (plans.length <= 4) return [plans];
  const half = Math.ceil(plans.length / 2);
  return [plans.slice(0, half), plans.slice(half)];
}

function toggle<T>(set: Set<T>, value: T) {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

// The business analysis call is booked on the agency's Google Calendar appointment page.
const BOOKING_URL = "https://calendar.app.google/T32dhT7au9YDFwAw7";

export function Solutions() {

  // Filters: nothing selected means "all". Fronts and levels combine (front AND level).
  const [fronts, setFronts] = useState<Set<string>>(new Set());
  const [tiers, setTiers] = useState<Set<Tier>>(new Set());
  const filtering = fronts.size > 0 || tiers.size > 0;
  const plans = useMemo(
    () =>
      PLANS_BY_TIER.filter(
        (p) => (fronts.size === 0 || fronts.has(p.category.id)) && (tiers.size === 0 || tiers.has(p.tier)),
      ),
    [fronts, tiers],
  );
  const rows = toRows(plans);
  const clear = () => {
    setFronts(new Set());
    setTiers(new Set());
  };

  // A new filter starts the mobile carousel from the first card again.
  const carousel = useRef<HTMLUListElement>(null);
  useEffect(() => {
    carousel.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [plans]);

  return (
    <section id="solucoes" className="relative overflow-hidden bg-night">
      <HorizonLine />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-40 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet/70 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <SectionLabel index="05">Soluções TOPUM</SectionLabel>
            <SectionTitle accent="até o topo.">Escolha a sua rota</SectionTitle>
            <p className="mt-5 max-w-xl text-ink/70">
              Duas frentes que funcionam sozinhas ou juntas. Escopo e investimento são definidos
              depois de entender o seu momento.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul aria-label="Filtrar por frente de serviço" className="flex flex-wrap gap-3">
              {SOLUTIONS.map((c) => {
                const Icon = CATEGORY_ICON[c.id];
                const on = fronts.has(c.id);
                const dim = fronts.size > 0 && !on;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFronts((f) => toggle(f, c.id))}
                      className={`flex items-center gap-3 rounded-2xl border py-2.5 pl-2.5 pr-5 text-left backdrop-blur transition-all ${
                        on
                          ? "border-sunset bg-plum shadow-[0_0_28px_-8px_var(--pink)]"
                          : "border-storm bg-plum/60 hover:border-haze"
                      } ${dim ? "opacity-55 hover:opacity-100" : ""}`}
                    >
                      <CategoryBadge id={c.id} icon={Icon} />
                      <span className="leading-tight">
                        <span className="font-heading block text-sm font-semibold text-ink">{c.label}</span>
                        <span className="block text-xs text-ink/55">{CATEGORY_HINT[c.id]}</span>
                      </span>
                      <span
                        aria-hidden
                        className={`ml-1 grid h-5 w-5 place-items-center rounded-full border text-[0.6rem] transition-colors ${
                          on ? "border-sunset bg-sunset text-night" : "border-storm text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-3">
          <TierFilter selected={tiers} onToggle={(t) => setTiers((s) => toggle(s, t))} />
          <p aria-live="polite" className="flex items-center gap-3 text-xs text-ink/55 lg:ml-auto">
            {filtering ? `${plans.length} de ${PLANS_BY_TIER.length} planos` : `${PLANS_BY_TIER.length} planos`}
            {filtering && (
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center gap-1 rounded-full border border-storm px-2.5 py-1 text-ink/70 transition-colors hover:border-sunset hover:text-ink"
              >
                <LuX aria-hidden /> Limpar filtros
              </button>
            )}
          </p>
        </div>

        {plans.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-storm px-6 py-12 text-center">
            <p className="text-ink/70">Nenhum plano combina com esses filtros.</p>
            <button
              type="button"
              onClick={clear}
              className="font-heading mt-4 text-sm font-semibold text-sunset underline decoration-pink underline-offset-4 hover:text-ink"
            >
              Ver todos os planos
            </button>
          </div>
        )}

        {/* Mobile and tablet: one horizontal, swipeable row */}
        <div className={`lg:hidden ${plans.length === 0 ? "hidden" : ""}`}>
          <ul
            ref={carousel}
            aria-label="Planos"
            className="-mx-5 mt-8 flex items-start snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
          >
            {plans.map((p, i) => (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i, 3) * 0.06, duration: 0.45 }}
                className="flex w-[84%] shrink-0 snap-center sm:w-[55%] md:w-[42%]"
              >
                <PlanCard plan={p} />
              </motion.li>
            ))}
          </ul>
          <p className="flex items-center justify-center gap-2 text-xs text-ink/50">
            {plans.length > 1 ? (
              <>
                <LuMoveHorizontal aria-hidden /> Arraste para ver os {plans.length} planos
              </>
            ) : null}
          </p>
        </div>

        {/* Desktop: fanned rows */}
        <div className="hidden lg:block">
          {rows.map((row, r) => (
            <ul
              key={r}
              aria-label={rows.length > 1 ? `Planos, linha ${r + 1}` : "Planos"}
              className={`fan ${r === 0 ? "mt-6" : "mt-10"}`}
              style={{ "--n": row.length, "--card-w": "20rem", "--overlap": "4.5rem" } as CSSProperties}
            >
              {row.map((p, i) => (
                <motion.li
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: i * 0.07, duration: 0.45 }}
                  style={{ "--i": i } as CSSProperties}
                >
                  <PlanCard plan={p} fan />
                </motion.li>
              ))}
            </ul>
          ))}
        </div>

        <Reveal className="mt-16 flex flex-col items-center gap-3 text-center">
          <p className="text-ink/55">Não sabe por onde começar?</p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group font-heading inline-flex items-center gap-3 text-2xl font-semibold text-sunset underline decoration-pink decoration-1 underline-offset-[10px] transition-colors hover:text-ink sm:text-4xl"
          >
            Solicitar uma análise de negócio
            <span aria-hidden className="transition-transform group-hover:translate-x-2">→</span>
          </a>
        </Reveal>
      </div>

    </section>
  );
}

function CategoryBadge({ id, icon: Icon, small }: { id: string; icon: IconType; small?: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-xl ${small ? "h-8 w-8 text-base" : "h-10 w-10 text-xl"} ${
        id === "presenca" ? "bg-neon/20 text-lavender" : "bg-pink/20 text-sunset"
      }`}
    >
      <Icon />
    </span>
  );
}

function TierFilter({ selected, onToggle }: { selected: Set<Tier>; onToggle: (t: Tier) => void }) {
  return (
    <div role="group" aria-label="Filtrar por nível" className="flex flex-wrap items-center gap-2 text-xs">
      <span className="label mr-1 text-[0.6rem] text-ink/45">Níveis</span>
      {ALL_TIERS.map((t) => {
        const { label, icon: Icon, color } = TIERS[t];
        const on = selected.has(t);
        const dim = selected.size > 0 && !on;
        return (
          <button
            key={t}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(t)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-all ${
              on ? "text-ink" : "border-storm text-ink/65 hover:border-haze hover:text-ink"
            } ${dim ? "opacity-55 hover:opacity-100" : ""}`}
            style={
              on
                ? {
                    borderColor: color,
                    background: `color-mix(in srgb, ${color} 16%, transparent)`,
                    boxShadow: `0 0 18px -6px ${color}`,
                  }
                : undefined
            }
          >
            <Icon aria-hidden style={{ color }} className="text-sm" />
            {label}
          </button>
        );
      })}
    </div>
  );
}

function InvestmentPips({ tier }: { tier: Tier }) {
  const color = TIERS[tier].color;
  return (
    <span className="inline-flex items-center gap-1" title={`Investimento nível ${tier} de 4`}>
      <span className="sr-only">Investimento nível {tier} de 4</span>
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          aria-hidden
          className="h-1.5 w-1.5 rotate-45"
          style={{ background: n <= tier ? color : "var(--storm)" }}
        />
      ))}
    </span>
  );
}

function PlanCard({ plan: p, fan }: { plan: PlanEntry; fan?: boolean }) {
  const tier = TIERS[p.tier];
  const TierIcon = tier.icon;
  const isWeb = p.category.id === "presenca";

  return (
    <div
      className={`${fan ? "fan-card" : ""} group relative flex w-full flex-col overflow-hidden rounded-2xl p-6 transition-colors ${
        p.highlight
          ? "border border-sunset/60 bg-plum bg-[linear-gradient(160deg,color-mix(in_srgb,var(--pink)_28%,transparent),color-mix(in_srgb,var(--violet)_55%,transparent)_45%,color-mix(in_srgb,var(--night)_60%,transparent))]"
          : "border border-storm bg-plum hover:border-haze"
      }`}
    >
      {/* Front marker: a thin top bar in the front's colour */}
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-1 ${isWeb ? "bg-lavender/70" : "bg-pink"}`}
      />

      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5">
          <CategoryBadge id={p.category.id} icon={CATEGORY_ICON[p.category.id]} small />
          <span className="font-heading whitespace-nowrap text-xs font-semibold text-ink/60">{p.category.label}</span>
        </span>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <span
          aria-hidden
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border text-xl"
          style={{
            color: tier.color,
            borderColor: `color-mix(in srgb, ${tier.color} 45%, transparent)`,
            background: `color-mix(in srgb, ${tier.color} 12%, transparent)`,
          }}
        >
          <TierIcon />
        </span>
        <div className="min-w-0">
          <h4 className="font-heading truncate text-2xl font-semibold leading-tight text-ink">{p.name}</h4>
          <p className="mt-1 flex items-center gap-2 text-[0.7rem] uppercase tracking-wider text-ink/50">
            <span style={{ color: tier.color }}>{tier.label}</span>
            <InvestmentPips tier={p.tier} />
            {p.highlight && (
              <span className="label whitespace-nowrap rounded-full bg-sunset px-2 py-0.5 text-[0.5rem] tracking-wider text-night">
                Mais procurado
              </span>
            )}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-ink/65">{p.tagline}</p>
      {p.estimate && (
        <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-storm px-3 py-1 text-xs text-lavender">
          <LuClock aria-hidden /> {p.estimate}
        </p>
      )}

      <ul className="mt-5 flex-1 space-y-2 border-t border-storm pt-5 text-sm">
        {p.services.map((s) => (
          <li key={s} className="flex gap-2.5">
            <span aria-hidden className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-sunset" />
            <span className="text-ink/80">{s}</span>
          </li>
        ))}
      </ul>

      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Quero o plano ${p.name} (${p.category.label}): agendar análise no Google Agenda, abre em nova aba`}
        className="font-heading mt-6 flex items-center justify-between rounded-full border border-storm px-5 py-3 text-sm font-semibold text-on-accent transition-colors group-hover:border-pink group-hover:bg-pink"
      >
        Quero este plano
        <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
      </a>
    </div>
  );
}
