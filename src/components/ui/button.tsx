import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 font-semibold no-underline touch-manipulation aria-disabled:cursor-not-allowed disabled:cursor-not-allowed [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** A torn block of ink. Place it on an element that is, or sits inside, `.d`. */
        ink: "min-h-[52px] bg-white px-7 text-lg text-black [clip-path:var(--torn)] hover:underline hover:decoration-3 hover:underline-offset-6 focus-visible:underline focus-visible:decoration-3 focus-visible:[clip-path:none]",
        plain: "min-h-11 text-lg hover:underline hover:decoration-3 hover:underline-offset-6",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "ink" },
  },
);

export function Button({
  className,
  variant,
  asChild = false,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant }), className)} {...props} />;
}
