"use client";

import { MotionConfig, motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LinkCard } from "@/components/LinkCard";
import { PillarTicker } from "@/components/PillarTicker";
import { links } from "@/data/links";
import { containerVariants, easeOutExpo } from "@/lib/motion";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto w-full max-w-[440px] lg:py-10">
        <div className="lg:overflow-hidden lg:rounded-[32px] lg:ring-1 lg:ring-gold/15 lg:shadow-[0_40px_120px_-30px_rgb(200_135_58/0.35)]">
          <Hero />
          <PillarTicker />

          <div className="px-4 pt-7 min-[380px]:px-5">
            <motion.section
              aria-labelledby="links-title"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: easeOutExpo, delay: 0.6 }}
              className="relative rounded-[28px] bg-ivory px-4 pt-7 pb-6 text-ink shadow-[0_2px_0_rgb(255_255_255/0.6)_inset,0_30px_60px_-20px_rgb(0_0_0/0.8),0_0_80px_-10px_rgb(200_135_58/0.25)] min-[380px]:px-5"
            >
              {/* Gold hairline at the top of the card */}
              <span
                aria-hidden
                className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,#c9a25b,transparent)]"
              />

              <div className="mb-5 px-1">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.3em] text-gold-deep uppercase">
                    Seu próximo passo
                  </p>
                  <h2
                    id="links-title"
                    className="mt-1.5 font-display text-[30px] leading-none font-medium tracking-[-0.01em] [font-variation-settings:'opsz'_48]"
                  >
                    Comece <span className="italic">por aqui.</span>
                  </h2>
                </div>
              </div>

              <motion.nav
                aria-label="Links da Move & Nutri"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-3"
              >
                {links.map((link, i) => (
                  <LinkCard key={link.id} link={link} index={i} />
                ))}
              </motion.nav>

              <p className="mt-6 border-t border-ink/10 px-1 pt-4 text-center text-[11.5px] leading-relaxed text-stone">
                Acompanhamento multidisciplinar para mulheres que buscam
                <span className="font-semibold text-ink"> resultado de verdade</span>.
              </p>
            </motion.section>
          </div>

          <Footer />
        </div>
      </main>
    </MotionConfig>
  );
}
