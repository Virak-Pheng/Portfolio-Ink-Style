import Link from "next/link";
import { InkDrawing } from "@/components/ink/ink-drawing";
import { Button } from "@/components/ui/button";
import { Fact } from "@/components/ui/fact";
import { Reveal } from "@/components/ui/reveal";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";
import type { ProjectCardView } from "@/types/content";
import { ProjectLinks } from "./project-links";

export function ProjectBlock({ project, flip, labels, todoPrefix }: { project: ProjectCardView; flip: boolean; labels: Dictionary["projects"]; todoPrefix: string }) {
  const technologies = project.technologies.length
    ? { text: project.technologies.join(", "), pending: false }
    : { text: labels.techPending, pending: true };
  return (
    <article data-ink className={cn("block-ink split min-h-[125svh] py-24", flip && "split-flip")}>
      <Reveal className="txt d">
        <h3 className="display type-2">{project.title}</h3>
        <p className="lead mt-5 max-w-[29em]">{project.summary}</p>
        <dl className="mt-6 grid max-w-[32em] gap-3.5">
          <div><dt className="font-bold">{labels.features}</dt><dd>{project.features.join(", ")}</dd></div>
          <div><dt className="font-bold">{labels.builtWith}</dt><dd><Fact value={technologies} prefix={todoPrefix} /></dd></div>
          <div><dt className="font-bold">{labels.status}</dt><dd><Fact value={project.status} prefix={todoPrefix} /></dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Button asChild>
            <Link href={project.href}>{labels.readCase}<span className="sr-only">: {project.title}</span></Link>
          </Button>
          <ProjectLinks links={project.links} labels={labels.links} todoPrefix={todoPrefix} />
        </div>
      </Reveal>
      <InkDrawing name={project.drawing} />
    </article>
  );
}
