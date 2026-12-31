"use client";

import { useLayoutEffect } from "react";
import { restoreTheme, themeScript } from "@/lib/theme";

/**
 * Sets the theme before the page is painted.
 *
 * On a full page load the inline script does it. When the layout is rebuilt in the browser,
 * inline scripts never run, so the layout effect does it instead. The type changes to
 * text/plain there, which is how Next.js recommends avoiding React's script warning.
 */
export function ThemeScript() {
  useLayoutEffect(restoreTheme, []);
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}
