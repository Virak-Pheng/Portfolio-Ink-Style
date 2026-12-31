import type { Locale, Localized } from "@/i18n/config";
import type { DrawingName } from "@/lib/ink/drawings";

/** A fact that has not been confirmed yet. It renders as a visible placeholder. */
export type Todo = { todo: Localized };
export type Maybe<T> = T | Todo;

/** Text that is ready to render. `pending` marks a placeholder. */
export type Resolved = { text: string; pending: boolean };

export type ProjectCategory = "mobile" | "web" | "design";

export type ProjectLinkKind = "github" | "demo" | "figma";
/** `null` means the link is still to be added. Leave a kind out if it does not apply. */
export type ProjectLinks = Partial<Record<ProjectLinkKind, string | null>>;

export type Screenshot = { src: string; alt: Localized; width: number; height: number };

export type Challenge = { problem: Localized; solution: Localized };

export type Project = {
  slug: string;
  category: ProjectCategory;
  drawing: DrawingName;
  title: Localized;
  summary: Localized;
  status: Maybe<Localized>;
  role: Maybe<Localized>;
  technologies: string[];
  features: Localized[];
  links: ProjectLinks;
  screenshots: Screenshot[];
  caseStudy: {
    overview: Localized;
    problem: Maybe<Localized>;
    goals: Maybe<Localized[]>;
    responsibilities: Maybe<Localized[]>;
    process: Maybe<Localized[]>;
    challenges: Maybe<Challenge[]>;
    lessons: Maybe<Localized[]>;
  };
};

export type SkillGroup = { id: string; title: Localized; items: string[] };

export type Experience = {
  id: string;
  position: Localized;
  company: Maybe<Localized>;
  employmentType: Localized;
  period: Maybe<Localized>;
  responsibilities: Maybe<Localized[]>;
  technologies: Maybe<string[]>;
  achievements: Maybe<Localized[]>;
};

export type Education = {
  id: string;
  university: Maybe<Localized>;
  degree: Maybe<Localized>;
  major: Maybe<Localized>;
  period: Maybe<Localized>;
  standing: Localized;
  gpa: Localized | null;
  coursework: Maybe<Localized[]>;
};

/** What the client-side project list needs, already in one language. */
export type ProjectCardView = {
  slug: string;
  href: string;
  category: ProjectCategory;
  drawing: DrawingName;
  title: string;
  summary: string;
  status: Resolved;
  features: string[];
  technologies: string[];
  links: ProjectLinks;
};

export type LocaleProps = { locale: Locale };
