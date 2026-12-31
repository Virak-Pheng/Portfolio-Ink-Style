"use client";

import { useEffect, useState } from "react";

/** The id of the section crossing the middle of the screen, or null on pages without them. */
export function useActiveSection(ids: readonly string[], pathname: string) {
  const [active, setActive] = useState<{ path: string; id: string } | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive({ path: pathname, id: hit.target.id });
      },
      { rootMargin: "-45% 0px -50%" },
    );
    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids, pathname]);

  return active?.path === pathname ? active.id : null;
}
