"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fades content in once. Pass the `d` class here rather than to a child: the moving
 * element forms its own stacking context, so it has to be the one that blends.
 */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
