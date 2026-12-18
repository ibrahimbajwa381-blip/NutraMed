"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";

export type HeroCard = { title: string; subtitle: string; image: string; href: string; icon: IconName; tags: string[] };

// Tag chips hang off alternate edges of the front card.
const tagSpots = ["top-[43%] -start-3 sm:-start-8", "top-[53%] -end-3 sm:-end-8", "top-[63%] -start-3 sm:-start-8", "top-[73%] -end-3 sm:-end-8"];

/* Stacked service cards (after alhadid.org's hero): the front card carries photo, title and tags; the others peek out behind. */
export function HeroCards({ cards, learnMore, prevLabel, nextLabel }: { cards: HeroCard[]; learnMore: string; prevLabel: string; nextLabel: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = cards.length;
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 5000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <div className="flex flex-col items-center gap-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative h-[23rem] w-full max-w-md sm:h-[26rem]">
        {cards.map((c, i) => {
          const pos = (i - active + n) % n; // 0 front, 1 behind on the end side, n-1 behind on the start side
          const front = pos === 0;
          const shift = pos === 1 ? "translate-x-[34%] rtl:-translate-x-[34%] rotate-3" : pos === n - 1 ? "-translate-x-[34%] rtl:translate-x-[34%] -rotate-3" : "";
          return (
            <div
              key={c.title}
              inert={!front}
              className={`absolute inset-y-0 start-[15%] w-[70%] transition-all duration-700 ease-out ${front ? "z-20" : `z-10 scale-[0.84] opacity-50 ${shift}`}`}
            >
              <div className="relative h-full overflow-hidden rounded-[1.5rem] shadow-lift ring-1 ring-white/25">
                <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 28rem, 70vw" priority={i === 0} className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/45 to-charcoal/80" />
                <div className="relative flex h-full flex-col items-center px-5 pb-6 pt-7 text-center text-white">
                  <Icon name={c.icon} className="h-7 w-7 text-sage" />
                  <h2 className="mt-3 font-display text-xl font-bold leading-tight text-white sm:text-2xl">{c.title}</h2>
                  <p className="mt-1.5 line-clamp-2 text-xs text-sage-white/85">{c.subtitle}</p>
                  <Link href={c.href} className="mt-auto inline-flex min-h-10 items-center gap-2 rounded-pill bg-white px-5 text-sm font-semibold text-charcoal shadow-soft transition-colors hover:bg-sage">
                    {learnMore} <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
              {front &&
                c.tags.map((tag, t) => (
                  <span key={tag} className={`absolute ${tagSpots[t % tagSpots.length]} max-w-[11.5rem] rounded-lg bg-white/15 px-3 py-1.5 text-[0.62rem] font-bold uppercase leading-snug tracking-[0.12em] text-white shadow-soft ring-1 ring-white/40 backdrop-blur-md`}>
                    {tag}
                  </span>
                ))}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label={prevLabel} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:border-sage hover:bg-sage hover:text-charcoal">
          <Icon name="arrow" className="h-4 w-4 rotate-180 rtl:rotate-0" />
        </button>
        <span className="flex gap-2">
          {cards.map((c, i) => (
            <button key={c.title} type="button" onClick={() => setActive(i)} aria-label={c.title} aria-current={i === active} className={`h-2.5 rounded-full transition-all ${i === active ? "w-7 bg-sage" : "w-2.5 bg-white/40 hover:bg-white/70"}`} />
          ))}
        </span>
        <button type="button" onClick={() => go(1)} aria-label={nextLabel} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:border-sage hover:bg-sage hover:text-charcoal">
          <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
