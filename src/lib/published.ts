import { cacheLife, cacheTag } from "next/cache";
import { list, get } from "./db";
import * as builtIn from "./content";
import { settings as builtInSettings, type Settings } from "./site";

/*
 * What the public pages show: the admin's saved content from the database, cached until the admin
 * changes something (the admin routes call revalidateTag(CONTENT_TAG)). If the database can't be
 * reached, the built-in content from content.ts / site.ts is shown and retried within minutes.
 */
export const CONTENT_TAG = "content";

const fallback = {
  gallery: builtIn.galleryItems,
  categories: builtIn.galleryCategories,
  videos: builtIn.videos,
  testimonials: builtIn.testimonials,
  milestones: builtIn.milestones,
  studentWork: builtIn.studentWork,
  news: builtIn.news,
};
type Published = typeof fallback;

/** Visible items of a collection, in the admin's order. */
export async function published<K extends keyof Published>(collection: K): Promise<Published[K]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  try {
    const items = await list(collection);
    cacheLife("max");
    return items.filter((x) => x.visible !== false) as unknown as Published[K];
  } catch (e) {
    console.error(`published(${collection}): using built-in content.`, (e as Error).message);
    cacheLife("minutes");
    return fallback[collection].filter((x) => !("visible" in x) || x.visible) as Published[K];
  }
}

/** Contact details, socials and announcement; fields never saved keep their built-in value. */
export async function siteSettings(): Promise<Settings> {
  "use cache";
  cacheTag(CONTENT_TAG);
  try {
    const saved = await get("settings", "site");
    cacheLife("max");
    return { ...builtInSettings, ...saved, id: undefined } as Settings;
  } catch (e) {
    console.error("siteSettings: using built-in settings.", (e as Error).message);
    cacheLife("minutes");
    return builtInSettings;
  }
}
