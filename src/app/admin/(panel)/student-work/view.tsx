"use client";

import { useAdmin } from "@/components/admin/store";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { AdminPageHeader } from "@/components/admin/ui";
import type { StudentWork } from "@/lib/content";

const kinds = ["class", "practical", "workshop", "achievement"].map((k) => ({ value: k, label: k[0].toUpperCase() + k.slice(1) }));

// FR-31: photos with short descriptions. Photos only — no products.
export default function StudentWorkAdmin() {
  const { state, update } = useAdmin();
  return (
    <>
      <AdminPageHeader title="Student work" text="Photos and short descriptions shown under Training in practice on the Academy of Tibb page." />
      <CollectionManager<StudentWork>
        layout="grid"
        noun="Photo"
        items={state.studentWork}
        onChange={(items) => update("studentWork", () => items)}
        filter={{ label: "Types", path: "kind", options: kinds }}
        summary={(s) => ({ title: s.description.en, subtitle: s.kind, image: s.imageUrl })}
        newItem={() => ({ id: crypto.randomUUID(), imageUrl: "", kind: "class", description: { en: "", ur: "" }, visible: true })}
        bulkUpload={(files) => files.map((f) => ({ id: crypto.randomUUID(), imageUrl: f.url, kind: "class" as const, description: { en: f.name, ur: "" }, visible: true }))}
        fields={[
          { path: "imageUrl", label: "Photo", type: "image", required: true },
          { path: "kind", label: "Type", type: "select", options: kinds },
          { path: "description.en", label: "Description (English)", required: true },
          { path: "description.ur", label: "Description (Urdu)", dir: "rtl", required: true },
        ]}
      />
    </>
  );
}
