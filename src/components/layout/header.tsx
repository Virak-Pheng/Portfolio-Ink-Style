"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Seal } from "@/components/ui/seal";
import { site } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { sectionIds, type NavLabels, type SectionId } from "./navigation";
import { ThemeToggle } from "./theme-toggle";

export function Header({ locale, labels }: { locale: Locale; labels: NavLabels }) {
  const active = useActiveSection(sectionIds, usePathname()) as SectionId | null;
  const scrolled = useScrolled();
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 flex min-h-16 items-center gap-4 px-(--gutter)",
        // Clear over the page's own tone at the top, then a strip of ink with a torn edge.
        scrolled
          ? "bg-black pb-1 text-white [clip-path:polygon(0_0,100%_0,100%_93%,83%_100%,61%_94%,38%_99%,17%_93%,0_98%)]"
          : "text-ink",
      )}
    >
      <Link href={`/${locale}#home`} className="mr-auto flex min-h-11 items-center gap-3 font-semibold">
        <Seal className="w-10 -rotate-6" />
        <span lang="en" className="max-sm:sr-only">{site.name}</span>
      </Link>
      <nav aria-label={labels.label} className="hidden gap-[clamp(12px,1.7vw,28px)] lg:flex">
        {sectionIds.map((id) => (
          <Link
            key={id}
            href={`/${locale}#${id}`}
            aria-current={active === id ? "location" : undefined}
            className="relative flex min-h-11 items-center text-[17px] font-semibold hover:underline hover:decoration-3 hover:underline-offset-6 aria-[current]:no-underline aria-[current]:after:absolute aria-[current]:after:inset-x-0 aria-[current]:after:bottom-0.5 aria-[current]:after:h-1.5 aria-[current]:after:bg-red aria-[current]:after:[clip-path:polygon(0_40%,12%_10%,64%_0,100%_45%,60%_70%,33%_100%)]"
          >
            {labels[id]}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-1 lg:ml-2">
        <LanguageSwitcher locale={locale} className="px-2 text-[17px]" />
        <ThemeToggle toDark={labels.toDark} toLight={labels.toLight} />
        <MobileNav locale={locale} labels={labels} active={active} />
      </div>
    </header>
  );
}
