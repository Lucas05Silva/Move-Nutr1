"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.35 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.7 }}
      className="mt-5 text-center text-[11px] text-taupe"
    >
      © 2026 Move &amp; Nutri · Londrina/PR
    </motion.footer>
  );
}
