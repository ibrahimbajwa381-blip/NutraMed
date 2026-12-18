"use client";

import { useAdmin } from "@/components/admin/store";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { AdminPageHeader } from "@/components/admin/ui";
import type { Milestone } from "@/lib/content";

const kinds = ["start", "certification", "achievement", "award", "media", "future"].map((k) => ({ value: k, label: k[0].toUpperCase() + k.slice(1) }));

// FR-30: year, title and description in both languages, photo.
export default function JourneyAdmin() {
  const { state, update } = useAdmin();
  return (
    <>
      <AdminPageHeader title="Journey milestones" text="The milestones timeline on the Founder & Leadership page, shown in this order." />
      <CollectionManager<Milestone>
        noun="Milestone"
        items={state.milestones}
        onChange={(items) => update("milestones", () => items)}
        filter={{ label: "Types", path: "kind", options: kinds }}
        summary={(m) => ({ title: m.title.en, subtitle: `${m.year === "—" ? "Year not set" : m.year} · ${m.kind}`, image: m.imageUrl })}
        newItem={() => ({ id: crypto.randomUUID(), year: "", kind: "achievement", title: { en: "", ur: "" }, description: { en: "", ur: "" }, imageUrl: "" })}
        fields={[
          { path: "year", label: "Year", required: true, validate: (v) => (/^(19|20)\d{2}$/.test(v) || v === "—" ? undefined : "Enter a 4-digit year, e.g. 2015.") },
          { path: "kind", label: "Type", type: "select", options: kinds },
          { path: "title.en", label: "Title (English)", required: true },
          { path: "title.ur", label: "Title (Urdu)", dir: "rtl", required: true },
          { path: "description.en", label: "Description (English)", type: "textarea" },
          { path: "description.ur", label: "Description (Urdu)", type: "textarea", dir: "rtl" },
          { path: "imageUrl", label: "Photo", type: "image" },
        ]}
      />
    </>
  );
}
