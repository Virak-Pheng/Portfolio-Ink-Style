export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];

const KEY = "theme";
const EVENT = "themechange";

/** Runs before first paint, so a returning visitor never sees the wrong theme flash. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

/** This visit's choice, kept in memory in case storage is blocked. */
let chosen: Theme | null = null;

function preferredTheme(): Theme {
  if (chosen) return chosen;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage is blocked, so fall through to the system setting.
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

/** Puts the preferred theme back after React has rebuilt <html>, as a language switch does. */
export function restoreTheme() {
  const theme = preferredTheme();
  if (theme === readTheme()) return;
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(EVENT));
}

export function setTheme(theme: Theme) {
  chosen = theme;
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage is blocked; the theme still applies to this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeTheme(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}
