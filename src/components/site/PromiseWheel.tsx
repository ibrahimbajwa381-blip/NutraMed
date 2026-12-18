"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// A soft medical cross behind a centre line; each practice has a round photo on the line (after dtioh.com).
// Even items sit after the line, odd items before it, staggered down. Nothing is drawn across the words.
const tops = [4, 20, 36, 52, 68, 84]; // even steps so the photos on the line never touch on phones // % from the top of the box

export function PromiseWheel({ items, images }: { items: string[]; images: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), 2400);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div className="relative mx-auto aspect-[4/5] w-full sm:aspect-square max-w-[34rem]">
      {/* medical cross, filled only */}
      <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 h-full w-full text-deep-sage">
        <path d="M150 20h100a24 24 0 0 1 24 24v82h82a24 24 0 0 1 24 24v100a24 24 0 0 1-24 24h-82v82a24 24 0 0 1-24 24H150a24 24 0 0 1-24-24v-82H44a24 24 0 0 1-24-24V150a24 24 0 0 1 24-24h82V44a24 24 0 0 1 24-24z" fill="currentColor" fillOpacity=".07" />
        <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeOpacity=".12" strokeDasharray="2 8" strokeLinecap="round" />
      </svg>
      <span aria-hidden className="absolute inset-y-[3%] start-1/2 w-px bg-gradient-to-b from-transparent via-deep-sage/40 to-transparent" />
      <ul>
        {items.map((item, i) => {
          const on = i === active;
          return (
            <li key={item} onMouseEnter={() => setActive(i)} style={{ top: `${tops[i % tops.length]}%` }} className="absolute inset-x-0">
              <span
                aria-hidden
                className={`absolute start-1/2 top-[1.1rem] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 rtl:translate-x-1/2 ${
                  on ? "h-14 w-14 ring-4 ring-sage-bright" : "h-10 w-10 opacity-70 ring-2 ring-white"
                } shadow-soft`}
              >
                {on && <span className="absolute -inset-1 rounded-full bg-sage-bright/50 motion-safe:animate-ping" />}
                <Image src={images[i % images.length]} alt="" fill sizes="56px" className="rounded-full object-cover" />
              </span>
              <span
                className={`absolute block w-[calc(50%-2.75rem)] font-display font-bold leading-tight transition-all duration-500 ${
                  i % 2 === 0 ? "start-[calc(50%+2.75rem)] text-start" : "end-[calc(50%+2.75rem)] text-end"
                } ${on ? "text-[clamp(1rem,4.4vw,2.25rem)] text-charcoal" : "text-[clamp(0.9rem,3.4vw,1.65rem)] text-charcoal/35"}`}
              >
                {item}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
