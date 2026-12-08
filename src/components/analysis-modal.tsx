"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { submitLead } from "@/lib/submit-lead";

type Status = "idle" | "sending" | "sent" | "error";

/** "Solicitar uma análise de negócio": asks only for a name and an Instagram handle. */
export function AnalysisModal({
  open,
  onClose,
  context,
}: {
  open: boolean;
  onClose: () => void;
  context?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const firstField = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const close = useCallback(() => {
    onClose();
    setStatus("idle");
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => firstField.current?.focus(), 250);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      clearTimeout(t);
    };
  }, [open, close]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      await submitLead({
        type: "analise-de-negocio",
        name: String(form.get("name") ?? ""),
        instagram: String(form.get("instagram") ?? ""),
        context: context ?? "",
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            aria-label="Fechar"
            onClick={close}
            className="absolute inset-0 cursor-default bg-night/80 backdrop-blur-md"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-storm bg-plum p-8 text-ink shadow-[0_0_80px_-20px_var(--pink)]"
          >
            <svg aria-hidden viewBox="0 0 400 80" className="absolute inset-x-0 bottom-0 w-full text-pink/10">
              <path d="M0 80V50L70 20L120 44L190 6L260 40L320 22L400 48V80Z" fill="currentColor" />
            </svg>
            <button
              onClick={close}
              aria-label="Fechar"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-ink/60 hover:bg-ink/5 hover:text-ink"
            >
              ✕
            </button>

            {status === "sent" ? (
              <div className="relative py-6 text-center">
                <p className="text-3xl text-sunset">▲</p>
                <h2 id={titleId} className="font-heading mt-4 text-2xl font-semibold">Pedido recebido!</h2>
                <p className="mt-3 text-ink/70">
                  Vamos olhar o seu perfil com calma e chamar você para conversar sobre o próximo
                  passo.
                </p>
                <button onClick={close} className="font-heading mt-8 rounded-full border border-storm px-6 py-3 text-sm font-semibold text-ink hover:border-sunset">
                  Fechar
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="relative">
                <p className="label text-sunset">Análise de negócio</p>
                <h2 id={titleId} className="font-heading mt-3 text-2xl font-semibold leading-tight">
                  Vamos descobrir onde sua marca perde clareza?
                </h2>
                <p className="mt-2 text-sm text-ink/70">
                  Só precisamos de duas informações para começar.
                </p>
                {context && (
                  <p className="mt-4 inline-block rounded-full bg-ink/5 px-3 py-1 text-xs text-ink/70">
                    Interesse: {context}
                  </p>
                )}
                <label className="mt-6 block text-sm font-medium">
                  Nome
                  <input
                    ref={firstField}
                    name="name"
                    required
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-xl border border-storm bg-night/70 px-4 py-3 outline-none transition focus:border-sunset focus:ring-2 focus:ring-pink/30"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  Instagram
                  <div className="mt-1.5 flex items-center rounded-xl border border-storm bg-night/70 focus-within:border-sunset focus-within:ring-2 focus-within:ring-pink/30">
                    <span className="pl-4 text-ink/50">@</span>
                    <input
                      name="instagram"
                      required
                      placeholder="seunegocio"
                      className="w-full rounded-xl bg-transparent px-1 py-3 outline-none placeholder:text-ink/30"
                    />
                  </div>
                </label>
                {status === "error" && (
                  <p role="alert" className="mt-4 text-sm text-sunset">
                    Não conseguimos enviar agora. Tente de novo em instantes.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="font-heading mt-7 w-full rounded-full bg-pink px-6 py-4 text-sm font-semibold text-on-accent transition-colors hover:bg-sunset hover:text-night disabled:opacity-60"
                >
                  {status === "sending" ? "Enviando…" : "Solicitar análise"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
