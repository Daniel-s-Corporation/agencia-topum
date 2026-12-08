"use client";

import { motion } from "motion/react";
import { HorizonLine, Reveal, SectionLabel, SectionTitle, panel } from "@/components/ui";

const JOURNEY = [
  { title: "Conteúdo ou busca", text: "Alguém encontra você num vídeo ou no Google.", tag: "Conteúdo · Google" },
  { title: "Perfil", text: "Em segundos, precisa entender o que você faz e para quem.", tag: "Bio · Identidade" },
  { title: "Site", text: "A página que explica, tira dúvidas e convence.", tag: "Site · SEO" },
  { title: "Contato", text: "Um formulário que pede o necessário e funciona no celular.", tag: "Links · Agenda" },
  { title: "Resposta", text: "Seu cliente clicou. E agora, quem atende?", tag: "Atendimento" },
  { title: "Proposta", text: "Um caminho claro até o sim: proposta ou agendamento.", tag: "Conversão" },
  { title: "Pós-venda", text: "O cuidado depois da venda faz o cliente voltar e indicar.", tag: "Relacionamento" },
];

const PHASES = [
  ["Entender", "Diagnóstico da mensagem, dos canais, do atendimento e do principal gargalo."],
  ["Direcionar", "Posicionamento, prioridades, linha editorial e plano de implementação."],
  ["Construir", "Conteúdo e presença digital necessários: perfil, página, site ou integração."],
  ["Acompanhar", "Revisão do que foi publicado, do funcionamento e dos aprendizados."],
];

// Bars rise from cyber blue to neon pink as the journey climbs.
const BAR_COLORS = ["var(--storm)", "var(--indigo)", "var(--neon)", "var(--haze)", "var(--retro)", "var(--pink)", "var(--sunset)"];

export function Presence() {
  return (
    <section id="presenca" className="relative overflow-hidden bg-night">
      <HorizonLine />
      <div aria-hidden className="cyber-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="max-w-3xl">
          <SectionLabel index="05">Sua presença digital</SectionLabel>
          <SectionTitle accent="uma trilha sem buracos.">Do primeiro clique ao pós-venda,</SectionTitle>
          <p className="mt-5 max-w-2xl text-lg text-ink/70">
            Conteúdo, site e atendimento costumam caminhar separados, e a experiência perde
            coerência. Organizamos cada etapa com uma mensagem, uma ação esperada e um responsável.
          </p>
        </Reveal>

        {/* The journey rendered as a climb: each stage sits a little higher than the last. */}
        <ol className="mt-16 grid gap-3 md:grid-cols-7 md:items-end md:gap-2">
          {JOURNEY.map((s, i) => (
            <li key={s.title} className="flex flex-col">
              <Reveal delay={i * 0.08} className={`${panel} p-4 md:mb-3`}>
                <p className="label text-[0.58rem] text-lavender">{s.tag}</p>
                <h3 className="font-heading mt-2 text-base font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[0.8rem] leading-snug text-ink/60">{s.text}</p>
              </Reveal>
              <motion.div
                aria-hidden
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: `${2.5 + i * 1.6}rem`,
                  background: `linear-gradient(to top, transparent, ${BAR_COLORS[i]})`,
                  borderTopColor: BAR_COLORS[i],
                  boxShadow: i === JOURNEY.length - 1 ? "0 -6px 30px -6px var(--sunset)" : undefined,
                }}
                className="relative hidden origin-bottom rounded-t-lg border-t-2 md:block"
              >
                <span className="font-heading absolute left-3 top-2 text-[0.6rem] font-semibold text-ink/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i === JOURNEY.length - 1 && (
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xl text-sunset drop-shadow-[0_0_8px_var(--sunset)]">
                    ⚑
                  </span>
                )}
              </motion.div>
            </li>
          ))}
        </ol>
        <div aria-hidden className="hidden h-px bg-gradient-to-r from-storm via-haze to-sunset md:block" />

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
