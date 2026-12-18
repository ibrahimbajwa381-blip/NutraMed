import type { MetadataRoute } from "next";
import { localePath, locales } from "@/lib/i18n";
import { legalKeys, navKeys, siteUrl } from "@/lib/site";
import { departments } from "@/lib/institution";

// Every public page in both languages, with hreflang alternates.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navKeys.map(([p]) => p), "/about/founder", ...departments.map((d) => `/departments/${d.slug}`), ...legalKeys.map(([p]) => p)];
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${siteUrl}${localePath(l, p)}`,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${siteUrl}${localePath(x, p)}`])) },
    })),
  );
}
