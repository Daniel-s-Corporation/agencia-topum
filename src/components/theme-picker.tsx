"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { THEMES, THEME_KEY, type ThemeId } from "@/lib/theme";

function readTheme(): ThemeId {
  return (document.documentElement.dataset.theme as ThemeId) ?? "synthwave";
}

// The <html> data-theme attribute is the source of truth; components subscribe to it.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function applyTheme(id: ThemeId) {
  const set = () => {
    if (id === "synthwave") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = id;
  };
  try {
    localStorage.setItem(THEME_KEY, id);
  } catch {}
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && "startViewTransition" in document) document.startViewTransition(set);
  else set();
}

/** A dot in the header that opens the palette choice. */
export function ThemePicker() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "synthwave" as ThemeId);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Tema do site: ${current.label}. Trocar tema`}
        className="font-heading flex h-9 items-center gap-2 rounded-full border border-storm bg-night/50 pl-2.5 pr-3.5 text-xs font-semibold text-ink transition-colors hover:border-sunset"
      >
        <span
          aria-hidden
          className="h-4 w-4 rounded-full ring-1 ring-ink/30 transition-transform"
          style={{
            background: `conic-gradient(${current.swatches[2]} 0 25%, ${current.swatches[3]} 0 50%, ${current.swatches[1]} 0 75%, ${current.swatches[0]} 0)`,
          }}
        />
        Tema
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Escolha o tema"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-12 w-56 origin-top-right rounded-2xl border border-storm bg-plum/95 p-2 shadow-2xl backdrop-blur-xl"
          >
            <p className="label px-3 pb-2 pt-1.5 text-[0.6rem] text-ink/55">Tema</p>
            {THEMES.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    applyTheme(t.id);
                    setOpen(false);
                  }}
                  className={`font-heading flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    active ? "bg-ink/10 text-ink" : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex -space-x-1">
                      {t.swatches.map((c) => (
                        <span key={c} className="h-4 w-4 rounded-full ring-2 ring-plum" style={{ background: c }} />
                      ))}
                    </span>
                    {t.label}
                  </span>
                  {active && <span aria-hidden className="text-sunset">✓</span>}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
