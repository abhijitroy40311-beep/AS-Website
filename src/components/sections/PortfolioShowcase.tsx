"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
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
      className="relative border-t border-white/8 bg-[#050e21] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Portfolio"
            title="Selected Digital Experiences."
            description="Original interface concepts illustrating how strategy, typography, SEO structure, and conversion-focused UX come together across industries."
          />
          <p className="max-w-xs rounded-xl border border-brand-yellow/25 bg-brand-yellow/8 px-4 py-2.5 text-xs leading-relaxed text-brand-yellow">
            Demo previews shown below until live client projects and
            screenshots are published.
          </p>
        </div>

        <div className="mt-14 space-y-14 lg:space-y-20">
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
