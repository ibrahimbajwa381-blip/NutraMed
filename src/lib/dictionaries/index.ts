import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "../i18n";
import en from "./en";
import ur from "./ur";

export type { Dict } from "./en";
const dictionaries = { en, ur };

/** Locale + dictionary for the current request, read from the [lang] root param. */
export async function getI18n() {
  const l = await lang();
  if (!isLocale(l)) notFound();
  return { lang: l as Locale, t: dictionaries[l] };
}

export const dictFor = (l: Locale) => dictionaries[l];
