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
    <article className="group grid items-center gap-8 border-t border-black/10 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-14">
      {/* Visual preview */}
      <div className={cn("lg:col-span-7", reversed && "lg:order-2")}>
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Open concept case study for ${project.title}`}
          className="block w-full text-left transition-transform duration-300 group-hover:-translate-y-1 focus-visible:rounded-2xl"
        >
          <ProjectMockup type={project.mockupType} title={project.title} />
        </button>
      </div>

      {/* Editorial metadata */}
      <div className={cn("lg:col-span-5", reversed && "lg:order-1")}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs tracking-[0.18em] text-brand-gold-deep">
            {project.index}
          </span>
          <span className="rounded-sm border border-brand-gold/50 bg-brand-cream px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-gold-deep">
            {project.statusLabel}
          </span>
        </div>

        <h3 className="mt-4 font-serif text-3xl font-semibold tracking-[-0.015em] text-brand-ink sm:text-4xl">
          {project.title}
        </h3>

        <p className="mt-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-brand-ink-muted">
          {project.industry}
        </p>

        <p className="mt-4 font-sans text-sm leading-relaxed text-brand-ink-muted sm:text-[0.95rem]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="rounded-sm border border-black/10 bg-brand-cream/70 px-3 py-1 font-sans text-xs text-brand-ink"
            >
              {service}
            </span>
          ))}
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-2 rounded-sm border border-brand-dark px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-ink transition-colors hover:bg-brand-dark hover:text-brand-light"
          >
            View Project
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
