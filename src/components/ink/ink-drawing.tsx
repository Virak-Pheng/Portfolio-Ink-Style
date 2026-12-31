"use client";

import { useEffect, useId, useRef } from "react";
import type { DrawingName } from "@/lib/ink/drawings";
import { ribbon } from "@/lib/ink/wind";
import { cn } from "@/lib/utils";

/**
 * A brush drawing that paints itself when it comes into view.
 *
 * The markup is generated in the browser, not on the server: each drawing is a few hundred
 * kilobytes of path data but only a few lines of code, and it is purely decorative.
 */
export function InkDrawing({ name, className }: { name: DrawingName; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let cancelled = false;
    let frame = 0;
    let visible = false;

    const animateScarf = () => {
      const [long, short] = element.querySelectorAll("[data-scarf]");
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
      const draw = (ms: number) => {
        const t = calm.matches ? 1.2 : ms / 1000;
        long.setAttribute("d", ribbon(t, 34, -196, 640, 23, 0, -40));
        short.setAttribute("d", ribbon(t * 0.93, 30, -184, 430, 17, 1.9, 70));
      };
      const tick = (ms: number) => {
        frame = requestAnimationFrame(tick);
        if (visible && !calm.matches) draw(ms);
      };
      draw(1200);
      frame = requestAnimationFrame(tick);
    };

    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      const { renderDrawing } = await import("@/lib/ink/drawings");
      if (cancelled) return;
      element.innerHTML = renderDrawing(name, `ink${id.replace(/\W/g, "")}-`);
      if (name === "wanderer") animateScarf();
      inView.observe(element);
    }, { rootMargin: "400px" });

    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (entry.intersectionRatio >= 0.25) element.classList.add("go");
    }, { threshold: [0, 0.25] });

    near.observe(element);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      near.disconnect();
      inView.disconnect();
    };
  }, [name, id]);

  return <div ref={ref} aria-hidden="true" className={cn("art", className)} />;
}
