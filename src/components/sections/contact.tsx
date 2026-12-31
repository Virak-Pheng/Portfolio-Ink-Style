import { SocialLinks } from "@/components/layout/social-links";
import { Fact } from "@/components/ui/fact";
import { Reveal } from "@/components/ui/reveal";
import { Seal } from "@/components/ui/seal";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";

export function Contact({ dict }: { dict: Dictionary }) {
  const labels = dict.contact;
  return (
    <section id="contact" data-ink className="block-ink flex min-h-svh flex-col justify-center py-28">
      <Seal className="absolute top-[12vh] right-[max(6vw,20px)] w-[clamp(72px,10vw,150px)] -rotate-7" />
      <Reveal className="d text-center">
        <h2 className="display type-1">{labels.title}</h2>
        <p className="mx-auto mt-5 max-w-[28em]">{labels.lead}</p>
      </Reveal>
      <div className="mx-auto mt-12 grid w-full max-w-6xl gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ContactForm labels={labels.form} />
        <div className="d grid content-start gap-4">
          <h3 className="font-bold">{labels.email}</h3>
          {site.email ? (
            <>
              <a href={`mailto:${site.email}`} className="link font-display text-[clamp(26px,2.6vw,40px)] leading-tight wrap-anywhere">{site.email}</a>
              <div><CopyEmail email={site.email} labels={labels} /></div>
            </>
          ) : (
            <p className="lead"><Fact value={{ text: labels.emailPending, pending: true }} prefix={dict.todoPrefix} /></p>
          )}
          <SocialLinks dict={dict} className="mt-2 flex-col" />
        </div>
      </div>
    </section>
  );
}
