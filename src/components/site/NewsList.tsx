import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries/en";
import type { NewsItem } from "@/lib/content";
import { Artwork } from "@/components/ui/Artwork";
import { Badge } from "@/components/ui/Badge";

/** "2025-07-22" → a localized date; a bare year ("2025") is shown as given. */
const when = (date: string, lang: Locale) =>
  /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`).toLocaleDateString(lang === "ur" ? "ur-PK" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : date;

/** News items as photo-led articles: the first one wide, the rest beside it. */
export function NewsList({ items, lang, t }: { items: NewsItem[]; lang: Locale; t: Dict }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((n, i) => (
        <li key={n.id} style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties} className={`reveal ${i === 0 ? "md:col-span-2" : ""}`}>
          <article className={`flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white text-body shadow-soft ring-1 ring-sage-line ${i === 0 ? "lg:grid lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
            <Artwork src={n.imageUrl} alt="" tone={i} sizes={i === 0 ? "(min-width: 1024px) 34rem, 100vw" : "(min-width: 1024px) 26rem, 100vw"} className={i === 0 ? "aspect-[16/10] lg:aspect-auto lg:h-full" : "aspect-[16/10]"} />
            <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <Badge tone="neutral">{t.news.kinds[n.kind]}</Badge>
                <time dateTime={n.date} className="font-semibold text-sage-ink">{when(n.date, lang)}</time>
              </div>
              <h3 className={`font-display font-bold leading-snug text-charcoal ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{n.title[lang]}</h3>
              <p className="leading-relaxed">{n.text[lang]}</p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
