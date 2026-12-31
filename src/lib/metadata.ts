import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { site } from "@/data/site";

/** Canonical, language alternates and social tags for one page. `path` starts with "/" or is empty. */
export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: `/${locale}${path}`,
      locale: locale === "km" ? "km_KH" : "en_US",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
