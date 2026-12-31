import { Reveal } from "@/components/ui/reveal";
import { skills } from "@/data/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Skills({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="skills" data-ink className="block-ink flex min-h-[110svh] flex-col justify-center py-28">
      <Reveal className="d"><h2 className="display type-1">{dict.skills.title}</h2></Reveal>
      <div className="mt-10">
        {skills.map((group) => (
          <Reveal key={group.id} className="d">
            <div className="brush-line" />
            <div className="grid items-baseline gap-x-10 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
              <h3 className="display type-3">{group.title[locale]}</h3>
              <ul lang="en" className="flex flex-wrap gap-x-8 gap-y-1.5 text-[clamp(20px,1.9vw,27px)] font-medium">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
