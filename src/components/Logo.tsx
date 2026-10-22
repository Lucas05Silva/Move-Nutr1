"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { easeOutExpo } from "@/lib/motion";

export function Logo() {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: easeOutExpo }}
      className="relative z-10 mx-auto -mb-11 size-[88px] rounded-full border-[2.5px] border-copper-400 bg-white p-[3px] shadow-[0_4px_20px_rgba(181,137,108,0.2)]"
    >
      <div className="size-full overflow-hidden rounded-full border-[1.5px] border-[rgba(201,169,124,0.35)]">
        {failed ? (
          <div className="flex size-full items-center justify-center bg-[linear-gradient(135deg,#B5896C,#9A7358)] font-display text-[1.375rem] font-semibold tracking-[0.02em] text-white">
            MN
          </div>
        ) : (
          <Image
            src="/logo.jpg"
            alt="Move & Nutri"
            width={150}
            height={150}
            preload
            onError={() => setFailed(true)}
            className="size-full scale-[1.06] object-cover"
          />
        )}
      </div>
    </motion.div>
  );
}
