"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { MdConstruction } from "react-icons/md";

export function Landing({ revealed }: { revealed: boolean }) {
  const entrance = (delay: number) => ({
    "data-entrance": true,
    initial: { opacity: 0, y: 16 },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <div className="relative flex min-h-dvh flex-1 flex-col">
      <header className="absolute inset-x-0 top-0 flex justify-end p-4 sm:p-6">
        <Image
          src="/logos/logo-symbol.png"
          alt="Agência Topum"
          width={1303}
          height={1207}
          priority
          className="h-auto w-12 sm:w-14"
        />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-24 text-center">
        <motion.div {...entrance(0.15)} className="w-full max-w-2xl">
          <h1>
            <Image
              src="/logos/logo-lettering-color.png"
              alt="Agência Topum"
              width={1902}
              height={728}
              priority
              sizes="(max-width: 720px) 100vw, 672px"
              className="h-auto w-full"
            />
          </h1>
        </motion.div>

        <div className="flex flex-col items-center gap-3">
          <motion.p
            {...entrance(0.35)}
            className="flex items-center gap-2 text-xl font-medium sm:text-2xl"
          >
            Under construction...
            <MdConstruction aria-hidden className="text-brand-yellow" />
          </motion.p>
          <motion.p {...entrance(0.5)} className="text-xs text-neutral-500 sm:text-sm">
            Keep dreaming and all the dreams become true
          </motion.p>
        </div>
      </main>
    </div>
  );
}
