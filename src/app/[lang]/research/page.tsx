import Link from "next/link";
import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { photo } from "@/lib/content";
import { research, webp } from "@/lib/institution";
import { ButtonLink } from "@/components/ui/Button";
import { FadeImage } from "@/components/ui/FadeImage";
import { Icon } from "@/components/ui/Icon";
import { PageHero, Pending, container, h2Class } from "@/components/ui/Section";
import { SocialLinks } from "@/components/site/SocialLinks";

export const generateMetadata = () => metaFor("research", "/research");

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Research & Innovation (brief, Part 7 page 5). Proposed work is never shown as ongoing or completed:
 * the projects list stays a marked placeholder until NutraMed confirms real projects.
 */
export default async function Research() {
  const { lang, t } = await getI18n();
  const p = (path: string) => localePath(lang, path);

  return (
    <>
      <PageHero title={research.title[lang]} text={research.intro[lang]} image={webp("students-equipment")} imageFocus="object-[50%_40%]" full={false} />

      {/* Philosophy beside a lab-bench photograph */}
      <section aria-labelledby="philosophy" className="py-20 md:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20`}>
          <div className="reveal flex flex-col gap-5">
            <h2 id="philosophy" className={h2Class}>{research.philosophyTitle[lang]}</h2>
            <p className="max-w-2xl text-xl leading-relaxed text-charcoal">{research.philosophy[lang]}</p>
          </div>
          <div style={d(120)} className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <FadeImage src={photo("academic-meeting")} alt="" fill sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Focus areas: a specimen index on forest */}
      <section aria-labelledby="areas" className="on-dark bg-gradient-to-br from-charcoal via-charcoal to-forest-deep py-20 text-sage-white md:py-28">
        <div className={`${container} flex flex-col gap-12`}>
          <h2 id="areas" className={`reveal ${h2Class} text-white`}>{research.areasTitle[lang]}</h2>
          <ol className="grid border-t border-white/15 md:grid-cols-2 md:gap-x-12">
            {research.areas.map((a, i) => (
              <li key={a.title.en} style={d((i % 2) * 80)} className="reveal grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-white/15 py-6">
                <Icon name="leaf" className="mt-1 h-6 w-6 text-warm-gold" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-xl font-bold text-white">{a.title[lang]}</h3>
                  <p className="leading-relaxed text-sage-white/90">{a.text[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects (pending) and publications */}
      <section aria-labelledby="projects" className="py-20 md:py-28">
        <div className={`${container} grid gap-8 lg:grid-cols-2`}>
          <div className="reveal flex flex-col gap-5">
            <h2 id="projects" className={h2Class}>{research.projectsTitle[lang]}</h2>
            <Pending label={research.projectsPending[lang]} />
          </div>
          <div style={d(120)} className="reveal flex flex-col gap-4 rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-sage-line sm:p-10">
            <Icon name="book" className="h-8 w-8 text-deep-sage" />
            <h2 className="font-display text-2xl font-bold">{research.publicationsTitle[lang]}</h2>
            <p className="leading-relaxed">{research.publications[lang]}</p>
            <p className="pt-2 text-sm font-semibold text-sage-ink">{research.profilesLabel[lang]}</p>
            <SocialLinks lang={lang} t={t} />
          </div>
        </div>
      </section>

      {/* Ethics and governance, then the collaboration route */}
      <section aria-labelledby="ethics" className="bg-sage-mist py-20 md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
          <div className="reveal flex flex-col gap-6">
            <h2 id="ethics" className={h2Class}>{research.ethicsTitle[lang]}</h2>
            <ul className="flex flex-col gap-4">
              {research.ethics.map((e) => (
                <li key={e.en} className="flex gap-3 text-lg leading-relaxed text-charcoal"><Icon name="shield" className="mt-1 h-5 w-5 shrink-0 text-deep-sage" />{e[lang]}</li>
              ))}
            </ul>
            <Link href={p("/research-ethics")} className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-sage-ink underline decoration-warm-gold decoration-2 underline-offset-8">{t.meta.researchEthics.title} <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" /></Link>
          </div>
          <div style={d(120)} className="reveal on-dark flex flex-col items-start gap-4 self-start rounded-[2rem] bg-charcoal p-8 text-sage-white sm:p-10">
            <div className="relative -mx-8 -mt-8 mb-2 aspect-[16/9] w-[calc(100%+4rem)] overflow-hidden rounded-t-[2rem] sm:-mx-10 sm:-mt-10 sm:w-[calc(100%+5rem)]">
              <FadeImage src={webp("academic-meeting-2")} alt="" fill sizes="(min-width: 1024px) 30rem, 100vw" className="object-cover" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">{t.home.collabTitle}</h2>
            <p className="leading-relaxed text-sage-white/90">{t.home.collabText}</p>
            <ButtonLink href={`${p("/collaborations")}#enquire`} className="mt-2">{t.home.collabCta} <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" /></ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
