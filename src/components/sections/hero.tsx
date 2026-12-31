import { Download } from "lucide-react";
import { InkDrawing } from "@/components/ink/ink-drawing";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { publicFileExists } from "@/lib/public-file";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const hasCv = publicFileExists(site.cv);
  return (
    <section id="home" data-ink className="block-ink split split-hero min-h-[112svh] pb-[8vh] max-[820px]:pt-24 max-[820px]:pb-0">
      <div className="txt d">
        <h1 lang="en" className="display type-hero">{site.name.split(" ").map((word) => <span key={word} className="block">{word}</span>)}</h1>
        <p className="mt-5 text-lg font-semibold">{site.roles[locale].join(" / ")}</p>
        <p className="lead mt-3 max-w-[29em]">{dict.hero.lead}</p>
        {site.availability && <p className="mt-3 font-semibold">{site.availability[locale]}</p>}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild><a href="#projects">{dict.hero.viewProjects}</a></Button>
          {hasCv ? (
            <Button asChild variant="plain"><a href={site.cv} download><Download aria-hidden />{dict.hero.downloadCv}</a></Button>
          ) : (
            <Button variant="plain" aria-disabled="true" className="no-underline! opacity-70"><Download aria-hidden />{dict.hero.cvPending}</Button>
          )}
        </div>
        <SocialLinks dict={dict} className="mt-3" />
      </div>
      <InkDrawing name="wanderer" className="aspect-auto h-[min(96vh,980px)] max-[820px]:h-[60vh]" />
    </section>
  );
}
