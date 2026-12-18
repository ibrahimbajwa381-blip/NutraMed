/*
 * One-time: copies the built-in content (src/lib/content.ts, src/lib/site.ts) into MongoDB, so the admin
 * opens with what the site shows today. Skips any collection that already has items: safe to re-run.
 *   node --env-file=.env scripts/seed.ts
 */
import { galleryCategories, galleryItems, milestones, news, studentWork, testimonials, videos } from "../src/lib/content.ts";
import { settings } from "../src/lib/site.ts";
import { count, save, type Item } from "../src/lib/db.ts";

const seed: Record<string, unknown[]> = {
  gallery: galleryItems, categories: galleryCategories, videos, testimonials, milestones, studentWork, news,
  settings: [{ ...settings, id: "site" }],
};

for (const [collection, items] of Object.entries(seed)) {
  if (await count(collection)) { console.log(`${collection}: already has data, skipped`); continue; }
  await save(collection, items as Item[]);
  console.log(`${collection}: ${items.length} added`);
}
process.exit(0); // close the MongoDB connection pool
