import { todo } from "@/lib/content";
import type { Project } from "@/types/content";

/**
 * To add a project, append an object here. Its card, filter entry, case study page
 * and sitemap entry are all generated from this list.
 */
export const projects: Project[] = [
  {
    slug: "merchant-management-app",
    category: "mobile",
    drawing: "stall",
    title: { en: "Merchant Management App", km: "កម្មវិធីគ្រប់\u2060គ្រងអាជីវករ" },
    summary: {
      en: "A mobile app where merchants run their store: orders, products, stock and settlements.",
      km: "កម្មវិធីទូរស័ព្ទសម្រាប់អាជីវករគ្រប់គ្រងហាង៖ ការបញ្ជាទិញ ផលិតផល ស្តុក និងការទូទាត់។",
    },
    status: todo("Project status", "ស្ថានភាពគម្រោង"),
    role: todo("Your role on this project", "តួនាទីរបស់អ្នកក្នុងគម្រោងនេះ"),
    technologies: ["React Native", "Expo", "TypeScript", "React Native StyleSheet"],
    features: [
      { en: "Dashboard", km: "ផ្ទាំងគ្រប់គ្រង" },
      { en: "Order management", km: "គ្រប់គ្រងការបញ្ជាទិញ" },
      { en: "Settlement", km: "ការទូទាត់" },
      { en: "Product management", km: "គ្រប់គ្រងផលិតផល" },
      { en: "Inventory", km: "ស្តុកទំនិញ" },
      { en: "Notifications", km: "ការជូនដំណឹង" },
      { en: "Store settings", km: "ការកំណត់ហាង" },
    ],
    links: { github: null, demo: null, figma: null },
    screenshots: [],
    caseStudy: {
      overview: {
        en: "A merchant management mobile application, built as an interactive frontend demo. It covers the dashboard, orders, settlement, products, inventory, notifications and store settings.",
        km: "កម្មវិធីទូរស័ព្ទសម្រាប់គ្រប់គ្រងអាជីវកម្ម បង្កើតជាការបង្ហាញ frontend ដែលអាចប្រើអន្តរកម្មបាន។ វាមានផ្ទាំងគ្រប់គ្រង ការបញ្ជាទិញ ការទូទាត់ ផលិតផល ស្តុក ការជូនដំណឹង និងការកំណត់ហាង។",
      },
      problem: todo("The problem this app solves", "បញ្ហាដែលកម្មវិធីនេះដោះស្រាយ"),
      goals: todo("Goals and objectives", "គោលដៅ និងគោលបំណង"),
      responsibilities: todo("Your responsibilities", "ការទទួលខុសត្រូវរបស់អ្នក"),
      process: [
        { en: "Screens implemented in React Native from Figma designs.", km: "បង្កើតអេក្រង់ក្នុង React Native តាមការរចនា Figma។" },
        { en: "Interface built from reusable components.", km: "បង្កើតចំណុចប្រទាក់ពីសមាសភាគដែលអាចប្រើឡើងវិញ។" },
        { en: "Navigation connecting every area of the app.", km: "ការរុករកដែលភ្ជាប់គ្រប់ផ្នែកនៃកម្មវិធី។" },
        { en: "Internationalization built into the interface.", km: "គាំទ្រពហុភាសាក្នុងចំណុចប្រទាក់។" },
      ],
      challenges: todo("Technical challenges and how you solved them", "បញ្ហាបច្ចេកទេស និងដំណោះស្រាយ"),
      lessons: todo("What you learned", "អ្វីដែលអ្នកបានរៀន"),
    },
  },
  // {
  //   // Facts below come from the project's own README and docs.
  //   slug: "mangavault",
  //   category: "web",
  //   drawing: "books",
  //   title: { en: "MangaVault", km: "MangaVault" },
  //   summary: {
  //     en: "A local app that saves manga chapters you are authorized to access and exports them as ZIP, CBZ or PDF.",
  //     km: "កម្មវិធីក្នុងម៉ាស៊ីនសម្រាប់រក្សាទុកជំពូកម៉ាងហ្គាដែលអ្នកមានសិទ្ធិចូលមើល ហើយនាំចេញជា ZIP, CBZ ឬ PDF។",
  //   },
  //   status: { en: "In development, user interface phase", km: "កំពុងអភិវឌ្ឍ ដំណាក់កាលចំណុចប្រទាក់" },
  //   role: todo("Your role on this project", "តួនាទីរបស់អ្នកក្នុងគម្រោងនេះ"),
  //   technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "Fastify", "Prisma", "SQLite", "Zod", "Vitest"],
  //   features: [
  //     { en: "Manga library and dashboard", km: "បណ្ណាល័យម៉ាងហ្គា និងផ្ទាំងគ្រប់គ្រង" },
  //     { en: "Download queue with retry, cancel and resume", km: "ជួរទាញយកដែលអាចព្យាយាមម្តងទៀត បោះបង់ និងបន្ត" },
  //     { en: "Export to CBZ, PDF and ZIP", km: "នាំចេញជា CBZ, PDF និង ZIP" },
  //     { en: "Image validation before anything is stored", km: "ផ្ទៀងផ្ទាត់រូបភាពមុនពេលរក្សាទុក" },
  //   ],
  //   links: { github: "https://github.com/Virak-Pheng/MangaDownloadTool" },
  //   screenshots: [],
  //   caseStudy: {
  //     overview: {
  //       en: "MangaVault is a single-user app that runs on your own computer. It is a modular monolith in a pnpm monorepo: a React frontend, a Fastify API and internal packages for networking, storage, downloads and exports. Its only source today is an offline test fixture; real sources each need approval first.",
  //       km: "MangaVault គឺជាកម្មវិធីសម្រាប់អ្នកប្រើម្នាក់ ដែលដំណើរការលើកុំព្យូទ័ររបស់អ្នក។ វាជា modular monolith ក្នុង pnpm monorepo៖ frontend ដោយ React, API ដោយ Fastify និងកញ្ចប់ខាងក្នុងសម្រាប់បណ្តាញ ការផ្ទុក ការទាញយក និងការនាំចេញ។ បច្ចុប្បន្នប្រភពតែមួយគត់គឺទិន្នន័យសាកល្បងក្រៅបណ្តាញ។",
  //     },
  //     problem: todo("Why you started this project", "ហេតុអ្វីអ្នកចាប់ផ្តើមគម្រោងនេះ"),
  //     goals: [
  //       { en: "Reach only supported, allowlisted sources.", km: "ចូលទៅកាន់តែប្រភពដែលគាំទ្រ និងមានក្នុងបញ្ជីអនុញ្ញាត។" },
  //       { en: "Never bypass DRM, paywalls or sign-in.", km: "មិនរំលង DRM ការបង់ប្រាក់ ឬការចូលគណនីឡើយ។" },
  //       { en: "Prove the full path from download to export on a test source first.", km: "បញ្ជាក់ដំណើរការពេញលេញពីការទាញយកដល់ការនាំចេញលើប្រភពសាកល្បងជាមុន។" },
  //     ],
  //     responsibilities: todo("Your responsibilities", "ការទទួលខុសត្រូវរបស់អ្នក"),
  //     process: [
  //       { en: "Shared schemas and a safe HTTP client came first.", km: "ចាប់ផ្តើមពី schema រួម និង HTTP client ដែលមានសុវត្ថិភាព។" },
  //       { en: "Then source adapters, the API and the database.", km: "បន្ទាប់មក source adapter, API និងមូលដ្ឋានទិន្នន័យ។" },
  //       { en: "Then the download queue, image checks and exports.", km: "បន្ទាប់មក ជួរទាញយក ការពិនិត្យរូបភាព និងការនាំចេញ។" },
  //       { en: "The interface was built last, on a working pipeline.", km: "ចំណុចប្រទាក់ត្រូវបានបង្កើតចុងក្រោយ លើប្រព័ន្ធដែលដំណើរការរួច។" },
  //     ],
  //     challenges: [
  //       {
  //         problem: {
  //           en: "A server that fetches URLs can be tricked into reaching private networks.",
  //           km: "ម៉ាស៊ីនមេដែលទាញយក URL អាចត្រូវបានបោកបញ្ឆោតឱ្យចូលបណ្តាញឯកជន។",
  //         },
  //         solution: {
  //           en: "Every request goes through one client that allows only known hosts, checks each DNS answer and connects to the exact address it checked.",
  //           km: "រាល់សំណើឆ្លងកាត់ client តែមួយ ដែលអនុញ្ញាតតែ host ដែលស្គាល់ ពិនិត្យចម្លើយ DNS នីមួយៗ ហើយភ្ជាប់ទៅអាសយដ្ឋានដែលបានពិនិត្យ។",
  //         },
  //       },
  //       {
  //         problem: { en: "Downloaded files cannot be trusted.", km: "ឯកសារដែលបានទាញយកមិនអាចទុកចិត្តបានទេ។" },
  //         solution: {
  //           en: "Images are checked by type, signature and a full decode. The app generates every file name and path itself.",
  //           km: "រូបភាពត្រូវបានពិនិត្យតាមប្រភេទ signature និងការ decode ពេញលេញ។ កម្មវិធីបង្កើតឈ្មោះ និងទីតាំងឯកសារទាំងអស់ដោយខ្លួនឯង។",
  //         },
  //       },
  //     ],
  //     lessons: todo("What you learned", "អ្វីដែលអ្នកបានរៀន"),
  //   },
  // },
  {
    slug: "ecommerce-website",
    category: "web",
    drawing: "bag",
    title: { en: "E-commerce Website", km: "វេបសាយលក់ទំនិញ" },
    summary: {
      en: "A responsive online shop: browse products, open the details and fill a cart.",
      km: "ហាងអនឡាញដែលសមស្របគ្រប់ទំហំអេក្រង់៖ មើលផលិតផល បើកព័ត៌មានលម្អិត និងដាក់ទំនិញក្នុងកន្ត្រក។",
    },
    status: todo("Candidate project, status to confirm", "គម្រោងបេក្ខភាព រង់ចាំបញ្ជាក់ស្ថានភាព"),
    role: todo("Your role on this project", "តួនាទីរបស់អ្នកក្នុងគម្រោងនេះ"),
    technologies: [],
    features: [
      { en: "Product browsing", km: "ការមើលផលិតផល" },
      { en: "Product details", km: "ព័ត៌មានលម្អិតផលិតផល" },
      { en: "Shopping cart", km: "កន្ត្រកទំនិញ" },
      { en: "Responsive interface", km: "ចំណុចប្រទាក់សមស្របគ្រប់ទំហំ" },
    ],
    links: { github: null, demo: null },
    screenshots: [],
    caseStudy: {
      overview: {
        en: "A planned web application covering product browsing, product details and a shopping cart, with a responsive interface and a modern frontend architecture.",
        km: "កម្មវិធីវេបដែលបានគ្រោងទុក មានការមើលផលិតផល ព័ត៌មានលម្អិត និងកន្ត្រកទំនិញ ជាមួយចំណុចប្រទាក់សមស្របគ្រប់ទំហំ និងស្ថាបត្យកម្ម frontend ទំនើប។",
      },
      problem: todo("The problem this shop solves", "បញ្ហាដែលហាងនេះដោះស្រាយ"),
      goals: todo("Goals and objectives", "គោលដៅ និងគោលបំណង"),
      responsibilities: todo("Your responsibilities", "ការទទួលខុសត្រូវរបស់អ្នក"),
      process: todo("Design and development process", "ដំណើរការរចនា និងអភិវឌ្ឍ"),
      challenges: todo("Technical challenges and how you solved them", "បញ្ហាបច្ចេកទេស និងដំណោះស្រាយ"),
      lessons: todo("What you learned", "អ្វីដែលអ្នកបានរៀន"),
    },
  },
  {
    slug: "ui-ux-design-project",
    category: "design",
    drawing: "nib",
    title: { en: "UI/UX Design Project", km: "គម្រោងរចនា UI/UX" },
    summary: {
      en: "A Figma project shown from first wireframe to working prototype.",
      km: "គម្រោង Figma ដែលបង្ហាញពី wireframe ដំបូងរហូតដល់ prototype។",
    },
    status: todo("Which Figma project to feature", "គម្រោង Figma ដែលត្រូវបង្ហាញ"),
    role: todo("Your role on this project", "តួនាទីរបស់អ្នកក្នុងគម្រោងនេះ"),
    technologies: ["Figma"],
    features: [
      { en: "Wireframes", km: "Wireframe" },
      { en: "User flows", km: "លំហូរអ្នកប្រើ" },
      { en: "High-fidelity screens", km: "អេក្រង់លម្អិតខ្ពស់" },
      { en: "Prototype", km: "Prototype" },
    ],
    links: { figma: null },
    screenshots: [],
    caseStudy: {
      overview: {
        en: "This case study will cover the design overview, wireframes, user flows, high-fidelity screens, prototype and the decisions behind them.",
        km: "ករណីសិក្សានេះនឹងបង្ហាញទិដ្ឋភាពទូទៅនៃការរចនា wireframe លំហូរអ្នកប្រើ អេក្រង់លម្អិត prototype និងការសម្រេចចិត្តក្នុងការរចនា។",
      },
      problem: todo("The problem this design solves", "បញ្ហាដែលការរចនានេះដោះស្រាយ"),
      goals: todo("Goals and objectives", "គោលដៅ និងគោលបំណង"),
      responsibilities: todo("Your responsibilities", "ការទទួលខុសត្រូវរបស់អ្នក"),
      process: todo("Design decisions", "ការសម្រេចចិត្តក្នុងការរចនា"),
      challenges: todo("Design challenges and how you solved them", "បញ្ហាក្នុងការរចនា និងដំណោះស្រាយ"),
      lessons: todo("What you learned", "អ្វីដែលអ្នកបានរៀន"),
    },
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** Same category first, then the rest in order. */
export function getRelatedProjects(project: Project, limit = 2) {
  const others = projects.filter((other) => other.slug !== project.slug);
  const same = others.filter((other) => other.category === project.category);
  return [...same, ...others.filter((other) => !same.includes(other))].slice(0, limit);
}
