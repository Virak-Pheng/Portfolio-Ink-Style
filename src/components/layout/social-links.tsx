import { Fact } from "@/components/ui/fact";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

const profiles = [
  { name: "GitHub", href: site.github, optional: false },
  { name: "LinkedIn", href: site.linkedin, optional: false },
  { name: "Telegram", href: site.telegram, optional: true },
];

/** Profile links. A required one without an address shows as a placeholder. */
export function SocialLinks({ dict, className }: { dict: Dictionary; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-7 gap-y-1", className)}>
      {profiles.filter((profile) => profile.href || !profile.optional).map(({ name, href }) => (
        <li key={name} className="flex min-h-11 items-center">
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className="link flex min-h-11 items-center font-semibold">{name}</a>
          ) : (
            <Fact value={{ text: name, pending: true }} prefix={dict.todoPrefix} />
          )}
        </li>
      ))}
    </ul>
  );
}
