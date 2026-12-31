import { ArrowUpRight } from "lucide-react";
import { Fact } from "@/components/ui/fact";
import type { ProjectLinkKind, ProjectLinks as Links } from "@/types/content";

const order: ProjectLinkKind[] = ["github", "demo", "figma"];

export function ProjectLinks({ links, labels, todoPrefix }: { links: Links; labels: Record<ProjectLinkKind, string>; todoPrefix: string }) {
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-1">
      {order.filter((kind) => links[kind] !== undefined).map((kind) => {
        const href = links[kind];
        return (
          <li key={kind} className="flex min-h-11 items-center">
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className="link flex min-h-11 items-center gap-1 font-semibold">{labels[kind]}<ArrowUpRight aria-hidden className="size-4.5" /></a>
            ) : (
              <Fact value={{ text: labels[kind], pending: true }} prefix={todoPrefix} />
            )}
          </li>
        );
      })}
    </ul>
  );
}
