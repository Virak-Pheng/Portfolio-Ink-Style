import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { InkDrawing } from "@/components/ink/ink-drawing";
import { Fact, FactList } from "@/components/ui/fact";
import { Reveal } from "@/components/ui/reveal";
import { getRelatedProjects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { isTodo, resolve, resolveList } from "@/lib/content";
import type { Project, Resolved } from "@/types/content";
import { ProjectLinks } from "./project-links";

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="d grid gap-x-12 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <h2 className="display type-3">{title}</h2>
      <div className="max-w-[36em]">{children}</div>
    </Reveal>
  );
}

const Block = ({ children }: { children: ReactNode }) => (
  <section data-ink className="block-ink grid min-h-[80svh] content-center gap-16 py-28">{children}</section>
);

export function CaseStudy({ project, locale, dict }: { project: Project; locale: Locale; dict: Dictionary }) {
  const labels = dict.caseStudy;
  const { caseStudy: study } = project;
  const prefix = dict.todoPrefix;
  const technologies: Resolved[] = project.technologies.length
    ? [{ text: project.technologies.join(", "), pending: false }]
    : [{ text: dict.projects.techPending, pending: true }];

  return (
    <article>
      <header data-ink className="block-ink split split-hero min-h-[105svh] pt-24 pb-16">
        <div className="txt d">
          <Link href={`/${locale}#projects`} className="link mb-6 inline-flex min-h-11 items-center gap-2 font-semibold"><ArrowLeft aria-hidden className="size-4.5" />{labels.back}</Link>
          <h1 className="display type-2">{project.title[locale]}</h1>
          <p className="lead mt-5 max-w-[29em]">{project.summary[locale]}</p>
          <dl className="mt-6 grid max-w-[32em] gap-3.5">
            <div><dt className="font-bold">{dict.projects.category}</dt><dd>{dict.projects.categories[project.category]}</dd></div>
            <div><dt className="font-bold">{dict.projects.role}</dt><dd><Fact value={resolve(project.role, locale)} prefix={prefix} /></dd></div>
            <div><dt className="font-bold">{dict.projects.status}</dt><dd><Fact value={resolve(project.status, locale)} prefix={prefix} /></dd></div>
            <div><dt className="font-bold">{dict.projects.builtWith}</dt><dd><FactList items={technologies} prefix={prefix} /></dd></div>
          </dl>
          <div className="mt-5"><ProjectLinks links={project.links} labels={dict.projects.links} todoPrefix={prefix} /></div>
        </div>
        <InkDrawing name={project.drawing} />
      </header>

      <Block>
        <Part title={labels.overview}><p className="lead">{study.overview[locale]}</p></Part>
        <Part title={labels.problem}><Fact value={resolve(study.problem, locale)} prefix={prefix} /></Part>
        <Part title={labels.goals}><FactList items={resolveList(study.goals, locale)} prefix={prefix} /></Part>
      </Block>

      <Block>
        <Part title={labels.responsibilities}><FactList items={resolveList(study.responsibilities, locale)} prefix={prefix} /></Part>
        <Part title={labels.process}><FactList items={resolveList(study.process, locale)} prefix={prefix} /></Part>
        <Part title={labels.features}><FactList items={resolveList(project.features, locale)} prefix={prefix} /></Part>
      </Block>

      <Block>
        <Part title={labels.challenges}>
          {isTodo(study.challenges) ? (
            <Fact value={{ text: study.challenges.todo[locale], pending: true }} prefix={prefix} />
          ) : (
            <div className="grid gap-9">
              {study.challenges.map(({ problem, solution }) => (
                <dl key={problem.en} className="grid gap-3">
                  <div><dt className="font-bold">{labels.challenge}</dt><dd>{problem[locale]}</dd></div>
                  <div><dt className="font-bold">{labels.solution}</dt><dd>{solution[locale]}</dd></div>
                </dl>
              ))}
            </div>
          )}
        </Part>
        <Part title={labels.lessons}><FactList items={resolveList(study.lessons, locale)} prefix={prefix} /></Part>
      </Block>

      <Block>
        <Reveal className="d"><h2 className="display type-3">{labels.screens}</h2></Reveal>
        {project.screenshots.length ? (
          <ul className="grid gap-8 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <li key={shot.src}><Image src={shot.src} alt={shot.alt[locale]} width={shot.width} height={shot.height} sizes="(max-width: 768px) 90vw, 45vw" className="h-auto w-full" /></li>
            ))}
          </ul>
        ) : (
          <div className="d grid min-h-72 place-items-center border-3 border-dashed border-white p-8 text-center">
            <Fact value={{ text: labels.screenPending, pending: true }} prefix={prefix} />
          </div>
        )}
      </Block>

      <Block>
        <Reveal className="d"><h2 className="display type-3">{labels.related}</h2></Reveal>
        <ul className="grid gap-12 md:grid-cols-2">
          {getRelatedProjects(project).map((other) => (
            <li key={other.slug}>
              <InkDrawing name={other.drawing} className="max-w-80" />
              <div className="d mt-5">
                <h3 className="display type-3"><Link href={`/${locale}/projects/${other.slug}`} className="hover:underline">{other.title[locale]}</Link></h3>
                <p className="mt-3 max-w-[29em]">{other.summary[locale]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Block>
    </article>
  );
}
