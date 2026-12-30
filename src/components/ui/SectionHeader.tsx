"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <p
        className={cn(
          "inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-cyan",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-[1px] w-6 bg-brand-cyan/70" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.9rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-[1.05rem] mx-auto lg:mx-0">
          {description}
        </p>
      )}
    </motion.div>
  );
}
