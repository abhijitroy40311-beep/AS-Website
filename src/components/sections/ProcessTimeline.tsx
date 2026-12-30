"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/process";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const progressLine = progressLineRef.current;
    if (!section || !progressLine) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(progressLine, { scaleY: 1 });
        gsap.set(".process-step-card", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-timeline-track",
            start: "top 72%",
            end: "bottom 58%",
            scrub: 0.4,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".process-step-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-t border-white/8 bg-brand-bg py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky editorial header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Process"
                title="From Vision to Digital Growth."
                description="A focused, four-stage workflow designed to keep decisions strategic, communication clear, and quality consistent from first call to launch."
              />
              <div className="mt-8 hidden rounded-2xl border border-white/10 bg-brand-surface/55 p-5 lg:block">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-yellow">
                  Structured Execution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  Each phase builds cleanly on the last so design, engineering,
                  SEO, and conversion optimization stay aligned.
                </p>
              </div>
            </div>
          </div>

          {/* Right animated vertical timeline */}
          <div className="process-timeline-track relative lg:col-span-7">
            {/* Base track line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-5 w-[2px] bg-white/10 sm:left-6"
            />
            {/* GSAP scroll-driven progress line */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-5 w-[2px] origin-top bg-gradient-to-b from-brand-blue via-brand-cyan to-brand-yellow sm:left-6"
              style={{ transform: reducedMotion ? "scaleY(1)" : "scaleY(0)" }}
            />

            <ol className="space-y-8 sm:space-y-10">
              {processSteps.map((step) => (
                <li
                  key={step.index}
                  className="process-step-card relative pl-14 sm:pl-18"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute top-5 left-[9px] flex h-6 w-6 items-center justify-center rounded-full border border-brand-cyan/60 bg-brand-bg shadow-[0_0_16px_rgba(0,217,255,0.28)] sm:left-[13px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-brand-cyan" />
                  </span>

                  <div className="rounded-2xl border border-white/12 bg-gradient-to-br from-[#081630]/90 to-[#040a18]/95 p-6 transition-colors duration-200 hover:border-brand-cyan/35 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-cyan">
                        {step.index} — {step.phase}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                        Phase {step.index}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted sm:text-[0.95rem]">
                      {step.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {step.focus.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
