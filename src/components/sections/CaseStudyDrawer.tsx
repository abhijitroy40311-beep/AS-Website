"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import { ProjectMockup } from "@/components/sections/ProjectMockups";
import { useFocusTrap } from "@/hooks/useFocusTrap";

interface CaseStudyDrawerProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onEnquireSimilar: (project: PortfolioProject) => void;
}

export function CaseStudyDrawer({
  project,
  onClose,
  onEnquireSimilar,
}: CaseStudyDrawerProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap({
    active: Boolean(project),
    onClose,
    containerRef: dialogRef,
  });

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex justify-end bg-[#02050e]/82 backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            tabIndex={-1}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-brand-gold/25 bg-brand-dark shadow-2xl outline-none"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-brand-dark/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-brand-cyan">
                  {project.index}
                </span>
                <span className="rounded-full border border-brand-yellow/35 bg-brand-yellow/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-yellow">
                  {project.statusLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-brand-surface text-white transition-colors hover:border-brand-cyan/60 hover:text-brand-cyan"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-8 p-6 sm:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-muted">
                  {project.industry}
                </p>
                <h2
                  id="case-study-title"
                  className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                  {project.summary}
                </p>
              </div>

              <ProjectMockup type={project.mockupType} title={project.title} />

              <div className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-cyan">
                    The Challenge
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-cyan">
                    Strategic Approach
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-brand-surface/55 p-5 sm:p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-yellow">
                  Concept Deliverables
                </h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-white/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs leading-relaxed text-brand-muted">
                Note: This entry is a curated demonstration concept illustrating
                design direction, structure, and conversion strategy—not a
                commissioned client project or verified case study.
              </p>
            </div>

            {/* Footer CTA */}
            <div className="sticky bottom-0 border-t border-white/10 bg-brand-dark/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <button
                type="button"
                onClick={() => onEnquireSimilar(project)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3.5 text-sm font-semibold text-brand-bg transition-colors hover:bg-[#ffe055]"
              >
                Discuss a Similar Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
