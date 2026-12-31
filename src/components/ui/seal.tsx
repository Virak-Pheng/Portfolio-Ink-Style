import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/** The red name stamp. */
export function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={cn("block", className)}>
      <path d="M5 9 38 4 79 8 115 5 116 41 113 82 117 114 76 116 40 113 4 117 7 78 3 42Z" fill="var(--ink-red)" />
      <text x="60" y="86" fontSize="70" fill="#fff" textAnchor="middle" className="font-display">{site.initials}</text>
    </svg>
  );
}
