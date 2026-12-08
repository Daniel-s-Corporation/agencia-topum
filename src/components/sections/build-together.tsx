"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { HorizonLine, SectionLabel } from "@/components/ui";
import { ridgePath } from "@/lib/ridges";
import { submitLead } from "@/lib/submit-lead";

const NEEDS = ["Marca", "Conteúdo", "Site", "Google", "Atendimento", "E-commerce"];

const RIDGE_BACK = ridgePath({ seed: 31, width: 1200, height: 500, base: 400, amplitude: 220, peaks: 6 });
const RIDGE_FRONT = ridgePath({ seed: 9, width: 1200, height: 500, base: 470, amplitude: 140, peaks: 7 });

// Circuit-like constellation: the "technology" layer over the peaks.
const NODES: [number, number][] = [
  [90, 80], [260, 140], [420, 60], [560, 170], [720, 90], [880, 150], [1040, 70], [1150, 190],
  [180, 250], [640, 260], [980, 270],
];
const LINKS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [1, 8], [3, 9], [5, 10], [9, 10],
];
const CHIPS = [
  { t: "</>", x: "6%", y: "16%" },
  { t: "SEO", x: "88%", y: "12%" },
  { t: "▶ REC", x: "84%", y: "58%" },
  { t: "@", x: "4%", y: "62%" },
  { t: "★ 5,0", x: "46%", y: "5%" },
];

