import type { Metadata, Viewport } from "next";
import { Anton, Kantumruy_Pro, Koulen, Work_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { InkCanvas } from "@/components/ink/ink-canvas";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/layout/motion-provider";
import { ThemeScript } from "@/components/layout/theme-script";
import { site, siteUrl } from "@/data/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import "../globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans" });
// Anton and Work Sans have no Khmer. These load only when Khmer text is on the page.
const koulen = Koulen({ weight: "400", subsets: ["khmer"], variable: "--font-koulen", preload: false });
const kantumruy = Kantumruy_Pro({ subsets: ["khmer"], variable: "--font-kantumruy", preload: false });

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <html
      lang={locale}
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anton.variable} ${workSans.variable} ${koulen.variable} ${kantumruy.variable}`}
    >
      <head>
        <ThemeScript />
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
      </head>
      <body id="top">
        <InkCanvas />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-black focus:px-5 focus:py-3 focus:font-semibold focus:text-white">{dict.nav.skip}</a>
        <MotionProvider>
          <Header locale={locale} labels={dict.nav} />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer locale={locale} dict={dict} />
        </MotionProvider>
      </body>
    </html>
  );
}
