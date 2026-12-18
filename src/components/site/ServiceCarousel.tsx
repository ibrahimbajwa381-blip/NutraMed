"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { FadeImage } from "@/components/ui/FadeImage";
import { Icon } from "@/components/ui/Icon";

type Item = { slug: string; title: string; text: string; image: string; href: string; soon?: string };

/**
 * Photo cards for the services, two rows on wide screens, scrolling sideways with snap (after the client's
 * dtioh.com reference). Arrows step one column; dots show the page. Nothing moves on its own (DR-02).
 */
export function ServiceCarousel({ items, more, prevLabel, nextLabel }: { items: Item[]; more: string; prevLabel: string; nextLabel: string }) {
  const rail = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const measure = () => {
    const el = rail.current;
    if (!el) return;
    const n = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(n);
    setPage(Math.min(n - 1, Math.round(Math.abs(el.scrollLeft) / el.clientWidth))); // scrollLeft is negative in RTL
  };
  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: dir * rtl * el.clientWidth, behavior: "smooth" });
  };

  const arrow = "grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-sage-bright hover:bg-sage-bright hover:text-charcoal";

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div
        ref={(el) => {
          rail.current = el;
          if (el) requestAnimationFrame(measure);
        }}
        onScroll={measure}
        className="grid snap-x snap-mandatory auto-cols-[calc(85%-0.5rem)] grid-flow-col gap-4 overflow-x-auto pb-1 [scrollbar-width:none] sm:auto-cols-[calc(50%-0.5rem)] lg:grid-rows-2 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((s) => (
          <Link key={s.slug} href={s.href} className="group flex snap-start flex-col overflow-hidden rounded-2xl bg-white/[0.06] ring-1 ring-white/15 transition-colors hover:bg-white/[0.1] hover:ring-sage-bright/60">
            <span className="relative aspect-[16/9] overflow-hidden bg-white/10">
              <FadeImage src={s.image} alt="" fill sizes="(min-width: 1024px) 18rem, 85vw" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100" />
              {s.soon && <span className="absolute start-3 top-3 rounded-pill bg-sage-bright px-2.5 py-0.5 text-xs font-bold text-charcoal">{s.soon}</span>}
            </span>
            <span className="flex flex-1 flex-col gap-1.5 p-4">
              <span className="font-bold text-sage-bright">{s.title}</span>
              <span className="line-clamp-2 text-sm leading-relaxed text-sage-white/80">{s.text}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-white">
                {more} <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </span>
            </span>
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4">
        <span aria-hidden className="flex items-center gap-1.5">
          {Array.from({ length: pages }, (_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === page ? "w-6 bg-sage-bright" : "w-1.5 bg-white/30"}`} />
          ))}
        </span>
        <span className="flex gap-3">
          <button type="button" onClick={() => step(-1)} aria-label={prevLabel} className={arrow}>
            <Icon name="chevron" className="h-4 w-4 rotate-180 rtl:rotate-0" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={nextLabel} className={arrow}>
            <Icon name="chevron" className="h-4 w-4 rtl:rotate-180" />
          </button>
        </span>
      </div>
    </div>
  );
}
