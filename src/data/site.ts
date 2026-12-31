import type { Localized } from "@/i18n/config";

export const site = {
  name: "Virak Pheng",
  initials: "VP",
  roles: {
    en: ["Web Developer", "Mobile Application Developer", "UI/UX Designer"],
    km: ["អ្នកអភិវឌ្ឍវេបសាយ", "អ្នកអភិវឌ្ឍកម្មវិធីទូរស័ព្ទ", "អ្នករចនា UI/UX"],
  },
  description: {
    en: "Portfolio of Virak Pheng: web developer, mobile application developer and UI/UX designer working in the React ecosystem.",
    km: "ស្នាដៃរបស់ Virak Pheng៖ អ្នកអភិវឌ្ឍវេបសាយ កម្មវិធីទូរស័ព្ទ និងអ្នករចនា UI/UX ដែលប្រើប្រាស់បច្ចេកវិទ្យា React។",
  } satisfies Localized,

  /** `null` shows a placeholder. Telegram is optional, so `null` hides it. */
  email: null as string | null,
  github: "https://github.com/Virak-Pheng" as string | null,
  linkedin: null as string | null,
  telegram: null as string | null,

  /** Set this only once it is confirmed, e.g. { en: "Open to work", km: "..." }. */
  availability: null as Localized | null,

  /** Paths inside /public. Each one appears on the site once the file exists. */
  cv: "/resume/virak-pheng-cv.pdf",
  portrait: "/profile/virak-pheng.jpg",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
