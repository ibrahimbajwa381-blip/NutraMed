import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { isLocale, localePath, locales, type Locale } from "./i18n";
import { dictFor } from "./dictionaries";
import { siteUrl } from "./site";

type PageKey = Exclude<keyof ReturnType<typeof dictFor>["meta"], "siteName" | "tagline" | "notFound">;

/** FR-10: localized title/description, hreflang alternates and Open Graph for each page. */
export function pageMeta(lang: Locale, key: PageKey, path: string, own?: { title: string; description: string }): Metadata {
  const m = dictFor(lang).meta;
  const { title, description } = own ?? m[key];
  return {
    title: key === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: localePath(lang, path),
      languages: { ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])), "x-default": localePath("en", path) },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${localePath(lang, path)}`,
      siteName: m.siteName,
      locale: lang === "ur" ? "ur_PK" : "en_PK",
      type: "website",
    },
  };
}

/** generateMetadata for a page under [lang]; `own` gives a page its own title and description (e.g. one department). */
export async function metaFor(key: PageKey, path: string, own?: (l: Locale) => { title: string; description: string }) {
  const raw = await langParam();
  const l = isLocale(raw) ? raw : "en";
  return pageMeta(l, key, path, own?.(l));
}
