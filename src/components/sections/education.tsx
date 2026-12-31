import { Fact, FactList } from "@/components/ui/fact";
import { Reveal } from "@/components/ui/reveal";
import { education } from "@/data/education";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { resolve, resolveList } from "@/lib/content";

export function Education({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const labels = dict.education;
  return (
    <section id="education" data-ink className="block-ink flex min-h-[110svh] flex-col justify-center py-28">
      <Reveal className="d"><h2 className="display type-1">{labels.title}</h2></Reveal>
      {education.map((school) => (
        <Reveal key={school.id} className="d mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
          <div>
            <h3 className="display type-3">{school.standing[locale]}</h3>
            <p className="lead mt-4"><Fact value={resolve(school.university, locale)} prefix={dict.todoPrefix} /></p>
            {school.gpa && (
              <p className="mt-8"><span className="block font-bold">{labels.gpa}</span><span className="display type-2 block">{school.gpa[locale]}</span></p>
            )}
          </div>
          <dl className="grid content-start gap-5">
            {(["degree", "major", "period"] as const).map((key) => (
              <div key={key}><dt className="font-bold">{labels[key]}</dt><dd><Fact value={resolve(school[key], locale)} prefix={dict.todoPrefix} /></dd></div>
            ))}
            <div><dt className="font-bold">{labels.coursework}</dt><dd><FactList items={resolveList(school.coursework, locale)} prefix={dict.todoPrefix} /></dd></div>
          </dl>
        </Reveal>
      ))}
    </section>
  );
}
