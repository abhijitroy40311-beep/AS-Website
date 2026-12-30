"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Search,
  Target,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  onSelectService: (service: ServiceItem) => void;
}

const iconMap = {
  blue: Code2,
  cyan: Search,
  yellow: BarChart3,
  hybrid: Target,
};

const accentStyles = {
  blue: {
    badge: "text-brand-cyan border-brand-blue/35 bg-brand-blue/12",
    check: "text-brand-cyan",
    glow: "rgba(7, 91, 255, 0.28)",
    cta: "text-white hover:text-brand-cyan",
  },
  cyan: {
    badge: "text-brand-cyan border-brand-cyan/35 bg-brand-cyan/10",
    check: "text-brand-cyan",
    glow: "rgba(0, 217, 255, 0.24)",
    cta: "text-white hover:text-brand-cyan",
  },
  yellow: {
    badge: "text-brand-yellow border-brand-yellow/35 bg-brand-yellow/10",
    check: "text-brand-yellow",
    glow: "rgba(255, 210, 28, 0.2)",
    cta: "text-white hover:text-brand-yellow",
  },
  hybrid: {
    badge: "text-brand-yellow border-brand-blue/35 bg-brand-blue/15",
    check: "text-brand-yellow",
    glow: "rgba(0, 217, 255, 0.22)",
    cta: "text-white hover:text-brand-yellow",
  },
};

function ServiceArtwork({ accent }: { accent: ServiceItem["accent"] }) {
  if (accent === "blue") {
    // Mini architectural website wireframe blueprint
    return (
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-xl border border-white/10 bg-[#040c1f]/90 p-3.5"
      >
        <div className="flex items-center gap-1.5 border-b border-white/8 pb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan/55" />
          <span className="ml-auto h-1.5 w-12 rounded-full bg-brand-blue/45" />
        </div>
        <div className="mt-3 grid grid-cols-12 gap-2">
          <div className="col-span-7 space-y-2">
            <div className="h-2.5 w-4/5 rounded bg-white/25" />
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="h-2 w-3/4 rounded bg-white/10" />
            <div className="mt-3 h-5 w-20 rounded-full bg-brand-yellow/80" />
          </div>
          <div className="col-span-5 rounded-lg border border-brand-cyan/25 bg-gradient-to-br from-brand-blue/30 to-brand-cyan/10 p-2">
            <div className="h-full min-h-[54px] rounded border border-dashed border-brand-cyan/35" />
          </div>
        </div>
      </div>
    );
  }

  if (accent === "cyan") {
    // Search visibility radar / SERP hierarchy graphic
    return (
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-xl border border-white/10 bg-[#040c1f]/90 p-3.5"
      >
        <div className="flex items-center gap-2 rounded-lg border border-brand-cyan/25 bg-brand-surface/80 px-2.5 py-1.5">
          <Search className="h-3 w-3 text-brand-cyan" />
          <div className="h-1.5 w-24 rounded-full bg-white/20" />
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-md border border-brand-cyan/35 bg-brand-cyan/10 px-2.5 py-1.5">
            <div className="h-1.5 w-24 rounded-full bg-brand-cyan" />
            <span className="font-mono text-[9px] text-brand-cyan">Top</span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-white/8 px-2.5 py-1.5">
            <div className="h-1.5 w-20 rounded-full bg-white/20" />
            <span className="font-mono text-[9px] text-brand-muted">02</span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-white/8 px-2.5 py-1.5">
            <div className="h-1.5 w-16 rounded-full bg-white/15" />
            <span className="font-mono text-[9px] text-brand-muted">03</span>
          </div>
        </div>
      </div>
    );
  }

  if (accent === "yellow") {
    // Strategy trajectory matrix
    return (
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-xl border border-white/10 bg-[#040c1f]/90 p-3.5"
      >
        <svg viewBox="0 0 220 78" className="h-[78px] w-full" fill="none">
          <path d="M8 66H212" stroke="rgba(170,183,204,0.18)" strokeDasharray="3 4" />
          <path d="M8 38H212" stroke="rgba(170,183,204,0.14)" strokeDasharray="3 4" />
          <path
            d="M12 62 C55 58, 88 42, 128 32 C164 23, 186 18, 206 10"
            stroke="#FFD21C"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="animate-dash-flow"
            strokeDasharray="6 4"
          />
          <circle cx="128" cy="32" r="4" fill="#030713" stroke="#00D9FF" strokeWidth="2" />
          <circle cx="206" cy="10" r="4.5" fill="#FFD21C" />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-brand-muted">
          <span>Audit</span>
          <span>Optimize</span>
          <span className="text-brand-yellow">Scale</span>
        </div>
      </div>
    );
  }

  // Hybrid: Lead generation structured acquisition funnel
  return (
    <div
      aria-hidden="true"
      className="relative flex flex-col justify-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-[#040c1f]/90 p-3.5"
    >
      {[
        { label: "Audience", width: "w-full", tone: "bg-brand-blue/45 border-brand-blue/50" },
        { label: "Landing Experience", width: "w-4/5 mx-auto", tone: "bg-brand-cyan/25 border-brand-cyan/45" },
        { label: "Qualified Enquiry", width: "w-3/5 mx-auto", tone: "bg-brand-yellow/25 border-brand-yellow/60" },
      ].map((step) => (
        <div
          key={step.label}
          className={cn(
            "flex items-center justify-center rounded-md border py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/90",
            step.width,
            step.tone
          )}
        >
          {step.label}
        </div>
      ))}
    </div>
  );
}

export function ServiceCard({
  service,
  index,
  onSelectService,
}: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const Icon = iconMap[service.accent];
  const style = accentStyles[service.accent];

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  const isWide = service.layoutSpan === "wide";

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.58,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#081630]/92 to-[#040a18]/96 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 sm:p-8",
        isWide ? "lg:col-span-7" : "lg:col-span-5"
      )}
    >
      {/* Subtle cursor-tracked hairline glow */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${pointer.x}% ${pointer.y}%, ${style.glow}, transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />
      )}

      <div className={cn("relative z-10", isWide && "grid gap-8 md:grid-cols-12 md:items-start")}>
        <div className={cn(isWide ? "md:col-span-7" : "")}>
          <div className="flex items-center justify-between gap-4">
            <span
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                style.badge
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-brand-muted">
              {service.index} / {service.shortTitle}
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.025em] text-white sm:text-[1.65rem]">
            {service.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-[0.95rem]">
            {service.description}
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs text-white/90 sm:text-[13px]"
              >
                <Check
                  className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", style.check)}
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Distinct artwork preview per card */}
        <div className={cn("mt-7", isWide ? "md:col-span-5 md:mt-0 md:pt-2" : "")}>
          <ServiceArtwork accent={service.accent} />
        </div>
      </div>

      <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={() => onSelectService(service)}
          className={cn(
            "inline-flex items-center gap-2 text-sm font-semibold transition-colors",
            style.cta
          )}
        >
          {service.ctaLabel}
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted/75">
          Tailored Scope
        </span>
      </div>
    </motion.article>
  );
}
