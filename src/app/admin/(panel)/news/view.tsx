"use client";

import { useAdmin } from "@/components/admin/store";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { AdminPageHeader } from "@/components/admin/ui";
import type { NewsItem } from "@/lib/content";

const KINDS: { value: NewsItem["kind"]; label: string }[] = [
  { value: "announcement", label: "Announcement" },
  { value: "conference", label: "Conference / seminar" },
  { value: "workshop", label: "Workshop / training" },
  { value: "awareness", label: "Health awareness" },
  { value: "research", label: "Research update" },
  { value: "achievement", label: "Publication / achievement" },
];

// Brief, Part 7 page 10: staff publish announcements without a developer. Newest first; the first three show on the home page.
export default function NewsAdmin() {
  const { state, update } = useAdmin();
  return (
    <>
      <AdminPageHeader title="News & Events" text="Announcements, conferences, workshops and achievements, newest first. The first three also appear on the home page. Only publish real, confirmed events." />
      <CollectionManager<NewsItem>
        noun="News item"
        items={state.news}
        onChange={(items) => update("news", () => items)}
        summary={(n) => ({ title: n.title.en || "Untitled", subtitle: `${n.date} · ${KINDS.find((k) => k.value === n.kind)?.label ?? n.kind}` })}
        newItem={() => ({ id: crypto.randomUUID(), date: new Date().toLocaleDateString("en-CA"), kind: "announcement", title: { en: "", ur: "" }, text: { en: "", ur: "" }, imageUrl: "", visible: true })}
        fields={[
          { path: "date", label: "Date", required: true, hint: "YYYY-MM-DD, or just the year (YYYY) if the day is not confirmed", validate: (v) => (/^\d{4}(-\d{2}-\d{2})?$/.test(v) ? undefined : "Use YYYY-MM-DD or YYYY.") },
          { path: "kind", label: "Type", type: "select", options: KINDS },
          { path: "title.en", label: "Title (English)", required: true },
          { path: "title.ur", label: "Title (Urdu)", dir: "rtl", required: true },
          { path: "text.en", label: "Text (English)", type: "textarea", required: true },
          { path: "text.ur", label: "Text (Urdu)", type: "textarea", dir: "rtl", required: true },
          { path: "imageUrl", label: "Photo", type: "image" },
        ]}
      />
    </>
  );
}
