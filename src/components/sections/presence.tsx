"use client";

import { HorizonLine, Reveal, SectionLabel, SectionTitle } from "@/components/ui";
import { TouchpointJourney } from "@/components/touchpoint-journey";

const PHASES = [
  ["Entender", "Diagnóstico da mensagem, dos canais, do atendimento e do principal gargalo."],
  ["Direcionar", "Posicionamento, prioridades, linha editorial e plano de implementação."],
  ["Construir", "Conteúdo e presença digital necessários: perfil, página, site ou integração."],
  ["Acompanhar", "Revisão do que foi publicado, do funcionamento e dos aprendizados."],
];

export function Presence() {
  return (
    <section id="presenca" className="relative overflow-hidden bg-plum">
      <HorizonLine />
      <div aria-hidden className="cyber-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="max-w-3xl">
          <SectionLabel index="04">Sua presença digital</SectionLabel>
          <SectionTitle accent="uma trilha sem buracos.">Do primeiro clique ao pós-venda,</SectionTitle>
          <p className="mt-5 max-w-2xl text-lg text-ink/70">
            Conteúdo, site e atendimento costumam caminhar separados, e a experiência perde
            coerência. Organizamos cada etapa com uma mensagem, uma ação esperada e um responsável.
          </p>
        </Reveal>

        <TouchpointJourney />

        <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="label text-lavender">Como trabalhamos</p>
            <h3 className="font-heading mt-4 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Dar direção à mensagem. <span className="text-gradient">Dar estrutura à experiência.</span>
            </h3>
            <p className="mt-5 text-ink/70">
              Você constrói o negócio. A TOPUM ajuda a conectar as partes: criação, estratégia e
              tecnologia trabalhando na mesma direção.
            </p>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-storm bg-storm sm:grid-cols-2">
            {PHASES.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="bg-night p-7">
                <span className="font-heading text-xs font-semibold text-sunset">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="font-heading mt-3 text-xl font-semibold text-ink">{t}</h4>
                <p className="mt-2 text-sm text-ink/60">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="relative mt-12 overflow-hidden rounded-2xl border border-haze/50 bg-[linear-gradient(90deg,var(--plum)_0%,var(--violet)_60%,var(--magenta)_100%)] p-8 sm:p-10">
          <p className="label text-sunset">Nossa promessa</p>
          <p className="font-heading mt-3 max-w-3xl text-lg font-medium text-ink sm:text-xl">
            Direção clara, entregas combinadas e acompanhamento do que foi implementado. Receita,
            alcance e conversão são resultados observados, nunca garantias automáticas.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
