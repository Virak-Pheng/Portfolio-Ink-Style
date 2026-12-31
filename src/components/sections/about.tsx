import Image from "next/image";
import { InkDrawing } from "@/components/ink/ink-drawing";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { publicFileExists } from "@/lib/public-file";

export function About({ dict }: { dict: Dictionary }) {
  return (
    <section id="about" data-ink className="block-ink split split-flip min-h-[130svh] py-24">
      <Reveal className="txt d">
        <h2 className="display type-2">{dict.about.title}</h2>
        <p className="lead mt-5 max-w-[29em]">{dict.about.lead}</p>
        <dl className="mt-7 grid max-w-[32em] gap-4">
          {dict.about.items.map(({ term, text }) => (
            <div key={term}><dt className="font-bold">{term}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </Reveal>
      {publicFileExists(site.portrait) ? (
        <div className="art aspect-4/5! overflow-hidden [clip-path:var(--torn)]">
          <Image src={site.portrait} alt={dict.about.portraitAlt} fill sizes="(max-width: 820px) 90vw, 50vw" className="object-cover contrast-125 grayscale" />
        </div>
      ) : (
        <InkDrawing name="face" />
      )}
    </section>
  );
}
