"use client";

import { motion } from "framer-motion";
import { Spark } from "@/components/Icons";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 1.5 }}
      className="flex flex-col items-center gap-3 px-6 pt-10 pb-12 text-center"
    >
      <span className="flex items-center gap-3 text-gold">
        <span className="h-px w-10 bg-gold/40" />
        <Spark />
        <span className="h-px w-10 bg-gold/40" />
      </span>
      <p className="font-display text-[22px] text-ivory/90 italic">
        Elegância é constância.
      </p>
      <p className="text-[10px] font-semibold tracking-[0.3em] text-ivory/55 uppercase">
        © 2026 Move &amp; Nutri · Londrina/PR
      </p>
    </motion.footer>
  );
}
