"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Icon } from "@/components/Icons";
import type { LinkItem } from "@/data/links";
import { itemVariants } from "@/lib/motion";

const surfaces: Record<LinkItem["variant"], string> = {
  primary:
    "shimmer bg-ink text-ivory shadow-[0_14px_32px_-12px_rgb(23_18_12/0.65)] hover:shadow-[0_20px_40px_-12px_rgb(200_135_58/0.45)]",
  feature:
    "bg-[linear-gradient(120deg,#fbf3e1,#f1e3c2)] text-ink ring-1 ring-gold/60 hover:ring-gold",
  default:
    "bg-white/60 text-ink ring-1 ring-ink/10 hover:bg-white hover:ring-gold/70",
};

export function LinkCard({ link, index }: { link: LinkItem; index: number }) {
  const isPrimary = link.variant === "primary";
  const external = !link.href.startsWith("/");

  return (
    <motion.a
      variants={itemVariants}
      href={link.href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      className={`group relative flex min-h-[76px] items-center gap-3.5 overflow-hidden rounded-[18px] py-4 pr-4 pl-4 transition-[box-shadow,background-color] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-deep min-[380px]:pl-5 ${surfaces[link.variant]}`}
    >
      {/* Gold bar that grows on hover (always visible on the featured one) */}
      <span
        aria-hidden
        className={`absolute top-1/2 left-0 h-[56%] w-[3px] -translate-y-1/2 rounded-r-full bg-[linear-gradient(180deg,#e3c88f,#a8803d)] transition-transform duration-300 ease-out ${
          link.variant === "feature"
            ? "scale-y-100"
            : "scale-y-0 group-hover:scale-y-100"
        }`}
      />

      <span
        aria-hidden
        className={`w-5 shrink-0 font-display text-[15px] italic ${isPrimary ? "text-gold" : "text-gold-deep"}`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-full ring-1 transition-colors duration-300 ${
          isPrimary
            ? "bg-gold/10 text-gold-light ring-gold/40"
            : "bg-ink/[0.03] text-gold-deep ring-ink/10 group-hover:bg-gold/15"
        }`}
      >
        <Icon name={link.icon} />
      </span>

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[15.5px] leading-tight font-bold tracking-[-0.01em]">
            {link.title}
          </span>
          {link.badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2 py-[3px] text-[9px] font-bold tracking-[0.14em] text-gold-light uppercase">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold-light opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex size-1.5 rounded-full bg-gold-light" />
              </span>
              {link.badge}
            </span>
          )}
        </span>
        <span
          className={`mt-1 text-[12.5px] leading-snug ${isPrimary ? "text-ivory/70" : "text-stone"}`}
        >
          {link.subtitle}
        </span>
      </span>

      <ArrowUpRight
        className={`shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isPrimary ? "text-gold" : "text-gold-deep"}`}
      />
    </motion.a>
  );
}
