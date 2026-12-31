"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { readTheme, setTheme, subscribeTheme, type Theme } from "@/lib/theme";

export function ThemeToggle({ toDark, toLight }: { toDark: string; toLight: string }) {
  const theme = useSyncExternalStore<Theme>(subscribeTheme, readTheme, () => "light");
  const next = theme === "dark" ? "light" : "dark";
  return (
    <Button variant="icon" aria-label={next === "dark" ? toDark : toLight} onClick={() => setTheme(next)}>
      {next === "dark" ? <Moon aria-hidden /> : <Sun aria-hidden />}
    </Button>
  );
}
