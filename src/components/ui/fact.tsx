import type { Resolved } from "@/types/content";
import { cn } from "@/lib/utils";

/** Shows a confirmed value, or a clearly marked placeholder for one still to be added. */
export function Fact({ value, prefix, className }: { value: Resolved; prefix: string; className?: string }) {
  if (!value.pending) return <span className={className}>{value.text}</span>;
  return <span className={cn("todo", className)}>[{prefix}: {value.text}]</span>;
}

export function FactList({ items, prefix }: { items: Resolved[]; prefix: string }) {
  if (items.length === 1) return <Fact value={items[0]} prefix={prefix} />;
  return (
    <ul className="grid list-['—__'] gap-1.5 pl-7">
      {items.map((item) => (
        <li key={item.text}><Fact value={item} prefix={prefix} /></li>
      ))}
    </ul>
  );
}
