export const locales = ["en", "km"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeCookie = "locale";

/** A piece of content written in every supported language. */
export type Localized = Record<Locale, string>;

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
