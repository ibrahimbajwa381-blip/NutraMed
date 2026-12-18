"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries/en";
import type { GalleryCategory, GalleryItem } from "@/lib/content";
import { Artwork } from "@/components/ui/Artwork";
import { Modal } from "@/components/ui/Modal";
import { Icon } from "@/components/ui/Icon";

/** FR-08: category filter, responsive grid, keyboard-navigable lightbox. */
export function Gallery({ items, categories, lang, g, photoPending }: { items: GalleryItem[]; categories: GalleryCategory[]; lang: Locale; g: Dict["gallery"]; photoPending: string }) {
  const [cat, setCat] = useState<string>("all");
  const [open, setOpen] = useState<number | null>(null);
  const shown = items.filter((i) => i.visible && (cat === "all" || i.categoryId === cat));
  const catName = (id: string) => categories.find((c) => c.id === id)?.name[lang] ?? "";
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length));
  const current = open !== null ? shown[open] : null;
  const rtl = lang === "ur";

  const chip = "min-h-11 rounded-pill px-5 text-sm font-semibold transition-colors border-2";
  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label={g.filterLabel} className="flex flex-wrap gap-2">
        {[{ id: "all", label: g.all }, ...categories.map((c) => ({ id: c.id, label: c.name[lang] }))].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={cat === c.id}
            onClick={() => setCat(c.id)}
            className={`${chip} ${cat === c.id ? "border-charcoal bg-charcoal text-sage-white" : "border-deep-sage bg-white text-charcoal hover:bg-sage-mist"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">{shown.length}</p>

      {shown.length === 0 ? (
        <p className="rounded-card bg-white p-10 text-center text-charcoal/80">{g.empty}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((item, i) => (
            <li key={item.id} style={{ "--d": `${(i % 4) * 80}ms` } as React.CSSProperties} className={`reveal ${i % 5 === 0 ? "md:row-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block h-full w-full overflow-hidden rounded-card text-start shadow-soft"
              >
                <Artwork src={item.imageUrl} alt="" tone={i} className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 ${i % 5 === 0 ? "aspect-[3/4] md:aspect-auto md:min-h-full" : "aspect-square"}`} />
                <span className="absolute inset-x-2 bottom-2 rounded-xl bg-sage-white/95 px-3 py-2 text-sm text-charcoal">
                  <span className="sr-only">{g.view}: </span>
                  <span className="block truncate font-semibold">{item.caption[lang]}</span>
                  <span className="block text-xs text-sage-ink">{catName(item.categoryId)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Modal open={current !== null} onClose={() => setOpen(null)} title={current?.caption[lang] ?? ""} closeLabel={g.close} size="xl" bare>
        {current && (
          <div
            className="relative"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(rtl ? -1 : 1);
              if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
            }}
          >
            <Artwork src={current.imageUrl} alt={current.caption[lang]} caption={current.imageUrl ? undefined : photoPending} tone={open!} className="aspect-[4/3] w-full bg-charcoal sm:aspect-[16/10]" sizes="100vw" contain />
            <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
              <button type="button" onClick={() => step(-1)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-soft hover:bg-sage-mist">
                <Icon name="back" label={g.prev} className="h-5 w-5 rtl:rotate-180" />
              </button>
              <div className="min-w-0 text-center">
                <p className="truncate font-semibold">{current.caption[lang]}</p>
                <p className="text-sm text-charcoal/80">
                  {catName(current.categoryId)} · {open! + 1} {g.of} {shown.length}
                </p>
              </div>
              <button type="button" onClick={() => step(1)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-soft hover:bg-sage-mist">
                <Icon name="arrow" label={g.next} className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
