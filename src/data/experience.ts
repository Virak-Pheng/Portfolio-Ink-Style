import { todo } from "@/lib/content";
import type { Experience } from "@/types/content";

export const experience: Experience[] = [
  {
    id: "frontend-intern",
    position: { en: "Frontend Developer Intern", km: "កម្មសិក្សាការី Frontend Developer" },
    company: todo("Nano Sound Cambodia", "ណាណូសោន កម្ពុជា"),
    employmentType: { en: "Internship", km: "កម្មសិក្សា" },
    period: todo("Start and end dates", "កាលបរិច្ឆេទចាប់ផ្តើម និងបញ្ចប់"),
    responsibilities: todo("Confirmed responsibilities", "ការទទួលខុសត្រូវដែលបានបញ្ជាក់"),
    technologies: todo("Technologies used", "បច្ចេកវិទ្យាដែលបានប្រើ"),
    achievements: todo("Achievements", "សមិទ្ធផល"),
  },
];
