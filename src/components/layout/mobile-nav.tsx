"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./language-switcher";
import { sectionIds, type NavLabels, type SectionId } from "./navigation";

export function MobileNav({ locale, labels, active }: { locale: Locale; labels: NavLabels; active: SectionId | null }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="icon" aria-label={labels.openMenu} className="lg:hidden"><Menu aria-hidden /></Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="menu-panel fixed inset-0 z-50 flex flex-col overflow-y-auto bg-black px-(--gutter) pb-6 text-white"
        >
          <Dialog.Title className="sr-only">{labels.menu}</Dialog.Title>
          <div className="flex min-h-16 items-center justify-end">
            <Dialog.Close asChild>
              <Button variant="icon" aria-label={labels.closeMenu}><X aria-hidden /></Button>
            </Dialog.Close>
          </div>
          <nav aria-label={labels.label} className="my-auto grid gap-1">
            {sectionIds.map((id) => (
              <Link
                key={id}
                href={`/${locale}#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="display flex min-h-12 items-center gap-4 py-1 text-[clamp(34px,8.4svh,60px)] aria-[current]:before:h-[0.7em] aria-[current]:before:w-3 aria-[current]:before:bg-red aria-[current]:before:[clip-path:var(--torn)]"
              >
                {labels[id]}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher locale={locale} className="mt-4 text-xl" />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
