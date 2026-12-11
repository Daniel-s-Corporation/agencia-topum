"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { LuClapperboard, LuVideoOff } from "react-icons/lu";
import { MethodMountain } from "@/components/method-mountain";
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 70%"] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [active, setActive] = useState<number | null>(null);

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

        {/* Method: a route with four base camps up the mountain */}
        <div ref={ref} className="relative mt-28 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-4">
          <div className="relative z-10">
            <Reveal>
              <p className="label flex items-center gap-3 text-sunset">
                O método
                <span aria-hidden className="h-px w-10 bg-sunset" />
              </p>
              <h3 className="font-heading mt-3 text-balance text-3xl font-semibold leading-[1.08] text-ink sm:text-5xl">
                Quatro acampamentos até o topo
              </h3>
              <p className="mt-5 max-w-xl text-ink/65 sm:text-lg">
                Um método prático e estruturado para posicionar sua marca, produzir conteúdo com
                direção e transformar comunicação em resultados reais.
              </p>
            </Reveal>
            <div className="relative mt-10">
              <div aria-hidden className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-storm" />
              <motion.div
                aria-hidden
                style={{ scaleY: line }}
                className="absolute bottom-6 left-[1.375rem] top-6 w-px origin-top bg-gradient-to-b from-sunset via-pink to-magenta shadow-[0_0_10px_var(--sunset)]"
              />
              <ol className="space-y-7">
                {STEPS.map((s, i) => {
                  const on = active === i;
                  return (
                    <Reveal as="li" key={s.n} delay={i * 0.12} className="relative">
                      <div
                        className="flex cursor-default gap-5"
                        onMouseEnter={() => setActive(i)}
                        onMouseLeave={() => setActive(null)}
                      >
                        <span
                          className={`font-heading relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 bg-night text-sm font-semibold transition-all duration-300 ${
                            on
                              ? "scale-110 border-sunset text-ink shadow-[0_0_26px_0_var(--sunset)]"
                              : "border-pink/80 text-sunset shadow-[0_0_16px_-4px_var(--pink)]"
                          }`}
                        >
                          {s.n}
                        </span>
                        <div className="pt-1">
                          <h4
                            className={`font-heading text-xl font-semibold transition-colors duration-300 ${on ? "text-sunset" : "text-ink"}`}
                          >
                            {s.title}
                          </h4>
                          <p className="mt-1.5 max-w-md text-sm text-ink/60 sm:text-[0.95rem]">{s.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </ol>
            </div>
          </div>
          <Reveal delay={0.15} className="-mx-5 sm:-mx-8 lg:mx-0 lg:-ml-32 lg:-mr-12 xl:-mr-24">
            <MethodMountain
              progress={line}
              active={active}
              onActive={setActive}
              labels={STEPS}
              className="mx-auto max-w-[52rem] lg:max-w-none"
            />
          </Reveal>
        </div>

        <div className="mt-24 grid gap-4 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-2xl border border-haze/60 bg-[linear-gradient(135deg,var(--violet),var(--plum))] p-8 sm:p-10">
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-sunset/40 bg-night/40 text-sunset shadow-[0_0_24px_-6px_var(--sunset)]"
              >
                <LuClapperboard className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <p className="label text-sunset">Conteúdo com direção</p>
            </div>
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
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-storm bg-night/40 text-neon"
              >
                <LuVideoOff className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <p className="label text-neon">Conteúdo sem direção</p>
            </div>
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
            className="font-heading shrink-0 rounded-full border border-sunset/60 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-sunset hover:text-night"
          >
            Ver planos de conteúdo →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
