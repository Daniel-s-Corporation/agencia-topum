"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useIntroDone } from "@/components/intro";
import { useCachedVideo } from "@/lib/cached-video";

// Phones get the portrait cut of the film; everything wider gets the landscape one.
const MOBILE_QUERY = "(max-width: 767px)";
const VIDEOS = {
  desktop: {
    src: "/video/hero-desktop.77cdb5c4.mp4",
    poster: "/video/hero-desktop.77cdb5c4.jpg",
  },
  mobile: {
    src: "/video/hero-mobile.0d383bbc.mp4",
    poster: "/video/hero-mobile.0d383bbc.jpg",
  },
} as const;
type Variant = keyof typeof VIDEOS;
// The files' names carry a hash of their content: replace a cut, rename it.
const ALL_SRCS = Object.values(VIDEOS).map((v) => v.src);

function subscribeViewport(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const readVariant = (): Variant =>
  window.matchMedia(MOBILE_QUERY).matches ? "mobile" : "desktop";
// The server cannot know the screen, so it renders no film; the splash covers the
// moment before the client picks one, and no visitor downloads both cuts.
const serverVariant = (): Variant | null => null;

/** The opening: the brand film full screen, a sound switch, and a way down. */
export function Hero() {
  const ready = useIntroDone();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const variant = useSyncExternalStore(
    subscribeViewport,
    readVariant,
    serverVariant,
  );
  const film = useCachedVideo(variant && VIDEOS[variant].src, ALL_SRCS);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const controlsOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  // The film starts from the top once the splash has gone; visitors who opt out of
  // motion get the poster and can still start it with the sound button.
  // A new cut (after a rotation or resize) keeps the visitor's sound choice.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = muted;
    if (!ready || (reduced && muted)) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs per cut, not per toggle
  }, [ready, reduced, film.src]);

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  return (
    <section
      ref={ref}
      id="topo"
      aria-label="Vídeo de apresentação da TOPUM"
      className="on-video relative h-[100svh] overflow-hidden bg-night"
    >
      {variant && film.src && (
        <motion.video
          key={film.src}
          ref={video}
          style={{ scale: reduced ? 1 : videoScale }}
          className="absolute inset-0 h-full w-full object-cover"
          src={film.src}
          onCanPlayThrough={film.onCanPlayThrough}
          poster={VIDEOS[variant].poster}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
      )}
      {/* Just enough shade at the foot for the controls to read. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,rgb(0_0_0/0.55),transparent)]"
      />

      {/* The page keeps one heading for search and screen readers. */}
      <h1 className="sr-only">
        TOPUM: estratégia, conteúdo e tecnologia para pequenos negócios
      </h1>

      <motion.div
        style={{ opacity: controlsOpacity }}
        className="absolute inset-x-0 bottom-0 z-10"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 pb-8 sm:px-8 sm:pb-10"
        >
          <a
            href="#essencia"
            className="group font-heading inline-flex items-center gap-3 text-sm font-medium text-white sm:text-base"
          >
            <motion.span
              aria-hidden
              animate={reduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              ↓
            </motion.span>
            <span className="underline decoration-white/40 underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-white">
              Arraste para baixo e entenda a essência de uma marca
            </span>
          </a>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={
              muted ? "Ativar som do vídeo" : "Desativar som do vídeo"
            }
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition-colors hover:border-white hover:bg-black/50"
          >
            <SoundIcon muted={muted} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"
        fill="currentColor"
        fillOpacity={0.15}
      />
      {muted ? (
        <path d="M16 9.5l5 5m0-5l-5 5" />
      ) : (
        <>
          <path d="M15.5 9a4 4 0 0 1 0 6" />
          <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
        </>
      )}
    </svg>
  );
}
