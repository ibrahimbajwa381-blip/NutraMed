import Link from "next/link";
import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { photo } from "@/lib/content";
import { published } from "@/lib/published";
import { academy, regimentalTherapies, webp } from "@/lib/institution";
import { Artwork } from "@/components/ui/Artwork";
import { Badge } from "@/components/ui/Badge";
import { FadeImage } from "@/components/ui/FadeImage";
import { Icon } from "@/components/ui/Icon";
import { PageHero, Pending, container, h2Class } from "@/components/ui/Section";
import { CourseForm } from "@/components/site/Forms";

export const generateMetadata = () => metaFor("academy", "/academy");

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Academy of Tibb (brief, Part 7 page 6). Programmes are "proposed": duration, entry requirements and
 * recognition read "To be announced" until real approvals exist (no accreditation claims).
 */
export default async function Academy() {
  const { lang, t } = await getI18n();
  const p = (path: string) => localePath(lang, path);
  const work = await published("studentWork");
  const nf = new Intl.NumberFormat(lang === "ur" ? "ur-PK" : "en");

  return (
    <>
      <PageHero title={academy.title[lang]} text={academy.intro[lang]} image={photo("students-assessment")} imageFocus="object-[50%_40%]" full={false} />

      {/* Teaching philosophy beside a training photograph */}
      <section aria-labelledby="how" className="py-20 md:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift ring-8 ring-white">
            <FadeImage src={webp("leech-therapy-demo")} alt="" fill sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
          </div>
          <div style={d(100)} className="reveal flex flex-col gap-5">
            <h2 id="how" className={h2Class}>{academy.philosophyTitle[lang]}</h2>
            <p className="text-xl leading-relaxed text-charcoal">{academy.philosophy[lang]}</p>
          </div>
        </div>
      </section>

      {/* Proposed programmes, each with the facts students need — honestly marked as not yet announced */}
      <section aria-labelledby="programmes" className="bg-sage-mist py-20 md:py-28">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="reveal flex max-w-3xl flex-col gap-4">
            <h2 id="programmes" className={h2Class}>{academy.programmesTitle[lang]}</h2>
            <p className="flex gap-3 leading-relaxed"><Icon name="alert" className="mt-1 h-5 w-5 shrink-0 text-deep-sage" />{academy.programmesNote[lang]}</p>
          </div>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {academy.programmes.map((pr, i) => (
              <li key={pr.title.en} style={d((i % 3) * 80)} className="reveal flex flex-col gap-4 rounded-[1.75rem] bg-white p-7 shadow-soft ring-1 ring-sage-line">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-sage-mist text-deep-sage ring-1 ring-sage-line"><Icon name={pr.icon} className="h-7 w-7" /></span>
                  <Badge tone="soon" icon="clock">{academy.proposed[lang]}</Badge>
                </div>
                <h3 className="font-display text-xl font-bold">{pr.title[lang]}</h3>
                <p className="leading-relaxed">{pr.text[lang]}</p>
                <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-sage-line pt-4 text-sm">
                  {academy.details.map((k) => (
                    <div key={k.en}>
                      <dt className="text-charcoal/80">{k[lang]}</dt>
                      <dd className="font-semibold text-charcoal">{academy.toBeAnnounced[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <Pending label={academy.faculty[lang]} className="reveal" />
        </div>
      </section>

      {/* Regimental therapies covered in training */}
      <section aria-labelledby="regimental" className="py-20 md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16`}>
          <div className="reveal flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
            <h2 id="regimental" className={h2Class}>{academy.regimentalTitle[lang]}</h2>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-soft">
              <FadeImage src={webp("acupuncture-workshop")} alt="" fill sizes="(min-width: 1024px) 26rem, 100vw" className="object-cover" />
            </div>
          </div>
          <ol className="grid border-t border-sage-line sm:grid-cols-2 sm:gap-x-10">
            {regimentalTherapies.map((r) => (
              <li key={r.name.en} className="reveal grid grid-cols-[3rem_1fr] items-start gap-x-4 border-b border-sage-line py-5">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sage-mist text-deep-sage ring-1 ring-sage-line"><Icon name={r.icon} className="h-6 w-6" /></span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-lg font-bold text-charcoal">{r.name[lang]}</h3>
                  <p className="leading-relaxed">{r.text[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Training in practice (admin: Student Work) */}
      {work.length > 0 && (
        <section id="training" aria-labelledby="training-title" className="scroll-mt-24 bg-sage-mist py-20 md:py-28">
          <div className={`${container} flex flex-col gap-10`}>
            <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 id="training-title" className={h2Class}>{academy.studentWorkTitle[lang]}</h2>
              <p className="max-w-xl leading-relaxed">{academy.workshops[lang]} <Link href={p("/news")} className="font-semibold text-sage-ink underline underline-offset-4">{t.nav.news}</Link></p>
            </div>
            <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6">
              {work.map((s, i) => (
                <li key={s.id} className="reveal break-inside-avoid">
                  <figure className="overflow-hidden rounded-card bg-white shadow-soft ring-1 ring-sage-line">
                    <Artwork src={s.imageUrl} alt={s.description[lang]} tone={i} className={i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"} />
                    <figcaption className="flex items-center justify-between gap-3 p-5">
                      <span className="font-semibold">{s.description[lang]}</span>
                      <Badge tone="accent">{t.studentWork.kinds[s.kind]}</Badge>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Registration steps and the course enquiry form */}
      <section id="enquire" aria-labelledby="enquire-title" className="scroll-mt-24 py-20 md:py-28">
        <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <div className="reveal flex flex-col gap-6">
            <h2 className={h2Class}>{academy.stepsTitle[lang]}</h2>
            <ol className="flex flex-col gap-5">
              {academy.steps.map((s, i) => (
                <li key={s.en} className="grid grid-cols-[2.75rem_1fr] items-start gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-charcoal font-display font-bold text-warm-gold">{nf.format(i + 1)}</span>
                  <p className="pt-2 text-lg leading-relaxed">{s[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
          <div style={d(120)} className="reveal flex flex-col gap-6 rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-sage-line sm:p-10">
            <div className="flex flex-col gap-2">
              <h2 id="enquire-title" className="font-display text-2xl font-bold">{academy.formTitle[lang]}</h2>
              <p className="text-charcoal/85">{academy.formText[lang]}</p>
            </div>
            <CourseForm f={t.form} programmes={academy.programmes.map((pr) => pr.title[lang])} />
          </div>
        </div>
      </section>
    </>
  );
}
