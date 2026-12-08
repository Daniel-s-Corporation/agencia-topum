"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useState } from "react";

/** Side HUD gauge that turns scrolling into climbing: 0 m at the hero, the summit at the CTA. */
export function Altimeter() {
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [meters, setMeters] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setMeters(Math.round(v * 2850)));

  return (
    <div aria-hidden className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex">
      <span className="label text-[0.55rem] text-lavender">Topo</span>
      <div className="relative h-40 w-px bg-storm">
        <motion.div
          style={{ scaleY: fill }}
          className="absolute inset-0 origin-bottom bg-gradient-to-t from-neon via-lavender to-sunset shadow-[0_0_10px_var(--sunset)]"
        />
      </div>
      <span className="font-heading w-14 text-center text-[0.6rem] font-semibold tabular-nums text-ink/70">
        {meters} m
      </span>
    </div>
  );
}
