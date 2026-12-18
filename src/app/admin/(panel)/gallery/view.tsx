"use client";

import { useState, type FormEvent } from "react";
import { useAdmin } from "@/components/admin/store";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { AdminPageHeader, Card, useConfirm } from "@/components/admin/ui";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import type { GalleryCategory, GalleryItem } from "@/lib/content";

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// FR-26 photos + FR-27 categories.
export default function GalleryAdmin() {
  const { state, update } = useAdmin();
  const cats = state.categories;
  const catOptions = cats.map((c) => ({ value: c.id, label: c.name.en }));

  return (
    <>
      <AdminPageHeader title="Gallery" text="Upload photos, add captions in English and Urdu, choose a category, reorder, show or hide." />
      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <CollectionManager<GalleryItem>
          layout="grid"
          noun="Photo"
          items={state.gallery}
          onChange={(items) => update("gallery", () => items)}
          filter={{ label: "Categories", path: "categoryId", options: catOptions }}
          summary={(g) => ({ title: g.caption.en, subtitle: `${cats.find((c) => c.id === g.categoryId)?.name.en ?? "No category"}${g.caption.ur ? ` · ${g.caption.ur}` : " · Urdu caption missing"}`, image: g.imageUrl })}
          newItem={() => ({ id: crypto.randomUUID(), imageUrl: "", caption: { en: "", ur: "" }, categoryId: cats[0]?.id ?? "", visible: true })}
          bulkUpload={(files) => files.map((f) => ({ id: crypto.randomUUID(), imageUrl: f.url, caption: { en: f.name, ur: "" }, categoryId: cats[0]?.id ?? "", visible: true }))}
          fields={[
            { path: "imageUrl", label: "Photo", type: "image", required: true },
            { path: "caption.en", label: "Caption (English)", required: true },
            { path: "caption.ur", label: "Caption (Urdu)", dir: "rtl", required: true },
            { path: "categoryId", label: "Category", type: "select", options: catOptions },
          ]}
        />
        <Categories cats={cats} usage={(id) => state.gallery.filter((g) => g.categoryId === id).length} onChange={(c) => update("categories", () => c)} />
      </div>
    </>
  );
}

function Categories({ cats, usage, onChange }: { cats: GalleryCategory[]; usage: (id: string) => number; onChange: (c: GalleryCategory[]) => Promise<boolean> }) {
  const { toast } = useAdmin();
  const { confirm, dialog } = useConfirm();
  const [en, setEn] = useState("");
  const [ur, setUr] = useState("");
  const [err, setErr] = useState("");
  const [editing, setEditing] = useState<GalleryCategory | null>(null);

  async function add(e: FormEvent) {
    e.preventDefault();
    if (!en.trim() || !ur.trim()) return setErr("Enter the name in both English and Urdu.");
    if (cats.some((c) => c.slug === slugify(en))) return setErr("A category with this name already exists.");
    setErr("");
    if (!(await onChange([...cats, { id: crypto.randomUUID(), slug: slugify(en), name: { en: en.trim(), ur: ur.trim() } }]))) return;
    setEn(""); setUr("");
    toast("Category added");
  }

  return (
    <Card title="Categories" className="self-start">
      <ul className="mb-5 flex flex-col divide-y divide-sage-line">
        {cats.map((c) =>
          editing?.id === c.id ? (
            <li key={c.id} className="flex flex-col gap-2 py-3">
              <Input aria-label="Name (English)" value={editing.name.en} onChange={(e) => setEditing({ ...editing, name: { ...editing.name, en: e.target.value } })} />
              <Input aria-label="Name (Urdu)" dir="rtl" lang="ur" value={editing.name.ur} onChange={(e) => setEditing({ ...editing, name: { ...editing.name, ur: e.target.value } })} />
              <div className="flex justify-end gap-2">
                <Button variant="secondary" className="min-h-10! px-4!" onClick={() => setEditing(null)}>Cancel</Button>
                <Button className="min-h-10! px-4!" disabled={!editing.name.en.trim() || !editing.name.ur.trim()} onClick={() => { setEditing(null); onChange(cats.map((x) => (x.id === c.id ? { ...editing, slug: slugify(editing.name.en) } : x))).then((ok) => ok && toast("Category renamed")); }}>Save</Button>
              </div>
            </li>
          ) : (
            <li key={c.id} className="flex items-center gap-2 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{c.name.en}</span>
                <span className="block truncate text-sm text-charcoal/80" lang="ur" dir="rtl">{c.name.ur}</span>
              </span>
              <span className="text-xs text-charcoal/75">{usage(c.id)} photos</span>
              <button type="button" onClick={() => setEditing(structuredClone(c))} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-sage-mist"><Icon name="edit" className="h-4 w-4" label={`Rename ${c.name.en}`} /></button>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-lg text-clay hover:bg-sage-mist"
                onClick={() => confirm(`Remove “${c.name.en}”?`, usage(c.id) ? `${usage(c.id)} photos use this category. They will stay in the gallery without a category until you choose a new one.` : "This category has no photos.", () => onChange(cats.filter((x) => x.id !== c.id)).then((ok) => ok && toast("Category removed")))}
              >
                <Icon name="trash" className="h-4 w-4" label={`Remove ${c.name.en}`} />
              </button>
            </li>
          ),
        )}
      </ul>
      <form onSubmit={add} noValidate className="flex flex-col gap-2 border-t border-sage-line pt-4">
        <p className="text-sm font-semibold">Add a category</p>
        <Input aria-label="New category name (English)" placeholder="Name in English" value={en} onChange={(e) => setEn(e.target.value)} aria-invalid={!!err && !en.trim()} />
        <Input aria-label="New category name (Urdu)" placeholder="اردو میں نام" dir="rtl" lang="ur" value={ur} onChange={(e) => setUr(e.target.value)} aria-invalid={!!err && !ur.trim()} />
        {err && <p role="alert" className="flex items-center gap-1.5 text-sm font-medium text-clay"><Icon name="alert" className="h-4 w-4" />{err}</p>}
        <Button type="submit" variant="secondary"><Icon name="plus" className="h-4 w-4" /> Add category</Button>
      </form>
      {dialog}
    </Card>
  );
}
