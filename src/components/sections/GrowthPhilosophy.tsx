"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export function GrowthPhilosophy() {
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#071329] py-24 sm:py-32"
    >
      {/* Subtle geometric background light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,91,255,0.22),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_25%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 text-center sm:px-8 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-yellow"
        >
          <span className="h-[1px] w-6 bg-brand-yellow/70" aria-hidden="true" />
          Growth Philosophy
          <span className="h-[1px] w-6 bg-brand-yellow/70" aria-hidden="true" />
        </motion.p>

        <motion.h2
          id="philosophy-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.7rem]"
        >
          Your Business Growth Is{" "}
          <span className="bg-gradient-to-r from-brand-cyan to-brand-yellow bg-clip-text text-transparent">
            the Priority.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg"
        >
          A beautiful website is just the beginning. The real objective is to
          create a digital experience that supports your business goals.
        </motion.p>

        {/* Abstract animated trajectory visualization — zero fabricated numbers */}
        <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-white/12 bg-[#030918]/80 p-6 sm:p-10">
          <svg
            viewBox="0 0 800 180"
            fill="none"
            aria-hidden="true"
            className="h-auto w-full"
          >
            <defs>
              <linearGradient id="phil-stroke" x1="20" y1="150" x2="780" y2="26" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#075BFF" />
                <stop offset="55%" stopColor="#00D9FF" />
                <stop offset="100%" stopColor="#FFD21C" />
              </linearGradient>
              <linearGradient id="phil-area" x1="400" y1="26" x2="400" y2="165" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#030713" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Guides */}
            <path d="M20 155H780" stroke="rgba(170,183,204,0.16)" />
            <path d="M20 105H780" stroke="rgba(170,183,204,0.08)" strokeDasharray="4 6" />
            <path d="M20 55H780" stroke="rgba(170,183,204,0.08)" strokeDasharray="4 6" />

            {/* Soft fill under curve */}
            <path
              d="M20 150 C160 144, 240 120, 360 100 C490 78, 600 58, 770 24 L770 155 L20 155 Z"
              fill="url(#phil-area)"
            />

            {/* Primary upward trajectory */}
            <motion.path
              d="M20 150 C160 144, 240 120, 360 100 C490 78, 600 58, 770 24"
              stroke="url(#phil-stroke)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Stage nodes */}
            {[
              { cx: 120, cy: 142, label: "Foundation" },
              { cx: 340, cy: 103, label: "Visibility" },
              { cx: 556, cy: 66, label: "Trust" },
              { cx: 760, cy: 26, label: "Growth", yellow: true },
            ].map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="6"
                  fill="#030713"
                  stroke={node.yellow ? "#FFD21C" : "#00D9FF"}
                  strokeWidth="2.5"
                />
                <text
                  x={node.cx}
                  y={node.cy - 16}
                  textAnchor={node.cx === 760 ? "end" : "middle"}
                  fill={node.yellow ? "#FFD21C" : "#AAB7CC"}
                  fontSize="11"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  letterSpacing="0.12em"
                >
                  {node.label.toUpperCase()}
                </text>
              </g>
            ))}
          </svg>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-white/10 pt-6">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact", -68);
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-semibold text-brand-bg transition-all hover:bg-[#ffe055]"
            >
              Start Your Growth Plan
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
