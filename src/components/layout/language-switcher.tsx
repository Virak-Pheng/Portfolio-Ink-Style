"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCookie, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

const other = {
  en: { locale: "km", label: "ខ្មែរ" },
  km: { locale: "en", label: "English" },
} as const satisfies Record<Locale, { locale: Locale; label: string }>;

/** Opens the same page in the other language and remembers the choice. */
export function LanguageSwitcher({ locale, className }: { locale: Locale; className?: string }) {
  const target = other[locale];
  const path = usePathname().replace(/^\/[^/]+/, `/${target.locale}`);
  return (
    <Link
      href={path}
      hrefLang={target.locale}
      lang={target.locale}
      scroll={false}
      onClick={() => {
        document.cookie = `${localeCookie}=${target.locale}; path=/; max-age=31536000; samesite=lax`;
      }}
      className={cn("flex min-h-11 items-center font-semibold hover:underline hover:decoration-3 hover:underline-offset-6", className)}
    >
      {target.label}
    </Link>
  );
}
