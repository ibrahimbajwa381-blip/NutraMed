import type { Locale } from "@/lib/i18n";
import { safety } from "@/lib/institution";
import { Icon } from "@/components/ui/Icon";
import { h2Class } from "@/components/ui/Section";

/** "Patient Safety, Ethics & Clinical Standards" (brief, Part 8), shown on the department and patient pages. */
export function SafetyPanel({ lang, id = "safety" }: { lang: Locale; id?: string }) {
  return (
    <section aria-labelledby={id} className="reveal on-dark rounded-[2rem] bg-charcoal p-7 text-sage-white sm:p-12">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <Icon name="shield" className="h-9 w-9 text-warm-gold" />
          <h2 id={id} className={`${h2Class} text-white`}>{safety.title[lang]}</h2>
          <p className="text-lg leading-relaxed text-sage-white/90">{safety.intro[lang]}</p>
        </div>
        <div className="flex flex-col gap-6">
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {safety.points.map((pt) => (
              <li key={pt.en} className="flex gap-3 leading-relaxed text-sage-white/90">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-warm-gold" />
                {pt[lang]}
              </li>
            ))}
          </ul>
          <p className="flex gap-3 rounded-2xl bg-white/[0.07] p-5 font-semibold leading-relaxed text-white ring-1 ring-white/15">
            <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-warm-gold" />
            {safety.warning[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}
