"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PARTNERS_PHOTO } from "@/data/links";
import { easeOutExpo, rise } from "@/lib/motion";

/** Fallback while the partners' photo isn't in /public: three interlocking circles (the three partners). */
function Monogram() {
  const reduce = useReducedMotion();
  return (
    <div className="absolute inset-0 flex items-start justify-center pt-[14%]">
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute top-[6%] w-[70%] text-gold"
        aria-hidden
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 140, ease: "linear", repeat: Infinity }}
      >
        {[0, 120, 240].map((deg) => (
          <circle
            key={deg}
            cx={100 + 26 * Math.cos(((deg - 90) * Math.PI) / 180)}
            cy={100 + 26 * Math.sin(((deg - 90) * Math.PI) / 180)}
            r="56"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="0.6"
          />
        ))}
        <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.5" />
      </motion.svg>
      <motion.span
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: easeOutExpo, delay: 0.15 }}
        className="text-gold-foil relative mt-[11%] font-display text-[88px] leading-none italic [font-variation-settings:'opsz'_28]"
      >
        M<span className="text-[0.62em] not-italic">&amp;</span>N
      </motion.span>
    </div>
  );
}

export function Hero() {
  return (
    <header className="relative isolate aspect-[4/5] w-full overflow-hidden lg:rounded-t-[32px]">
      {/* Image / spotlight */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: easeOutExpo }}
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_72%_18%,rgb(200_135_58/0.45),transparent_70%),radial-gradient(90%_70%_at_50%_40%,#1d150c,#0a0806_75%)]"
      >
        {PARTNERS_PHOTO ? (
          <Image
            src={PARTNERS_PHOTO}
            alt="As três sócias da Move & Nutri"
            fill
            preload
            sizes="(max-width: 440px) 100vw, 440px"
            className="object-cover object-[50%_45%] brightness-[0.82] contrast-[1.06] saturate-[0.92]"
          />
        ) : (
          <Monogram />
        )}
      </motion.div>

      {/* Amber tone over the photo, picking up the room's warm light */}
      {PARTNERS_PHOTO && (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_30%,transparent_40%,rgb(10_8_6/0.6)_100%),linear-gradient(180deg,rgb(200_135_58/0.18),rgb(120_70_20/0.12))] mix-blend-multiply"
        />
      )}

      {/* Cinematic vignette + fade into the background */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_8_6/0.55)_0%,transparent_22%,transparent_42%,rgb(10_8_6/0.85)_72%,#0a0806_100%)]"
      />

      {/* Top bar */}
      <motion.div
        {...rise(0.3)}
        className="absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-6 text-[10px] font-semibold tracking-[0.28em] text-ivory/80 uppercase"
      >
        <span>Saúde da Mulher</span>
        <span className="flex items-center gap-2">
          <span className="h-px w-5 bg-gold/70" />
          Londrina · PR
        </span>
      </motion.div>

      {/* Title */}
      <div className="absolute inset-x-0 bottom-0 px-6 pb-7">
        <motion.p
          {...rise(0.45)}
          className="mb-3 flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.34em] text-gold uppercase"
        >
          <span className="h-px w-8 bg-gold" />
          @movenutri.oficial
        </motion.p>
        <motion.h1
          {...rise(0.55)}
          className="font-display text-[64px] leading-[0.88] font-medium tracking-[-0.02em] text-ivory [font-variation-settings:'opsz'_40] min-[400px]:text-[70px]"
        >
          Move
          <br />
          <span className="text-gold-foil pr-1 font-normal italic">&amp;</span>{" "}
          Nutri
        </motion.h1>
        <motion.p
          {...rise(0.7)}
          className="mt-4 max-w-[30ch] text-[14px] leading-relaxed text-ivory/75"
        >
          Força, método e resultado. Três especialistas cuidando do seu corpo
          com acompanhamento multidisciplinar.
        </motion.p>
      </div>
    </header>
  );
}
