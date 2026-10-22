"use client";

import { MotionConfig, motion } from "framer-motion";
import { BrandText } from "@/components/BrandText";
import { Divider } from "@/components/Divider";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icons";
import { LinkButton } from "@/components/LinkButton";
import { Logo } from "@/components/Logo";
import { links } from "@/lib/links";
import { containerVariants } from "@/lib/motion";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-[420px]">
          <Logo />

          <section className="card-glow relative rounded-[24px] border border-[var(--bg-card-border)] bg-white px-5 pt-14 pb-8 shadow-[var(--card-shadow-1),var(--card-shadow-2),var(--card-shadow-3)] min-[380px]:px-7">
            <BrandText />
            <Divider />

            <motion.nav
              aria-label="Links da Move & Nutri"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-3"
            >
              {links.map((link) => (
                <LinkButton
                  key={link.id}
                  variant={link.variant}
                  icon={<Icon name={link.icon} />}
                  title={link.title}
                  subtitle={link.subtitle}
                  href={link.href}
                  highlight={link.highlight}
                />
              ))}
            </motion.nav>
          </section>

          <Footer />
        </div>
      </main>
    </MotionConfig>
  );
}
