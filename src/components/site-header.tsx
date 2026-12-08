"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { LogoLettering } from "@/components/logo";
import { useIntroDone } from "@/components/intro";
import { ThemePicker } from "@/components/theme-picker";

export function SiteHeader() {
  const ready = useIntroDone();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  return (
    <motion.header
      data-entrance
      initial={{ opacity: 0, y: -16 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-storm/80 bg-night/75 backdrop-blur-xl" : "on-video bg-[linear-gradient(to_bottom,rgb(0_0_0/0.45),transparent)]"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <a href="#topo" aria-label="TOPUM, voltar ao início" className="text-ink">
          <LogoLettering className="h-7 w-auto sm:h-8" accent="var(--sunset)" />
        </a>
        <div className="flex items-center gap-3">
          <ThemePicker />
          <a
            href="#contato"
            className="font-heading whitespace-nowrap rounded-full border border-pink/60 bg-pink/15 px-4 py-2.5 sm:px-5 text-xs font-semibold text-ink transition-colors hover:border-sunset hover:bg-sunset hover:text-night"
          >
            Fale conosco
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
