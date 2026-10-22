"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ChevronRight } from "@/components/Icons";
import { itemVariants } from "@/lib/motion";

interface LinkButtonProps {
  variant: "primary" | "outline";
  icon: ReactNode;
  title: string;
  subtitle: string;
  href: string;
  accentBar?: boolean;
  highlight?: boolean;
}

const PRIMARY_SHADOW = "0 6px 24px rgba(181, 137, 108, 0.35)";
const PRIMARY_SHADOW_HOVER = "0 14px 36px rgba(181, 137, 108, 0.45)";

export function LinkButton({
  variant,
  icon,
  title,
  subtitle,
  href,
  accentBar = variant === "outline",
  highlight = false,
}: LinkButtonProps) {
  const isPrimary = variant === "primary";

  const surface = isPrimary
    ? "shimmer bg-[linear-gradient(135deg,#B5896C,#9A7358)] text-white"
    : [
        "border text-ink hover:border-[var(--btn-outline-hover-border)]",
        "hover:shadow-[0_10px_28px_rgba(181,137,108,0.14)]",
        highlight
          ? "border-[rgba(181,137,108,0.3)] bg-[rgba(181,137,108,0.045)] hover:bg-[rgba(181,137,108,0.07)]"
          : "border-[var(--btn-outline-border)] bg-white hover:bg-[var(--btn-outline-hover-bg)]",
      ].join(" ");

  const iconCircle = isPrimary
    ? "border-white/20 bg-white/15 text-white"
    : "border-[var(--icon-circle-border)] bg-[var(--icon-circle-bg)] text-copper-400 group-hover:bg-[rgba(181,137,108,0.11)]";

  return (
    <motion.a
      variants={itemVariants}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={isPrimary ? { boxShadow: PRIMARY_SHADOW } : undefined}
      whileHover={
        isPrimary ? { y: -3, boxShadow: PRIMARY_SHADOW_HOVER } : { y: -2 }
      }
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={`group relative flex items-center gap-3 overflow-hidden rounded-[14px] px-4 py-[16px] min-[380px]:gap-3.5 min-[380px]:px-[18px] no-underline transition-[background-color,border-color,box-shadow] duration-[250ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-400 ${surface}`}
    >
      {accentBar && (
        <span
          aria-hidden
          className="absolute top-[20%] left-0 h-[60%] w-[3px] rounded-r-[3px] bg-champagne opacity-0 transition-opacity duration-[250ms] ease-out group-hover:opacity-100"
        />
      )}

      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-[250ms] ${iconCircle}`}
      >
        {icon}
      </span>

      <span className="flex flex-1 flex-col text-left">
        <span className="mb-0.5 text-[0.9375rem] leading-snug font-medium">
          {title}
        </span>
        <span
          className={`text-[0.6875rem] leading-snug ${isPrimary ? "opacity-80" : "text-taupe opacity-60"}`}
        >
          {subtitle}
        </span>
      </span>

      <ChevronRight
        className={`shrink-0 opacity-35 transition-[transform,opacity] duration-200 ease-out group-hover:translate-x-[3px] group-hover:opacity-60 ${isPrimary ? "text-white" : "text-taupe"}`}
      />
    </motion.a>
  );
}
