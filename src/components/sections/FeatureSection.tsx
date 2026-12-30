"use client";

import { motion } from "motion/react";
import {
  Compass,
  Gauge,
  MessageSquareText,
  RefreshCw,
  Smartphone,
  Users,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const principles = [
  {
    icon: Compass,
    title: "Strategy Before Execution.",
    description:
      "Every layout, page, and message starts from your business goal—never from random visual trends.",
  },
  {
    icon: Users,
    title: "User-Focused Design.",
    description:
      "Interfaces are structured around how real visitors scan, trust, and decide whether to enquire.",
  },
  {
    icon: Gauge,
    title: "Performance-Oriented Development.",
    description:
      "Clean semantics, lean assets, and disciplined engineering keep your experience fast and reliable.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Experiences.",
    description:
      "Designed intentionally for phones, tablets, and desktops so no visitor gets a compromised screen.",
  },
  {
    icon: MessageSquareText,
    title: "Transparent Communication.",
    description:
      "Clear scope, honest timelines, and straightforward guidance at every stage of the project.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement.",
    description:
      "Launch is the starting line—structure is built to evolve as your business and audience grow.",
  },
];

export function FeatureSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/8 bg-[#050e21] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid-fine pointer-events-none absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,transparent,#000_25%,#000_75%,transparent)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left custom visual composition */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#081a38] via-[#061126] to-[#030713] p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-cyan">
              Design + Growth System
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-white">
              Built as one connected engine.
            </p>

            {/* Bespoke concentric alignment diagram */}
            <div className="relative mx-auto my-8 flex aspect-square max-w-[300px] items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="absolute inset-6 rounded-full border border-dashed border-brand-cyan/30" />
              <div className="absolute inset-14 rounded-full border border-brand-blue/40 bg-brand-blue/10" />

              {/* Axis ticks */}
              <div className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-brand-cyan/30 via-transparent to-brand-cyan/30" />
              <div className="absolute right-0 left-0 h-[1px] bg-gradient-to-r from-brand-cyan/30 via-transparent to-brand-cyan/30" />

              {/* Core mark */}
              <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-brand-cyan/45 bg-brand-bg shadow-[0_0_40px_rgba(7,91,255,0.28)]">
                <span className="font-display text-lg font-semibold tracking-[-0.03em] text-white">
                  GROW
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-yellow">
                  Aligned
                </span>
              </div>

              {/* Four orbital pillar badges */}
              <span className="absolute top-0 -translate-y-1/2 rounded-full border border-white/15 bg-brand-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                Strategy
              </span>
              <span className="absolute right-0 translate-x-2 rounded-full border border-brand-cyan/35 bg-brand-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-cyan">
                UX
              </span>
              <span className="absolute bottom-0 translate-y-1/2 rounded-full border border-brand-blue/45 bg-brand-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                Code
              </span>
              <span className="absolute left-0 -translate-x-2 rounded-full border border-brand-yellow/45 bg-brand-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-yellow">
                SEO
              </span>
            </div>

            <div className="border-t border-white/10 pt-4 text-xs leading-relaxed text-brand-muted">
              A website looks sharp only when design, speed, search visibility,
              and enquiry flow pull in the same direction.
            </div>
          </div>
        </motion.div>

        {/* Right editorial content */}
        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="Why Choose Me"
            title="Your Business Deserves More Than Just a Website."
            description="Good visuals earn a first glance. Strategic structure earns trust—and turns that attention into real conversations with potential customers."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-white/10 bg-brand-bg/55 p-5 transition-colors duration-200 hover:border-brand-cyan/30"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-cyan/25 bg-brand-surface text-brand-cyan">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
