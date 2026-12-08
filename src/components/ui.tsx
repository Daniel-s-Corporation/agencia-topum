"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** "02 — Name" eyebrow in the HUD voice. */
export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="label flex items-center gap-3 text-lavender">
      <span className="text-sunset">{index}</span>
      <span aria-hidden className="h-px w-10 bg-gradient-to-r from-sunset to-transparent" />
      <span>{children}</span>
    </p>
  );
}

/** Section heading in Manrope; `accent` is set in the Neon Horizon gradient. */
export function SectionTitle({
  children,
  accent,
  className = "",
}: {
  children: ReactNode;
  accent?: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-heading mt-6 text-balance text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-6xl ${className}`}
    >
      {children}
      {accent && (
        <>
          {" "}
          <span className="text-gradient">{accent}</span>
        </>
      )}
    </h2>
  );
}

/** Fades content up the first time it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      data-entrance
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

/** A neon horizon line between sections. */
export function HorizonLine() {
  return (
    <div aria-hidden className="relative h-px w-full">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,var(--neon)_20%,var(--sunset)_50%,var(--neon)_80%,transparent)] opacity-70" />
      <div className="absolute left-1/2 top-0 h-px w-1/3 -translate-x-1/2 bg-sunset shadow-[0_0_24px_3px_color-mix(in_srgb,var(--sunset)_60%,transparent)]" />
    </div>
  );
}

/** Glass panel with a hairline border: the base surface for cards. */
export const panel =
  "rounded-2xl border border-storm bg-plum/40 backdrop-blur-sm";
