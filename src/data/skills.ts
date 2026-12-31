import type { SkillGroup } from "@/types/content";

export const skills: SkillGroup[] = [
  {
    id: "frontend",
    title: { en: "Frontend", km: "ផ្នែកខាងមុខ" },
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  { id: "mobile", title: { en: "Mobile", km: "ទូរស័ព្ទ" }, items: ["React Native", "Expo"] },
  {
    id: "styling",
    title: { en: "Styling", km: "រចនាបថ" },
    items: ["Tailwind CSS", "CSS Modules", "React Native StyleSheet"],
  },
  {
    id: "design",
    title: { en: "UI/UX design", km: "រចនា UI/UX" },
    items: ["Figma", "Wireframing", "Prototyping", "Responsive Design", "Design Systems"],
  },
  {
    id: "tools",
    title: { en: "Tools", km: "ឧបករណ៍" },
    items: ["Git", "GitHub", "VS Code", "REST APIs", "i18next"],
  },
];
