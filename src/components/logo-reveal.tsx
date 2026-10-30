"use client";

import { motion } from "motion/react";
import Image from "next/image";

const SYMBOL = "/logos/logo-symbol.png";

// Wipes the symbol in along its slanted stroke, then runs a brand-colored sheen across it.
export function LogoReveal() {
  return (
    <motion.div
      className="relative aspect-[1303/1207] w-[min(60vw,22rem)]"
      initial={{ scale: 0.82, filter: "blur(14px)" }}
      animate={{ scale: [0.82, 1, 1.04], filter: ["blur(14px)", "blur(0px)", "blur(0px)"] }}
      transition={{ duration: 2.7, times: [0, 0.35, 1], ease: "easeOut" }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(100% 100% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        <Image src={SYMBOL} alt="" fill priority sizes="22rem" />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 overflow-hidden"
        style={{
          maskImage: `url(${SYMBOL})`,
          maskSize: "100% 100%",
        }}
      >
        <motion.div
          className="absolute inset-y-0 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-brand-yellow to-transparent"
          initial={{ left: "-60%" }}
          animate={{ left: "120%" }}
          transition={{ duration: 0.8, delay: 1.1, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-y-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-brand-green to-transparent"
          initial={{ left: "-50%" }}
          animate={{ left: "120%" }}
          transition={{ duration: 0.8, delay: 1.3, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
