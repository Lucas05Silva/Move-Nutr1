"use client";

import { motion } from "framer-motion";

export function BrandText() {
  return (
    <div className="mb-8 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.12 }}
        className="flex flex-col items-center"
      >
        <h1 className="mb-1 font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.01em] text-ink">
          Move <span className="text-copper-400">&amp;</span> Nutri
        </h1>
        <p className="-mt-0.5 mb-4 text-xs font-medium tracking-[0.18em] text-copper-400 uppercase">
          Saúde da Mulher
        </p>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
        className="text-[0.8125rem] text-taupe"
      >
        Emagrecimento <span className="text-champagne">·</span> Hipertrofia{" "}
        <span className="text-champagne">·</span> Performance
      </motion.p>
    </div>
  );
}
