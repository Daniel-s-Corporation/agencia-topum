"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { DRAW_EASE, LogoConstruction } from "@/components/logo-construction";
import { LETTERING_WORD, WORD_VIEWBOX } from "@/lib/logo-paths";

const WORD_AT = 2.6;
// Long enough after the tagline lands for it to be read.
const HOLD_UNTIL = 4.4;

/**
 * Full-screen intro: the TOPUM symbol is drafted over its blueprint, base first,
 * then filled and joined by the wordmark before the curtain lifts.
 * Hidden by CSS for reduced motion; the page underneath is always server-rendered.
 */
export function Splash({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // CSS already hides the splash; just let the page know it can show itself.
      onDone();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [onDone]);

  useEffect(() => {
    if (visible) return;
    document.documentElement.style.overflow = "";
    onDone();
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-splash
          aria-hidden
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-10 overflow-hidden bg-night"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: DRAW_EASE }}
        >
          <div className="cyber-grid absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--violet)_55%,transparent),transparent_65%)]" />
          <div className="scanlines absolute inset-0" />

          <LogoConstruction play className="relative w-[min(78vw,34rem)]" />

          {/* Wordmark and tagline sit close together, as one signature. */}
          <div className="relative flex flex-col items-center gap-4">
            <motion.svg
              viewBox={WORD_VIEWBOX}
              className="w-[min(52vw,18rem)] text-ink"
              initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
              animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
              transition={{ duration: 0.7, delay: WORD_AT, ease: DRAW_EASE }}
              onAnimationComplete={() => {
                // Animations only advance on painted frames, so a background tab
                // plays the whole intro on return instead of skipping it.
                setTimeout(
                  () => setVisible(false),
                  (HOLD_UNTIL - WORD_AT - 0.7) * 1000,
                );
              }}
            >
              <path d={LETTERING_WORD} fill="currentColor" fillRule="evenodd" />
            </motion.svg>

            <motion.p
              className="font-heading relative max-w-[22rem] text-balance px-6 text-center text-base font-light leading-snug text-ink/85 sm:max-w-none sm:text-lg"
              initial={{ opacity: 0, y: 6, letterSpacing: "0em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.04em" }}
              transition={{ delay: WORD_AT + 0.2, duration: 0.8 }}
            >
              Elevando sua marca para o topo do digital
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
