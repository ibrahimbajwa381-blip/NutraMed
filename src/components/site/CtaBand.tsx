import type { Dict } from "@/lib/dictionaries/en";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/Section";
import { FadeImage } from "@/components/ui/FadeImage";
import { photo } from "@/lib/content";

/** Closing band on every page (brief 5.9): book through the appointment form, or contact NutraMed. */
export function CtaBand({ t, contactHref }: { t: Dict; contactHref: string }) {
  const h = t.home;
  return (
    <section aria-labelledby="cta-band" className="py-16 md:py-20">
      <div className={container}>
        <div className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-charcoal px-6 py-20 text-center text-sage-white md:rounded-[3rem] md:py-28">
          <FadeImage src={photo("students-group")} alt="" fill sizes="(min-width: 1440px) 88rem, 100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/85 via-charcoal/75 to-charcoal/85" />
          <div className="reveal mx-auto flex max-w-2xl flex-col items-center gap-5">
            <h2 id="cta-band" className="font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-white">{h.ctaTitle}</h2>
            <p className="text-lg leading-relaxed text-sage-white/90">{h.ctaText}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <ButtonLink href={`${contactHref}#appointment`}>
                <Icon name="clock" className="h-5 w-5" />
                {h.primaryCta}
              </ButtonLink>
              <ButtonLink href={contactHref} variant="light">{h.contactCta}</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
