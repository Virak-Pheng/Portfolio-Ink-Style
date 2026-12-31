import type { Dictionary } from "@/i18n/dictionaries";

export const sectionIds = ["home", "about", "skills", "projects", "experience", "education", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];
export type NavLabels = Dictionary["nav"];
