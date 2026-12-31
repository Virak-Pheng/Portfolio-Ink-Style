"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function NotFoundView({ text }: { text: Record<Locale, Dictionary["notFound"]> }) {
  const param = String(useParams().locale);
  const locale = isLocale(param) ? param : defaultLocale;
  const labels = text[locale];
  return (
    <section data-ink className="block-ink grid min-h-svh content-center justify-items-center pt-20 text-center">
      <div className="d">
        <p aria-hidden="true" className="display text-[clamp(160px,34vw,520px)]">404</p>
        <h1 className="display type-3 mt-4">{labels.title}</h1>
        <p className="mx-auto mt-3 max-w-[30em]">{labels.lead}</p>
        <Button asChild className="mt-7"><Link href={`/${locale}`}>{labels.home}</Link></Button>
      </div>
    </section>
  );
}
