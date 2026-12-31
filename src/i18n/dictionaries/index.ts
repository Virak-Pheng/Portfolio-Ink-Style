import type { Locale } from "../config";
import { en, type Dictionary } from "./en";
import { km } from "./km";

const dictionaries: Record<Locale, Dictionary> = { en, km };

/** Call from Server Components and pass clients only the strings they need. */
export const getDictionary = (locale: Locale) => dictionaries[locale];
export type { Dictionary };
