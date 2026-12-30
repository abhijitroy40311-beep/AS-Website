"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import { ProjectMockup } from "@/components/sections/ProjectMockups";
import { cn } from "@/lib/cn";

interface ProjectCardProps {
  project: PortfolioProject;
  reversed?: boolean;
  onOpen: (project: PortfolioProject) => void;
}

export function ProjectCard({
  project,
  reversed = false,
  onOpen,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group grid items-center gap-8 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16"
    >
      {/* Visual Preview */}
      <div
        className={cn(
          "lg:col-span-7",
          reversed && "lg:order-2"
        )}
      >
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Open concept case study for ${project.title}`}
          className="block w-full text-left transition-transform duration-300 group-hover:-translate-y-1 focus-visible:rounded-2xl"
        >
          <ProjectMockup type={project.mockupType} title={project.title} />
        </button>
      </div>

      {/* Editorial Metadata */}
      <div
        className={cn(
          "lg:col-span-5",
          reversed && "lg:order-1"
        )}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs tracking-[0.18em] text-brand-cyan">
            {project.index}
          </span>
          <span className="rounded-full border border-brand-yellow/35 bg-brand-yellow/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-yellow">
            {project.statusLabel}
          </span>
        </div>

        <h3 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-[2.1rem]">
          {project.title}
        </h3>

        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted">
          {project.industry}
        </p>

        <p className="mt-5 text-sm leading-relaxed text-brand-muted sm:text-base">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="rounded-full border border-white/12 bg-brand-surface/70 px-3 py-1 text-xs text-white/90"
            >
              {service}
            </span>
          ))}
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/35 bg-brand-surface/80 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-brand-cyan hover:bg-brand-cyan hover:text-brand-bg"
          >
            View Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
