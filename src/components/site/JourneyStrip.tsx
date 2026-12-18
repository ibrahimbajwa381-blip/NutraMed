"use client";

import { useRef, useState } from "react";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";

export type JourneyItem = { id: string; year: string; kind: string; title: string; text: string; imageUrl: string; imageClass?: string };

/*
 * Horizontal milestone rail (after dtioh.com's journey strip): photos and copy alternate above and below
 * one line, scroll sideways with snap, arrows step one milestone, and a bar shows how far along you are.
 */
export function JourneyStrip({ items, prevLabel, nextLabel }: { items: JourneyItem[]; prevLabel: string; nextLabel: string }) {
  const rail = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.abs(el.scrollLeft) / max : 1); // scrollLeft is negative in RTL
  };
  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: dir * rtl * (el.firstElementChild?.clientWidth ?? 300), behavior: "smooth" });
  };

  const card = (m: JourneyItem, i: number) => (
    <div className="group w-full overflow-hidden rounded-2xl shadow-soft ring-4 ring-white/15 transition duration-500 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0">
      <Artwork src={m.imageUrl} alt={m.title} tone={i} sizes="16rem" className={`aspect-[4/3] transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100 ${m.imageClass ?? ""}`} />
    </div>
  );
  const copy = (m: JourneyItem) => (
    <div className="flex flex-col gap-2">
      <span className="flex flex-wrap items-center gap-2">
        <span className="rounded-pill bg-sage-bright px-2.5 py-0.5 text-sm font-bold text-charcoal">{m.year}</span>
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-bright">{m.kind}</span>
      </span>
      <h3 className="font-display text-xl font-bold leading-snug text-white">{m.title}</h3>
      <p className="line-clamp-4 text-sm leading-relaxed text-sage-white/85">{m.text}</p>
    </div>
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="relative">
        {/* the rail line runs through the middle row of every item */}
        <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        <ol ref={rail} onScroll={onScroll} className="relative flex snap-x snap-mandatory overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((m, i) => {
            const up = i % 2 === 0;
            return (
              <li key={m.id} className="grid w-[17rem] shrink-0 snap-start grid-rows-[1fr_auto_1fr] gap-6 px-4 sm:w-[19rem]">
                <div className="flex items-end">{up ? card(m, i) : copy(m)}</div>
                <span aria-hidden className="ms-1 h-3.5 w-3.5 rounded-full bg-sage-bright ring-4 ring-sage-bright/25" />
                <div className="flex items-start">{up ? copy(m) : card(m, i)}</div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex items-center justify-center gap-5">
        <button type="button" onClick={() => step(-1)} aria-label={prevLabel} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:border-sage-bright hover:bg-sage-bright hover:text-charcoal">
          <Icon name="arrow" className="h-4 w-4 rotate-180 rtl:rotate-0" />
        </button>
        <span aria-hidden className="h-1 w-40 overflow-hidden rounded-full bg-white/20 sm:w-64">
          <span className="block h-full rounded-full bg-sage-bright transition-[width] duration-300" style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </span>
        <button type="button" onClick={() => step(1)} aria-label={nextLabel} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:border-sage-bright hover:bg-sage-bright hover:text-charcoal">
          <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
