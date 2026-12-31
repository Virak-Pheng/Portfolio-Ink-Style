"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type State = "copy" | "copied" | "copyFailed";

export function CopyEmail({ email, labels }: { email: string; labels: Record<State, string> }) {
  const [state, setState] = useState<State>("copy");
  useEffect(() => {
    if (state === "copy") return;
    const timer = setTimeout(() => setState("copy"), 2000);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <Button
      aria-live="polite"
      onClick={() => navigator.clipboard.writeText(email).then(() => setState("copied"), () => setState("copyFailed"))}
    >
      {labels[state]}
    </Button>
  );
}
