export const locales = ["en", "ur"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LANG_COOKIE = "lang";

export const isLocale = (v: string | undefined): v is Locale => locales.includes(v as Locale);
export const dirOf = (l: Locale) => (l === "ur" ? "rtl" : "ltr");

/** Bilingual value as stored in the SRS data model ({ en, ur }). */
export type L10n = { en: string; ur: string };

/** Swap the locale segment of a path, keeping the rest (FR-01: stay on the same page). */
export function switchLocalePath(pathname: string, to: Locale) {
  const rest = pathname.replace(/^\/(en|ur)(?=\/|$)/, "");
  return localePath(to, rest === "/" ? "" : rest);
}

/** English (default) has no URL prefix: localePath("en", "/about") → /about, localePath("ur", "/about") → /ur/about. */
export const localePath = (l: Locale, path = "") => (l === defaultLocale ? path || "/" : `/${l}${path}`);
