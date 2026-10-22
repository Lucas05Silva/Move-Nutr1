"use client";

import { motion } from "framer-motion";

export function Divider() {
  return (
    <motion.svg
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 0.45 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.28 }}
      style={{ transformOrigin: "center" }}
      width={80}
      height={12}
      viewBox="0 0 80 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      aria-hidden
      className="mx-auto mt-5 mb-8 block text-champagne"
    >
      <path d="M36.5 6C33.5 2.8 30.5 2.8 28 6S22.5 9.2 19.5 6H5" />
      <path d="M43.5 6C46.5 2.8 49.5 2.8 52 6S57.5 9.2 60.5 6H75" />
      <circle cx="40" cy="6" r="2" />
      <circle cx="2.5" cy="6" r="0.9" />
      <circle cx="77.5" cy="6" r="0.9" />
    </motion.svg>
  );
}
