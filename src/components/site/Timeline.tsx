import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries/en";
import type { Milestone } from "@/lib/content";
import { Artwork } from "@/components/ui/Artwork";
import { Badge } from "@/components/ui/Badge";

/**
 * FR-07: vertical line on mobile; alternating sides around a centre spine from lg up.
 * Logical properties keep it correct in RTL.
 */
export function Timeline({ items, lang, t }: { items: Milestone[]; lang: Locale; t: Dict }) {
  return (
    <ol className="relative mx-auto max-w-5xl">
      <span aria-hidden className="absolute inset-y-0 start-5 w-0.5 bg-deep-sage lg:start-1/2 lg:-translate-x-1/2 rtl:lg:translate-x-1/2" />
      {items.map((m, i) => {
        const flip = i % 2 === 1;
        return (
          <li key={m.id} className="reveal relative grid gap-6 pb-14 ps-14 last:pb-0 lg:grid-cols-2 lg:gap-16 lg:ps-0">
            <span aria-hidden className="absolute start-5 top-2 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full bg-sage-white ring-4 ring-deep-sage rtl:translate-x-1/2 lg:start-1/2">
              <span className="h-2 w-2 rounded-full bg-charcoal" />
            </span>

            <div className={`flex flex-col gap-3 ${flip ? "lg:order-2" : "lg:text-end lg:items-end"}`}>
              <div className={`flex flex-wrap items-center gap-2 ${flip ? "" : "lg:justify-end"}`}>
                <Badge tone="accent">{t.journey.kinds[m.kind]}</Badge>
                <span className="font-display text-3xl font-bold text-charcoal">
                  {m.year === "—" ? <span className="text-base font-sans font-medium text-charcoal/80">{t.common.yearPending}</span> : m.year}
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">{m.title[lang]}</h2>
              <p className="max-w-md text-charcoal/85">{m.description[lang]}</p>
            </div>

            <div className={`group overflow-hidden rounded-card shadow-soft transition-shadow duration-500 hover:shadow-lift ${flip ? "lg:order-1" : ""}`}>
              <Artwork
                src={m.imageUrl}
                alt={m.imageUrl ? m.title[lang] : `${m.title[lang]} — ${t.common.photoPending}`}
                caption={m.imageUrl ? undefined : t.common.photoPending}
                tone={i}
                sizes="(min-width: 1024px) 30rem, 90vw"
                className={`aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 ${m.imageClass ?? ""}`}
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
