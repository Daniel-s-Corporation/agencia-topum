"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { AnalysisModal } from "@/components/analysis-modal";
import { HorizonLine, Reveal, SectionLabel, SectionTitle } from "@/components/ui";
import { SOLUTIONS } from "@/lib/solutions";

export function Solutions() {
  const [tab, setTab] = useState(SOLUTIONS[0].id);
  const [modal, setModal] = useState<{ open: boolean; context?: string }>({ open: false });
  const close = useCallback(() => setModal({ open: false }), []);
  const active = SOLUTIONS.find((c) => c.id === tab)!;

  useEffect(() => {
    const onTab = (e: Event) => setTab((e as CustomEvent<string>).detail);
    window.addEventListener("topum:solutions-tab", onTab);
    return () => window.removeEventListener("topum:solutions-tab", onTab);
  }, []);

  return (
    <section id="solucoes" className="relative overflow-hidden bg-plum">
      <HorizonLine />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-40 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet/70 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <SectionLabel index="04">Soluções TOPUM</SectionLabel>
            <SectionTitle accent="até o topo.">Escolha a sua rota</SectionTitle>
            <p className="mt-5 max-w-xl text-ink/70">
              Duas frentes que funcionam sozinhas ou juntas. Escopo e investimento são definidos
              depois de entender o seu momento.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Categorias de soluções"
              className="font-heading inline-flex rounded-full border border-storm bg-night/60 p-1.5 backdrop-blur"
            >
              {SOLUTIONS.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={tab === c.id}
                  aria-controls={`panel-${c.id}`}
                  onClick={() => setTab(c.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    tab === c.id ? "text-on-accent" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {tab === c.id && (
                    <motion.span
                      layoutId="solutions-tab"
                      className="absolute inset-0 rounded-full bg-pink shadow-[0_0_24px_-4px_var(--pink)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {c.label} <span className="opacity-60">· {c.plans.length}</span>
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-14"
          >
            <div className="flex flex-col gap-2 border-l border-sunset pl-5">
              <h3 className="font-heading text-2xl font-semibold text-ink">{active.title}</h3>
              <p className="max-w-2xl text-sm text-ink/60">{active.summary}</p>
            </div>

            <ul
              className={`mt-10 grid gap-4 sm:grid-cols-2 ${
                active.plans.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {active.plans.map((p, i) => (
                <motion.li
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.45 }}
                  whileHover={{ y: -6 }}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl p-7 backdrop-blur-sm transition-colors ${
                    p.highlight
                      ? "border border-sunset/60 bg-[linear-gradient(160deg,color-mix(in_srgb,var(--pink)_28%,transparent),color-mix(in_srgb,var(--violet)_55%,transparent)_45%,color-mix(in_srgb,var(--night)_60%,transparent))] shadow-[0_0_60px_-20px_var(--pink)]"
                      : "border border-storm bg-night/50 hover:border-haze"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-heading text-xs font-semibold text-ink/45">
                      {String(i + 1).padStart(2, "0")} / {String(active.plans.length).padStart(2, "0")}
                    </span>
                    {p.highlight && (
                      <span className="label rounded-full bg-sunset px-2.5 py-1 text-[0.55rem] text-night">
                        Mais procurado
                      </span>
                    )}
                  </div>
                  <h4 className="font-heading mt-6 text-2xl font-semibold text-ink">{p.name}</h4>
                  <p className="mt-3 text-sm text-ink/65">{p.tagline}</p>
                  {p.estimate && (
                    <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-storm px-3 py-1 text-xs text-lavender">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-neon" /> {p.estimate}
                    </p>
                  )}
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-storm pt-6 text-sm">
                    {p.services.map((s) => (
                      <li key={s} className="flex gap-2.5">
                        <span aria-hidden className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-sunset" />
                        <span className="text-ink/80">{s}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setModal({ open: true, context: `${active.label} · ${p.name}` })}
                    className="font-heading mt-8 flex items-center justify-between rounded-full border border-storm px-5 py-3 text-sm font-semibold text-on-accent transition-colors group-hover:border-pink group-hover:bg-pink"
                  >
                    Quero este plano
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <Reveal className="mt-16 flex flex-col items-center gap-3 text-center">
          <p className="text-ink/55">Não sabe por onde começar?</p>
          <button
            onClick={() => setModal({ open: true })}
            className="group font-heading inline-flex items-center gap-3 text-2xl font-semibold text-sunset underline decoration-pink decoration-1 underline-offset-[10px] transition-colors hover:text-ink sm:text-4xl"
          >
            Solicitar uma análise de negócio
            <span aria-hidden className="transition-transform group-hover:translate-x-2">→</span>
          </button>
        </Reveal>
      </div>

      <AnalysisModal open={modal.open} context={modal.context} onClose={close} />
    </section>
  );
}
