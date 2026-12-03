"use client";

import { motion } from "framer-motion";
import { Spark } from "@/components/Icons";
import { pillars } from "@/data/links";

export function PillarTicker() {
  // Doubled list so the loop -50% is seamless
  const row = [...pillars, ...pillars, ...pillars, ...pillars];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.85 }}
      className="relative overflow-hidden border-y border-gold/20 py-3 [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]"
    >
      <p className="sr-only">{pillars.join(", ")}</p>
      <div aria-hidden className="marquee flex w-max items-center">
        {row.map((p, i) => (
          <span
            key={i}
            className="flex items-center gap-5 pr-5 font-display text-[15px] tracking-[0.04em] text-ivory/85 italic"
          >
            {p}
            <Spark className="text-gold" />
          </span>
        ))}
      </div>
    </motion.div>
  );
}
