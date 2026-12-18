import Link from "next/link";
import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { img } from "@/lib/content";
import { departments, deptPage, patientResources } from "@/lib/institution";
import { DeptBadge } from "@/components/ui/Badge";
import { FadeImage } from "@/components/ui/FadeImage";
import { Icon } from "@/components/ui/Icon";
import { PageHero, container, h2Class } from "@/components/ui/Section";
import { SafetyPanel } from "@/components/site/SafetyPanel";

export const generateMetadata = () => metaFor("departments", "/departments");

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Clinical Departments overview (brief, Part 7 page 4): every department with a clear status, how assessment works, safety. */
export default async function Departments() {
  const { lang, t } = await getI18n();
  const p = (path: string) => localePath(lang, path);
  const nf = new Intl.NumberFormat(lang === "ur" ? "ur-PK" : "en", { minimumIntegerDigits: 2 });

  return (
    <>
      <PageHero title={deptPage.overviewTitle[lang]} text={deptPage.overviewText[lang]} image={img("/images/services/natural-medicine.jpg")} imageFocus="object-center" full={false}>
        {/* status legend: what each badge means */}
        <dl className="rise mt-8 grid max-w-3xl gap-3 sm:grid-cols-3" style={d(200)}>
          {(["operational", "soon", "planned"] as const).map((s) => (
            <div key={s} className="flex flex-col items-start gap-2 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
              <dt><DeptBadge status={s} labels={t.common} /></dt>
              <dd className="text-sm leading-relaxed text-sage-white/90">{deptPage.statusHelp[s][lang]}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* The departments: an index of image rows, alternating sides from md up */}
      <section aria-label={t.meta.departments.title} className="py-20 md:py-28">
        <ol className={`${container} flex flex-col gap-6`}>
          {departments.map((dep, i) => (
            <li key={dep.slug} className="reveal">
              <Link href={p(`/departments/${dep.slug}`)} className={`group grid overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-sage-line transition-shadow duration-300 hover:shadow-lift ${i % 2 ? "md:grid-cols-[1.2fr_0.8fr] md:[&>*:first-child]:order-2" : "md:grid-cols-[0.8fr_1.2fr]"}`}>
                <div className="relative aspect-[16/9] overflow-hidden md:aspect-auto md:min-h-64">
                  <FadeImage src={dep.image} alt="" fill sizes="(min-width: 768px) 36vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100" />
                </div>
                <div className="flex flex-col items-start gap-3 p-7 sm:p-10">
                  <div className="flex w-full flex-wrap items-center justify-between gap-3">
                    <span className="font-display text-xl font-bold text-deep-sage">{nf.format(i + 1)}</span>
                    <DeptBadge status={dep.status} labels={t.common} />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">{dep.title[lang]}</h2>
                  <p className="max-w-xl text-lg leading-relaxed">{dep.summary[lang]}</p>
                  <span className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-sage-ink underline decoration-warm-gold decoration-2 underline-offset-8 group-hover:text-charcoal">
                    {t.common.learnMore} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 motion-reduce:transition-none" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Assessment and consultation process */}
      <section aria-labelledby="process" className="bg-sage-mist py-20 md:py-28">
        <div className={`${container} flex flex-col gap-12`}>
          <div className="reveal flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="process" className={h2Class}>{patientResources.stepsTitle[lang]}</h2>
            <Link href={p("/patient-resources")} className="inline-flex min-h-11 items-center gap-2 font-semibold text-sage-ink underline decoration-warm-gold decoration-2 underline-offset-8">{t.nav.patientResources} <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" /></Link>
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {patientResources.steps.map((s, i) => (
              <li key={s.title.en} style={d(i * 80)} className="reveal flex flex-col gap-3 border-t-2 border-charcoal pt-5">
                <span className="font-display text-sm font-bold text-sage-ink">{nf.format(i + 1)}</span>
                <h3 className="font-display text-xl font-bold">{s.title[lang]}</h3>
                <p className="leading-relaxed">{s.text[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className={`${container} py-16 md:py-20`}>
        <SafetyPanel lang={lang} />
      </div>
    </>
  );
}
