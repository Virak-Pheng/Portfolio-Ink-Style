import type { Locale, Localized } from "@/i18n/config";
import type { Maybe, Project, ProjectCardView, Resolved, Todo } from "@/types/content";

/** Marks a fact as unconfirmed. Replace the whole call with the real value. */
export const todo = (en: string, km: string): Todo => ({ todo: { en, km } });

export const isTodo = (value: unknown): value is Todo =>
  typeof value === "object" && value !== null && "todo" in value;

export function resolve(value: Maybe<Localized>, locale: Locale): Resolved {
  return isTodo(value)
    ? { text: value.todo[locale], pending: true }
    : { text: value[locale], pending: false };
}

export function resolveList(value: Maybe<(Localized | string)[]>, locale: Locale): Resolved[] {
  if (isTodo(value)) return [{ text: value.todo[locale], pending: true }];
  return value.map((item) => ({
    text: typeof item === "string" ? item : item[locale],
    pending: false,
  }));
}

export function toProjectCard(project: Project, locale: Locale): ProjectCardView {
  return {
    slug: project.slug,
    href: `/${locale}/projects/${project.slug}`,
    category: project.category,
    drawing: project.drawing,
    title: project.title[locale],
    summary: project.summary[locale],
    status: resolve(project.status, locale),
    features: project.features.map((feature) => feature[locale]),
    technologies: project.technologies,
    links: project.links,
  };
}
