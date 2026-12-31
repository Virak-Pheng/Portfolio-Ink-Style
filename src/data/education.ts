import { todo } from "@/lib/content";
import type { Education } from "@/types/content";

export const education: Education[] = [
  {
    id: "university",
    university: todo("University name", "ឈ្មោះសាកលវិទ្យាល័យ"),
    degree: todo("Degree", "សញ្ញាបត្រ"),
    major: todo("Major", "ជំនាញ"),
    period: todo("Start and graduation year", "ឆ្នាំចូលរៀន និងឆ្នាំបញ្ចប់"),
    standing: { en: "Fourth-year student", km: "និស្សិតឆ្នាំទី៤" },
    gpa: { en: "Above 3.60", km: "លើសពី 3.60" },
    coursework: todo("Relevant coursework", "មុខវិជ្ជាពាក់ព័ន្ធ"),
  },
];
