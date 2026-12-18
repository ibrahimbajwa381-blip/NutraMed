"use client";

import { useAdmin } from "@/components/admin/store";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { AdminPageHeader } from "@/components/admin/ui";
import type { Testimonial } from "@/lib/content";

// FR-29. The Home page shows this section only when at least one is visible (FR-09).
export default function TestimonialsAdmin() {
  const { state, update } = useAdmin();
  return (
    <>
      <AdminPageHeader title="Testimonials" text="Add real testimonials with permission from the person. The section stays hidden on the website until one is shown." />
      <CollectionManager<Testimonial>
        noun="Testimonial"
        items={state.testimonials}
        onChange={(items) => update("testimonials", () => items)}
        summary={(t) => ({ title: t.name, subtitle: t.text.en, image: t.photoUrl })}
        newItem={() => ({ id: crypto.randomUUID(), name: "", text: { en: "", ur: "" }, photoUrl: "", visible: true })}
        fields={[
          { path: "name", label: "Name", required: true },
          { path: "photoUrl", label: "Photo", type: "image" },
          { path: "text.en", label: "Testimonial (English)", type: "textarea", required: true },
          { path: "text.ur", label: "Testimonial (Urdu)", type: "textarea", dir: "rtl", required: true },
        ]}
      />
    </>
  );
}
