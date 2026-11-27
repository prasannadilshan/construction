"use client";

import { useState } from "react";
import type { ProjectCategory, ProjectItem } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

const filters: ("All Projects" | ProjectCategory)[] = [
  "All Projects",
  "Residential",
  "Commercial",
  "Industrial",
  "Renovation",
];

interface ProjectFilterGridProps {
  projects: ProjectItem[];
}

export function ProjectFilterGrid({ projects }: ProjectFilterGridProps) {
  const [activeFilter, setActiveFilter] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div>
      {/* Filter Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#CBD5E1]"
        role="region"
        aria-label="Project Category Filters"
      >
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isSelected}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.15em] font-semibold transition-colors border ${
                  isSelected
                    ? "bg-[#1D4ED8] text-white border-[#1D4ED8]"
                    : "bg-white text-black border-[#CBD5E1] hover:border-black"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <p className="text-xs uppercase tracking-[0.16em] text-[#475569]">
          Showing {filteredProjects.length} of {projects.length} Sample Projects
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {filteredProjects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} priority={idx < 2} />
        ))}
      </div>
    </div>
  );
}
