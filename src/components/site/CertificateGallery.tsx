"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries/en";
import type { GalleryItem } from "@/lib/content";
import { Artwork } from "@/components/ui/Artwork";
import { Modal } from "@/components/ui/Modal";
import { Icon } from "@/components/ui/Icon";

/** About page: small certificate/recognition thumbnails that open a larger, keyboard-navigable preview. */
export function CertificateGallery({ items, lang, g, viewLabel }: { items: GalleryItem[]; lang: Locale; g: Dict["gallery"]; viewLabel: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length));
  const current = open !== null ? items[open] : null;
  const rtl = lang === "ur";

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.id}>
            <button type="button" onClick={() => setOpen(i)} className="group flex w-full flex-col gap-3 text-start">
              <span className="relative block overflow-hidden rounded-2xl shadow-soft ring-1 ring-forest/5 transition-shadow duration-500 group-hover:shadow-lift">
                <Artwork src={item.imageUrl} alt="" tone={i} sizes="(min-width: 1024px) 20rem, 45vw" className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100" />
                <span aria-hidden className="absolute end-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ivory/95 text-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Icon name="search" className="h-4 w-4" />
                </span>
              </span>
              <span className="text-sm leading-snug text-forest">
                <span className="sr-only">{viewLabel}: </span>
                {item.caption[lang]}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Modal open={current !== null} onClose={() => setOpen(null)} title={current?.caption[lang] ?? ""} closeLabel={g.close} size="xl" bare>
        {current && (
          <div
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(rtl ? -1 : 1);
              if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
            }}
          >
            <Artwork src={current.imageUrl} alt={current.caption[lang]} className="aspect-[4/3] w-full bg-forest sm:aspect-[16/10]" sizes="100vw" contain />
            <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
              <button type="button" onClick={() => step(-1)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-soft hover:bg-sage-soft">
                <Icon name="back" label={g.prev} className="h-5 w-5 rtl:rotate-180" />
              </button>
              <p className="min-w-0 text-center font-semibold text-forest">
                {current.caption[lang]} <span className="font-normal text-body">· {open! + 1} {g.of} {items.length}</span>
              </p>
              <button type="button" onClick={() => step(1)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-soft hover:bg-sage-soft">
                <Icon name="arrow" label={g.next} className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
