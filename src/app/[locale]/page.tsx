import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { toProjectCard } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = `${site.name} | ${site.roles[locale].join(", ")}`;
  return { ...pageMetadata(locale, "", title, site.description[locale]), title: { absolute: title } };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <>
      <Hero locale={locale} dict={dict} />
      <About dict={dict} />
      <Skills locale={locale} dict={dict} />
      <ProjectShowcase
        projects={projects.map((project) => toProjectCard(project, locale))}
        labels={dict.projects}
        todoPrefix={dict.todoPrefix}
      />
      <Experience locale={locale} dict={dict} />
      <Education locale={locale} dict={dict} />
      <Contact dict={dict} />
    </>
  );
}
