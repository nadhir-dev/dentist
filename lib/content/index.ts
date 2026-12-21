import { ar } from "./ar";
import { fr } from "./fr";
import type { Dictionary, Locale } from "./types";

export { clinicContact, imagePaths } from "./shared";
export { FR_NEEDS_REVIEW } from "./fr";
export type * from "./types";

const dictionaries: Record<Locale, Dictionary> = { ar, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function localizedPath(locale: Locale, hash = ""): string {
  const base = locale === "fr" ? "/fr/" : "/";
  if (!hash) {
    return base;
  }
  return `${base}${hash.startsWith("#") ? hash : `#${hash}`}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "ar" ? "fr" : "ar";
}
