import { Fact, FactList } from "@/components/ui/fact";
import { Reveal } from "@/components/ui/reveal";
import { experience } from "@/data/experience";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { resolve, resolveList } from "@/lib/content";

export function Experience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const labels = dict.experience;
  return (
    <section id="experience" data-ink className="block-ink flex min-h-[110svh] flex-col justify-center py-28">
      <Reveal className="d"><h2 className="display type-1">{labels.title}</h2></Reveal>
      <ol className="mt-12 grid gap-16">
        {experience.map((job) => (
          <li key={job.id} className="grid grid-cols-[14px_minmax(0,1fr)] gap-6 md:gap-10">
            <div className="brush-stem" />
            <Reveal className="d grid gap-x-12 gap-y-7 md:grid-cols-2">
              <div>
                <h3 className="display type-3">{job.position[locale]}</h3>
                <p className="lead mt-4"><Fact value={resolve(job.company, locale)} prefix={dict.todoPrefix} /></p>
                <p className="mt-2">{job.employmentType[locale]}</p>
                <p className="mt-1"><Fact value={resolve(job.period, locale)} prefix={dict.todoPrefix} /></p>
              </div>
              <dl className="grid content-start gap-5">
                {([["responsibilities", job.responsibilities], ["technologies", job.technologies], ["achievements", job.achievements]] as const).map(([key, value]) => (
                  <div key={key}>
                    <dt className="font-bold">{labels[key]}</dt>
                    <dd><FactList items={resolveList(value, locale)} prefix={dict.todoPrefix} /></dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
