"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { Splash } from "@/components/splash";

const IntroContext = createContext(true);

/** True once the splash has lifted (immediately for reduced motion). */
export function useIntroDone() {
  return useContext(IntroContext);
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  const finish = useCallback(() => setDone(true), []);
  return (
    <IntroContext.Provider value={done}>
      {children}
      <Splash onDone={finish} />
      <noscript>
        <style>{"[data-splash]{display:none}[data-entrance]{opacity:1!important;transform:none!important}"}</style>
      </noscript>
    </IntroContext.Provider>
  );
}
