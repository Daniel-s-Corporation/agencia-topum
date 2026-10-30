"use client";

import { useEffect, useState } from "react";
import { Landing } from "@/components/landing";
import { LogoReveal } from "@/components/logo-reveal";
import { CURTAIN_DURATION, PixelCurtain } from "@/components/pixel-curtain";

type Phase = "logo" | "covering" | "revealing" | "done";

const LOGO_MS = 2800;
const CURTAIN_MS = CURTAIN_DURATION * 1000 + 60;
const MAX_FRAME_MS = 100;

const TIMELINE: [Phase, number][] = [
  ["covering", LOGO_MS],
  ["revealing", LOGO_MS + CURTAIN_MS],
  ["done", LOGO_MS + CURTAIN_MS * 2],
];

export function IntroSequence() {
  const [phase, setPhase] = useState<Phase>("logo");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let elapsed = 0;
    let last: number | undefined;
    let raf: number;

    // Counts painted frames rather than wall-clock time: a tab opened in the background
    // pauses here and plays the intro on return. Advancing with timers while no frames
    // run leaves the landing's entrance animations stuck at opacity 0.
    const tick = (now: number) => {
      elapsed += Math.min(now - (last ?? now), MAX_FRAME_MS);
      last = now;
      const current = reducedMotion
        ? "done"
        : (TIMELINE.findLast(([, at]) => elapsed >= at)?.[0] ?? "logo");
      setPhase(current);
      if (current !== "done") raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const covered = phase === "revealing" || phase === "done";

  return (
    <>
      {/* Stays mounted under the intro so the content is in the server-rendered HTML. */}
      <Landing revealed={covered} />

      {!covered && (
        <div
          data-intro
          className="fixed inset-0 z-40 flex items-center justify-center bg-background"
        >
          <LogoReveal />
        </div>
      )}
      {(phase === "covering" || phase === "revealing") && (
        <PixelCurtain revealing={phase === "revealing"} />
      )}
      <noscript>
        <style>{"[data-intro]{display:none}[data-entrance]{opacity:1!important;transform:none!important}"}</style>
      </noscript>
    </>
  );
}
