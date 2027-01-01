import { useState } from "react";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CaseStudyDrawer } from "@/components/sections/CaseStudyDrawer";
import { portfolioProjects, type PortfolioProject } from "@/data/portfolio";
import type { ServiceOption } from "@/data/services";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

interface PortfolioShowcaseProps {
  onChooseService: (value: ServiceOption) => void;
}

export function PortfolioShowcase({ onChooseService }: PortfolioShowcaseProps) {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const { scrollTo } = useSmoothScroll();

  const handleEnquireSimilar = (project: PortfolioProject) => {
    onChooseService(project.relatedService);
    setSelectedProject(null);
    window.setTimeout(() => {
      scrollTo("#contact", -68);
    }, 220);
  };

  return (
    <section
      id="portfolio"
      className="bg-white py-24 text-brand-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-gold-deep">
              <span className="h-[1px] w-7 bg-brand-gold" aria-hidden="true" />
              Featured Projects
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-ink sm:text-5xl">
              Selected Digital Experiences.
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-brand-ink-muted">
              Demonstration concepts illustrating how clear typography, SEO
              architecture, and conversion-focused UX come together across
              industries.
            </p>
          </div>

          <p className="max-w-xs rounded-sm border border-brand-gold/40 bg-brand-cream px-4 py-3 font-sans text-xs leading-relaxed text-brand-ink-muted">
            Demo previews shown below until live client projects and
            screenshots are published.
          </p>
        </div>

        <div className="mt-12 space-y-14 lg:space-y-16">
          {portfolioProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEnquireSimilar={handleEnquireSimilar}
      />
    </section>
  );
}
