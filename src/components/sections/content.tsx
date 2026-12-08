"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, SectionLabel, SectionTitle, panel } from "@/components/ui";

const MISTAKES = [
  ["Postar por postar", "Frequência sem mensagem cansa quem segue e não convence quem chega."],
  ["Copiar o concorrente", "Seguir a tendência dos outros apaga exatamente o que faz você diferente."],
  ["Vídeo bonito sem intenção", "Estética sem direção gera curtida, não conversa com quem pode comprar."],
];

const STEPS = [
  {
    n: "01",
    title: "Diagnóstico",
    text: "Entendemos o negócio, o público e onde a comunicação perde clareza antes de criar qualquer coisa.",
  },
  {
    n: "02",
    title: "Direção",
    text: "Mensagem, linha editorial e roteiros pensados para quem decide e para o momento de compra.",
  },
  {
    n: "03",
    title: "Execução",
    text: "Diária de gravação com direção, captação profissional, edição, legendas e identidade visual.",
  },
  {
    n: "04",
    title: "Acompanhamento",
    text: "Publicação organizada e leitura do que gerou procura de verdade, para ajustar a rota.",
  },
];

const WITH = [
  "Cada conteúdo tem um papel: educar, gerar confiança ou abrir conversa",
  "Roteiro antes da câmera, com começo, meio e chamada para ação",
  "Linguagem que soa como você, não como todo mundo",
  "Resultado lido em perguntas, contatos e propostas",
];
const WITHOUT = [
  "Ideia de última hora e gravação no improviso",
  "Visualizações comemoradas sem saber se viraram venda",
  "Perfil bonito que não explica o que você vende",
  "Conteúdo que atrai a pessoa errada",
];

export function Content() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="conteudo" className="relative overflow-hidden bg-night">
      <div aria-hidden className="cyber-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-48 top-0 h-[40rem] w-[40rem] rounded-full bg-magenta/25 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="max-w-4xl">
          <SectionLabel index="03">Conteúdo que conecta</SectionLabel>
          <SectionTitle accent="Construímos conteúdo com intenção.">Não vendemos postagem.</SectionTitle>
          <p className="mt-6 max-w-2xl text-lg text-ink/70">
            O post abre a conversa. O atendimento precisa continuar o assunto. Produzimos vídeos e
            conteúdos que explicam o seu valor e levam a pessoa certa até o próximo passo.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {MISTAKES.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className={`${panel} p-7`}>
              <p className="label text-retro">Erro comum</p>
              <h3 className="font-heading mt-5 text-xl font-semibold text-ink/90 line-through decoration-pink/80 decoration-2">
                {t}
              </h3>
              <p className="mt-3 text-sm text-ink/60">{d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="font-heading mt-10 text-center text-xl font-medium text-ink/85 sm:text-2xl">
          Quando a comunicação parece improvisada,{" "}
          <span className="text-sunset">o cliente presume que a entrega também é.</span>
        </Reveal>

        {/* Method: a route with four base camps */}
        <div ref={ref} className="relative mt-28">
          <Reveal>
            <p className="label text-lavender">O método</p>
            <h3 className="font-heading mt-3 text-3xl font-semibold text-ink sm:text-4xl">
              Quatro acampamentos até o topo
            </h3>
          </Reveal>
          <div className="relative mt-12">
            <div aria-hidden className="absolute left-0 right-0 top-[1.35rem] hidden h-px bg-storm md:block" />
            <motion.div
              aria-hidden
              style={{ scaleX: line }}
              className="absolute left-0 right-0 top-[1.35rem] hidden h-px origin-left bg-gradient-to-r from-neon via-lavender to-sunset shadow-[0_0_12px_var(--sunset)] md:block"
            />
            <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 0.12} className="relative">
                  <span className="font-heading relative z-10 grid h-11 w-11 place-items-center rounded-full border border-sunset/70 bg-night text-xs font-semibold text-sunset shadow-[0_0_18px_-2px_var(--pink)]">
                    {s.n}
                  </span>
                  <h4 className="font-heading mt-6 text-xl font-semibold text-ink">{s.title}</h4>
                  <p className="mt-2 text-sm text-ink/60">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-24 grid gap-4 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-2xl border border-haze/60 bg-[linear-gradient(135deg,var(--violet),var(--plum))] p-8 sm:p-10">
            <p className="label text-sunset">Conteúdo com direção</p>
            <ul className="mt-6 space-y-4 text-ink/90">
              {WITH.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-1 text-sunset">▲</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-2xl border border-storm p-8 sm:p-10">
            <p className="label text-neon">Conteúdo sem direção</p>
            <ul className="mt-6 space-y-4 text-ink/55">
              {WITHOUT.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-1 text-neon">▼</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-storm pt-10 sm:flex-row sm:items-center">
          <p className="max-w-xl text-ink/70">
            Visualizações isoladas não provam venda. Medimos o papel de cada conteúdo: perguntas
            recebidas, contatos que citam o vídeo e conversas que viram proposta.
          </p>
          <a
            href="#solucoes"
            onClick={() => window.dispatchEvent(new CustomEvent("topum:solutions-tab", { detail: "conteudo" }))}
            className="font-heading shrink-0 rounded-full border border-sunset/60 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-sunset hover:text-night"
          >
            Ver planos de conteúdo →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
