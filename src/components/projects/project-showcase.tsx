"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ProjectCardView, ProjectCategory } from "@/types/content";
import { ProjectBlock } from "./project-block";

type Filter = ProjectCategory | "all";
const filters: Filter[] = ["all", "web", "mobile", "design"];

export function ProjectShowcase({ projects, labels, todoPrefix }: { projects: ProjectCardView[]; labels: Dictionary["projects"]; todoPrefix: string }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((project) => filter === "all" || project.category === filter);

  return (
    <section id="projects">
      <div data-ink className="block-ink flex min-h-[70svh] flex-col justify-center pt-28 pb-10">
        <div className="d">
          <h2 className="display type-1">{labels.title}</h2>
          <p className="lead mt-4">{labels.lead}</p>
          <div role="group" aria-label={labels.filterLabel} className="mt-7 flex flex-wrap gap-x-8 gap-y-2">
            {filters.map((option) => {
              const count = option === "all" ? projects.length : projects.filter((project) => project.category === option).length;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                  className="display type-3 relative flex min-h-14 items-center gap-2 pb-2"
                >
                  {option === "all" ? labels.all : labels.categories[option]}
                  <span className="font-body text-base font-semibold tracking-normal">{count}</span>
                  {filter === option && <motion.span layoutId="filter-stroke" className="brush-line absolute inset-x-0 bottom-0" transition={{ duration: 0.3 }} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      {shown.length ? (
        // Keyed by filter, so the drawings paint themselves again for each selection.
        shown.map((project, i) => <ProjectBlock key={`${filter}-${project.slug}`} project={project} flip={i % 2 === 1} labels={labels} todoPrefix={todoPrefix} />)
      ) : (
        <div data-ink className="block-ink min-h-[50svh] py-24"><p className="d lead">{labels.empty}</p></div>
      )}
    </section>
  );
}