function TechMountains() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="cyber-grid absolute inset-0" />
      <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="bt-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.3" stopColor="var(--plum)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--violet)" />
          </linearGradient>
        </defs>
        <rect width="1200" height="500" fill="url(#bt-sky)" />
        <circle cx="900" cy="420" r="130" fill="var(--pink)" opacity="0.35" />
        <g stroke="var(--neon)" strokeWidth={1.2} strokeOpacity={0.7}>
          {LINKS.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={NODES[a][0]}
              y1={NODES[a][1]}
              x2={NODES[b][0]}
              y2={NODES[b][1]}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.07 }}
            />
          ))}
        </g>
        {NODES.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={4}
            fill="var(--sunset)"
            animate={{ opacity: [0.4, 1, 0.4], r: [3, 5, 3] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
        <path d={RIDGE_BACK} fill="var(--plum)" stroke="var(--neon)" strokeWidth={1.5} />
        <path d={RIDGE_FRONT} fill="var(--night)" stroke="var(--pink)" strokeWidth={2} />
      </svg>
      {CHIPS.map((c, i) => (
        <motion.span
          key={c.t}
          className="font-heading absolute hidden rounded-md border border-neon/50 bg-night/70 px-2 py-1 text-[0.65rem] font-semibold text-lavender backdrop-blur sm:block"
          style={{ left: c.x, top: c.y }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, -8, 0] }}
          transition={{ opacity: { delay: 0.4 + i * 0.1 }, y: { duration: 4 + i, repeat: Infinity } }}
        >
          {c.t}
        </motion.span>
      ))}
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

export function BuildTogether() {
  const [open, setOpen] = useState(false);
  const [needs, setNeeds] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      await submitLead({
        type: "vamos-construir",
        name: String(f.get("name") ?? ""),
        instagram: String(f.get("instagram") ?? ""),
        whatsapp: String(f.get("whatsapp") ?? ""),
        segment: String(f.get("segment") ?? ""),
        message: String(f.get("message") ?? ""),
        needs,
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-storm bg-night/70 px-4 py-3 text-ink placeholder:text-ink/30 outline-none transition focus:border-sunset focus:ring-2 focus:ring-pink/30";

  return (
    <section id="contato" className="relative overflow-hidden bg-[linear-gradient(180deg,var(--plum)_0%,var(--night)_70%)]">
      <HorizonLine />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-magenta/30 blur-[160px]" />

      <div className="relative mx-auto flex min-h-[88svh] max-w-7xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
        <SectionLabel index="06">Vamos construir juntos?</SectionLabel>

        <LayoutGroup>
          <AnimatePresence mode="popLayout" initial={false}>
            {!open ? (
              <motion.div key="cta" className="mt-8 flex flex-col items-center" exit={{ opacity: 0 }}>
                <h2 className="font-heading max-w-3xl text-balance text-4xl font-semibold leading-[1.05] text-ink sm:text-6xl">
                  O topo fica mais perto quando{" "}
                  <span className="text-gradient">a subida é feita junto.</span>
                </h2>
                <motion.button
                  layoutId="build-panel"
                  onClick={() => setOpen(true)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  style={{ borderRadius: 999 }}
                  className="group relative mt-16 grid h-56 w-56 place-items-center bg-[radial-gradient(circle_at_30%_25%,var(--sunset),var(--pink)_55%,var(--magenta))] shadow-[0_0_120px_-10px_var(--pink)] sm:h-72 sm:w-72"
                >
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-sunset"
                    animate={{ scale: [1, 1.3], opacity: [0.7, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-neon"
                    animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  />
                  <motion.span layout="position" className="font-heading px-6 text-xl font-semibold leading-tight text-ink sm:text-2xl">
                    Vamos construir juntos?
                    <span aria-hidden className="mt-3 block text-2xl transition-transform group-hover:translate-y-1">
                      ↓
                    </span>
                  </motion.span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="panel"
                layoutId="build-panel"
                style={{ borderRadius: 28 }}
                className="relative mt-10 w-full max-w-5xl overflow-hidden border border-storm bg-plum text-left shadow-[0_0_100px_-30px_var(--pink)]"
                transition={{ type: "spring", stiffness: 140, damping: 22 }}
              >
                <TechMountains />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="relative grid gap-10 p-7 pb-44 sm:p-12 sm:pb-56 lg:grid-cols-[1fr_1.3fr]"
                >
                  <div>
                    <p className="label text-sunset">Ponto de partida</p>
                    <h2 className="font-heading mt-4 text-3xl font-semibold text-ink sm:text-4xl">Conte onde você está</h2>
                    <p className="mt-4 text-ink/70">
                      Queremos entender como uma pessoa encontra vocês, tira dúvidas e chega à
                      compra. A partir disso, mostramos o que faz mais sentido organizar primeiro.
                    </p>
                    <button
                      onClick={() => {
                        setOpen(false);
                        setStatus("idle");
                      }}
                      className="font-heading mt-6 text-sm text-ink/55 underline underline-offset-4 hover:text-sunset"
                    >
                      ← Voltar
                    </button>
                  </div>

                  {status === "sent" ? (
                    <div className="grid place-items-center rounded-2xl border border-storm bg-night/80 p-10 text-center backdrop-blur">
                      <div>
                        <p className="text-4xl text-sunset drop-shadow-[0_0_10px_var(--sunset)]">⚑</p>
                        <h3 className="font-heading mt-4 text-2xl font-semibold text-ink">Primeiro passo dado!</h3>
                        <p className="mt-3 text-ink/70">
                          Recebemos suas informações. Em breve chamamos você para conversar.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={onSubmit}
                      className="font-heading grid gap-4 rounded-2xl border border-storm bg-night/80 p-6 text-ink/85 backdrop-blur sm:grid-cols-2 sm:p-8"
                    >
                      <label className="text-sm font-medium">
                        Nome
                        <input name="name" required autoComplete="name" className={field} />
                      </label>
                      <label className="text-sm font-medium">
                        Instagram ou site
                        <input name="instagram" required placeholder="@seunegocio" className={field} />
                      </label>
                      <label className="text-sm font-medium">
                        WhatsApp
                        <input name="whatsapp" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" className={field} />
                      </label>
                      <label className="text-sm font-medium">
                        Segmento
                        <input name="segment" placeholder="Ex.: estúdio de beleza" className={field} />
                      </label>
                      <fieldset className="sm:col-span-2">
                        <legend className="text-sm font-medium">O que mais precisa de atenção?</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {NEEDS.map((n) => {
                            const on = needs.includes(n);
                            return (
                              <button
                                type="button"
                                key={n}
                                aria-pressed={on}
                                onClick={() => setNeeds((v) => (on ? v.filter((x) => x !== n) : [...v, n]))}
                                className={`rounded-full border px-4 py-2 text-sm transition ${
                                  on
                                    ? "border-sunset bg-pink text-on-accent shadow-[0_0_16px_-4px_var(--pink)]"
                                    : "border-storm text-ink/70 hover:border-neon"
                                }`}
                              >
                                {n}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                      <label className="text-sm font-medium sm:col-span-2">
                        Mensagem
                        <textarea name="message" rows={3} placeholder="Onde a sua jornada quebra hoje?" className={field} />
                      </label>
                      {status === "error" && (
                        <p role="alert" className="text-sm text-sunset sm:col-span-2">
                          Não conseguimos enviar agora. Tente de novo em instantes.
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="rounded-full bg-pink px-6 py-4 text-sm font-semibold text-on-accent shadow-[0_0_30px_-8px_var(--pink)] transition-colors hover:bg-sunset hover:text-night disabled:opacity-60 sm:col-span-2"
                      >
                        {status === "sending" ? "Enviando…" : "Bora mexer o doce →"}
                      </button>
                    </form>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </section>
  );
}
