import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionIds } from "./navigation";
import { SocialLinks } from "./social-links";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="d relative px-(--gutter) pt-6 pb-5 text-base">
      <div className="brush-line mb-5" />
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
        <nav aria-label={dict.footer.label}>
          <ul className="flex flex-wrap gap-x-6">
            {sectionIds.map((id) => (
              <li key={id}>
                <Link href={`/${locale}#${id}`} className="flex min-h-11 items-center hover:underline hover:decoration-2 hover:underline-offset-4">{dict.nav[id]}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks dict={dict} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10">
        <p>© {new Date().getFullYear()} {site.name}. {dict.footer.rights}</p>
        <a href="#top" className="link flex min-h-11 items-center gap-2 font-semibold">{dict.footer.backToTop}<ArrowUp aria-hidden className="size-4" /></a>
      </div>
    </footer>
  );
}
