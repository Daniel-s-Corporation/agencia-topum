"use client";

import { LuFingerprint, LuLayers, LuShieldCheck } from "react-icons/lu";
import { PhoneBuild } from "@/components/phone-build";
import { HorizonLine, Reveal, SectionLabel, SectionTitle, panel } from "@/components/ui";

const PILLARS = [
  {
    n: "01",
    title: "Reconhecível",
    Icon: LuFingerprint,
    text: "Personalidade para ser lembrada entre tantas opções parecidas. Quem não se diferencia disputa só no preço.",
  },
  {
    n: "02",
    title: "Coerente",
    Icon: LuLayers,
    text: "A mesma mensagem no post, na página, na resposta e no pós-venda. Cada contato confirma o anterior.",
  },
  {
    n: "03",
    title: "Confiável",
    Icon: LuShieldCheck,
    text: "Quando a comunicação parece improvisada, o cliente presume que a entrega também é. Clareza gera confiança.",
  },
];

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

        <ul className="mt-20 grid gap-x-4 gap-y-12 sm:mt-24 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal
              as="li"
              key={p.n}
              delay={i * 0.1}
              className="h-full"
            >
              <div
                className={`${panel} group relative h-full p-8 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-haze hover:shadow-[0_24px_48px_-20px_rgba(246,117,189,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-10`}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sunset to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span
                  aria-hidden
                  className="absolute left-1/2 top-0 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-storm bg-plum text-sunset shadow-[0_0_24px_-6px_var(--sunset)] transition-colors duration-500 group-hover:border-sunset"
                >
                  <p.Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <span className="font-heading text-sm font-semibold text-sunset">{p.n}</span>
                <h3 className="font-heading mt-10 text-2xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 text-ink/65">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <PhoneBuild>
            <p className="label text-lavender">Marca com fundamento</p>
            <h3 className="font-heading mt-4 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Sua marca é mais do que um logo. É o que ela representa.
            </h3>
            <p className="mt-4 text-ink/70">
              Uma marca precisa traduzir a essência do seu negócio, comunicar o valor do que você
              oferece e construir uma percepção consistente em cada ponto de contato. Por isso, cada
              escolha visual tem um propósito: transformar estratégia em identidade, e identidade em
              reconhecimento.
            </p>
          </PhoneBuild>
        </Reveal>
      </div>

      <div className="relative overflow-hidden border-y border-storm bg-[linear-gradient(90deg,var(--night)_0%,var(--plum)_50%,var(--night)_100%)] py-14 text-center sm:py-20">
        <p className="font-heading relative px-5 text-3xl font-light tracking-tight text-ink sm:text-5xl">
          “Quem tem direção <span className="font-semibold">constrói marca.</span>”
        </p>
      </div>
    </section>
  );
}
