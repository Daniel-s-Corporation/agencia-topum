"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useIntroDone } from "@/components/intro";

const SECTIONS = [
  { id: "topo", label: "Início" },
  { id: "essencia", label: "A essência da marca" },
  { id: "conteudo", label: "Conteúdo que conecta" },
  { id: "presenca", label: "Sua presença digital" },
  { id: "solucoes", label: "Soluções TOPUM" },
  { id: "contato", label: "Vamos construir juntos" },
];

/**
 * A column of dots on the right edge, one per section: the current one stretches into
 * a bar, and hovering or focusing a dot names its section. Each dot is a link there.
 */
export function SectionNav() {
  const ready = useIntroDone();
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    // A section is current while it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Seções da página"
      initial={{ opacity: 0, x: 12 }}
      animate={ready ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 md:block lg:right-6"
    >
      <ol className="flex flex-col items-center gap-1 rounded-full border border-storm/60 bg-night/45 px-1.5 py-2.5 backdrop-blur-md">
        {SECTIONS.map((s, i) => {
          const current = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-label={s.label}
                aria-current={current ? "location" : undefined}
                className="group relative flex h-6 w-6 items-center justify-center outline-none"
              >
                {/* The name, shown on hover or keyboard focus. */}
                <span
                  aria-hidden
                  className="font-heading pointer-events-none absolute right-full mr-3 flex translate-x-1 items-center gap-2 whitespace-nowrap rounded-full border border-storm/70 bg-night/85 px-3 py-1.5 text-xs font-medium text-ink opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  <span className="label text-[0.6rem] text-sunset">
                    0{i + 1}
                  </span>
                  {s.label}
                </span>

                {/* The dot; the current one becomes a lit bar. */}
                <motion.span
                  aria-hidden
                  animate={{ height: current ? 18 : 6 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className={`block w-1.5 rounded-full transition-colors duration-300 group-focus-visible:ring-2 group-focus-visible:ring-sunset group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-night ${
                    current
                      ? "bg-sunset shadow-[0_0_10px_var(--sunset)]"
                      : "bg-ink/35 group-hover:bg-ink/80"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </motion.nav>
  );
}
