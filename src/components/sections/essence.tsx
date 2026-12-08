"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { LogoConstruction } from "@/components/logo-construction";
import { HorizonLine, Reveal, SectionLabel, SectionTitle, panel } from "@/components/ui";

const PILLARS = [
  {
    n: "01",
    title: "Reconhecível",
    text: "Personalidade para ser lembrada entre tantas opções parecidas. Quem não se diferencia disputa só no preço.",
  },
  {
    n: "02",
    title: "Coerente",
    text: "A mesma mensagem no post, na página, na resposta e no pós-venda. Cada contato confirma o anterior.",
  },
  {
    n: "03",
    title: "Confiável",
    text: "Quando a comunicação parece improvisada, o cliente presume que a entrega também é. Clareza gera confiança.",
  },
];

const BLUEPRINT = [
  ["Montanhas", "Evolução, superação e grandes conquistas."],
  ["Letra A", "A inicial da marca, com força e presença."],
  ["Base sólida", "Estabilidade e confiança para ir mais longe."],
  ["Proporção áurea", "Equilíbrio entre forma e função."],
];

function Blueprint() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  return (
    <div ref={ref} className={`${panel} cyber-grid relative grid place-items-center overflow-hidden px-6 py-12 sm:px-12`}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--pink)_18%,transparent),transparent_65%)]" />
      <LogoConstruction play={inView} keepGuides className="relative w-full max-w-lg" />
    </div>
  );
}

export function Essence() {
  return (
    <section id="essencia" className="relative overflow-hidden bg-plum">
      <HorizonLine />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-violet/60 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <Reveal>
            <SectionLabel index="02">A essência da marca</SectionLabel>
            <SectionTitle accent="ganha sentido em cada contato.">
              Uma marca começa no que você entrega e
            </SectionTitle>
          </Reveal>
          <Reveal delay={0.15} className="self-end text-lg leading-relaxed text-ink/75">
            <p>
              Na mensagem que desperta interesse. Na página que explica. Na resposta que chega. No
              cuidado depois da venda.
            </p>
            <p className="mt-4">
              Seu negócio pode ser ótimo, mas se o perfil gera dúvida e cada canal fala uma língua,
              a experiência quebra. Uma marca impactante não é só um logo bonito: é a direção que
              faz todas essas partes trabalharem juntas.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-4 sm:mt-20 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal
              as="li"
              key={p.n}
              delay={i * 0.1}
              className={`${panel} group relative overflow-hidden p-8 transition-colors duration-500 hover:border-haze sm:p-10`}
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sunset to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="font-heading text-sm font-semibold text-sunset">{p.n}</span>
              <h3 className="font-heading mt-10 text-2xl font-semibold text-ink">{p.title}</h3>
              <p className="mt-3 text-ink/65">{p.text}</p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-24 grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <Blueprint />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label text-lavender">Marca com fundamento</p>
            <h3 className="font-heading mt-4 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Fazemos com a sua marca o que fizemos com a nossa
            </h3>
            <p className="mt-4 text-ink/70">
              Cada traço do símbolo TOPUM tem um porquê. É esse o cuidado que levamos para o seu
              guia de estilo: menos achismo, mais direção.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6">
              {BLUEPRINT.map(([t, d]) => (
                <div key={t} className="border-t border-storm pt-3">
                  <dt className="label text-sunset">{t}</dt>
                  <dd className="mt-1.5 text-sm text-ink/65">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-storm bg-[linear-gradient(90deg,var(--night)_0%,var(--violet)_50%,var(--pink)_100%)] py-14 text-center sm:py-20">
        <div aria-hidden className="scanlines absolute inset-0" />
        <p className="font-heading relative px-5 text-3xl font-light tracking-tight text-ink sm:text-5xl">
          “Quem tem direção <span className="font-semibold">constrói marca.</span>”
        </p>
      </div>
    </section>
  );
}
