import Link from "next/link";
import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { img, photo } from "@/lib/content";
import { about, domains, founder, identity, pillars, values } from "@/lib/institution";
import { FadeImage } from "@/components/ui/FadeImage";
import { Icon } from "@/components/ui/Icon";
import { PageHero, Pending, container, h2Class } from "@/components/ui/Section";

export const generateMetadata = () => metaFor("about", "/about");

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const outline = "inline-flex min-h-12 items-center gap-2 rounded-pill border-2 border-charcoal px-6 font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-white";
const Arrow = () => <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />;

/*
 * About NutraMed (brief, Part 7 page 2): profile, vision and mission, philosophy, values, pillars,
 * the three-domain care model, leadership, and current vs planned facilities kept visibly apart.
 */
export default async function About() {
  const { lang, t } = await getI18n();
  const p = (path: string) => localePath(lang, path);
  const nf = new Intl.NumberFormat(lang === "ur" ? "ur-PK" : "en");

  return (
    <>
      <PageHero title={about.heroTitle[lang]} text={about.heroText[lang]} image={img("/images/services/aromatherapy.jpg")} imageFocus="object-[60%_50%] rtl:-scale-x-100" full={false} />

      {/* Profile and philosophy beside layered photos */}
      <section aria-labelledby="profile" className="py-20 md:py-28">
        <div className={`${container} grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20`}>
          <div className="flex flex-col gap-5">
            <h2 id="profile" className={`reveal ${h2Class}`}>{about.profileTitle[lang]}</h2>
            {about.profile.map((x, i) => (
              <p key={i} style={d(60 + i * 60)} className={`reveal max-w-2xl leading-relaxed ${i === 0 ? "text-xl text-charcoal" : "text-lg"}`}>{x[lang]}</p>
            ))}
            <h3 style={d(180)} className="reveal pt-6 font-display text-2xl font-bold">{about.philosophyTitle[lang]}</h3>
            {about.philosophy.map((x, i) => (
              <p key={i} style={d(220 + i * 60)} className="reveal max-w-2xl leading-relaxed">{x[lang]}</p>
            ))}
            <p style={d(400)} className="reveal mt-2 font-display text-xl font-bold text-sage-ink">{identity.tagline[lang]}</p>
          </div>
          <div className="reveal relative mx-auto w-full max-w-md pb-16 lg:sticky lg:top-28 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
              <FadeImage src={photo("consultation-desk")} alt="" fill sizes="(min-width: 1024px) 30rem, 90vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-2 -start-4 w-1/2 overflow-hidden rounded-[1.5rem] shadow-lift ring-8 ring-sage-white sm:-start-10">
              <div className="relative aspect-square">
                <FadeImage src={photo("students-assessment")} alt="" fill sizes="16rem" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section aria-label={`${t.home.visionTitle} · ${t.home.missionTitle}`} className="bg-sage-mist py-20 md:py-28">
        <div className={`${container} grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-0`}>
          <div className="reveal on-dark relative rounded-[2rem] bg-charcoal p-8 text-sage-white sm:p-12 lg:pe-24">
            <Icon name="eye" className="h-8 w-8 text-warm-gold" />
            <h2 className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-warm-gold rtl:text-base rtl:tracking-normal">{t.home.visionTitle}</h2>
            <p className="mt-4 font-display text-2xl leading-snug text-white sm:text-3xl rtl:text-xl rtl:leading-[2.2] rtl:sm:text-2xl">{t.home.visionText}</p>
          </div>
          <div style={d(140)} className="reveal relative rounded-[2rem] bg-white p-8 shadow-lift ring-1 ring-sage-line sm:p-12 lg:-ms-16">
            <Icon name="flag" className="h-8 w-8 text-deep-sage" />
            <h2 className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-sage-ink rtl:text-base rtl:tracking-normal">{t.home.missionTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal sm:text-xl rtl:leading-[2.1]">{t.home.missionText}</p>
          </div>
        </div>
      </section>

      {/* Integrative care model: three domains joined by one line */}
      <section aria-labelledby="model" className="py-20 md:py-28">
        <div className={`${container} flex flex-col gap-12`}>
          <div className="reveal flex max-w-3xl flex-col gap-4">
            <h2 id="model" className={h2Class}>{about.modelTitle[lang]}</h2>
            <p className="text-lg leading-relaxed">{about.modelText[lang]}</p>
          </div>
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            <span aria-hidden className="absolute inset-x-[16%] top-7 hidden h-0.5 bg-gradient-to-r from-deep-sage via-warm-gold to-deep-sage md:block" />
            {domains.map((dm, i) => (
              <li key={dm.href} style={d(i * 100)} className="reveal relative flex flex-col items-start gap-4 md:items-center md:text-center">
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-charcoal text-warm-gold ring-8 ring-sage-white">
                  <Icon name={(["heart", "leaf", "cap"] as const)[i]} className="h-6 w-6" />
                </span>
                <h3 className="font-display text-2xl font-bold">{dm.title[lang]}</h3>
                <p className="max-w-sm leading-relaxed">{dm.text[lang]}</p>
                <Link href={p(dm.href)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-sage-ink underline decoration-warm-gold decoration-2 underline-offset-8 hover:text-charcoal">
                  {[t.nav.departments, t.nav.research, t.nav.academy][i]} <Arrow />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values (a ruled list, not cards) beside the five pillars on forest */}
      <section aria-labelledby="values" className="bg-sage-mist py-20 md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16`}>
          <div className="flex flex-col gap-8">
            <h2 id="values" className={`reveal ${h2Class}`}>{about.valuesTitle[lang]}</h2>
            <dl className="grid border-t border-sage-line sm:grid-cols-2 sm:gap-x-10">
              {values.map((v, i) => (
                <div key={v.title.en} style={d((i % 2) * 80)} className="reveal flex flex-col gap-1 border-b border-sage-line py-5">
                  <dt className="font-display text-lg font-bold text-charcoal">{v.title[lang]}</dt>
                  <dd className="leading-relaxed">{v.text[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div style={d(120)} className="reveal on-dark self-start rounded-[2rem] bg-charcoal p-8 text-sage-white sm:p-10">
            <h2 className="font-display text-2xl font-bold text-white">{about.pillarsTitle[lang]}</h2>
            <ol className="mt-6 flex flex-col">
              {pillars.map((pl, i) => (
                <li key={pl.en} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-white/10 py-4 first:border-t-0">
                  <span className="font-display text-xl font-bold text-warm-gold">{nf.format(i + 1)}</span>
                  <span className="leading-relaxed text-sage-white/90">{pl[lang]}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Founder & leadership */}
      <section aria-labelledby="leadership" className="py-20 md:py-28">
        <div className={`${container} flex flex-col gap-10`}>
          <h2 id="leadership" className={`reveal ${h2Class}`}>{about.leadershipTitle[lang]}</h2>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <article className="reveal grid overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-sage-line sm:grid-cols-[0.8fr_1.2fr]">
              <div className="relative aspect-[4/5] sm:aspect-auto">
                <FadeImage src={photo("portrait")} alt={t.home.founderAlt} fill sizes="(min-width: 640px) 20rem, 100vw" className="object-cover object-top" />
              </div>
              <div className="flex flex-col items-start gap-4 p-7 sm:p-9">
                <h3 className="font-display text-2xl font-bold">{founder.name[lang]}</h3>
                <p className="font-semibold text-sage-ink">{founder.role[lang]}</p>
                <ul className="flex flex-col gap-2">
                  {founder.qualifications.map((q) => (
                    <li key={q.en} className="flex gap-2.5"><Icon name="cap" className="mt-0.5 h-5 w-5 shrink-0 text-deep-sage" />{q[lang]}</li>
                  ))}
                </ul>
                <p className="leading-relaxed">{founder.bio[1][lang]}</p>
                <Link href={p("/about/founder")} className={`mt-auto ${outline}`}>{t.home.founderCta} <Arrow /></Link>
              </div>
            </article>
            <article style={d(120)} className="reveal flex flex-col gap-4 rounded-[2rem] bg-sage-mist p-7 ring-1 ring-sage-line sm:p-9">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-deep-sage ring-1 ring-sage-line"><Icon name="user" className="h-7 w-7" /></span>
              <h3 className="font-display text-2xl font-bold">{founder.coFounder.name[lang]}</h3>
              <Pending label={founder.coFounder.pending[lang]} />
            </article>
          </div>
        </div>
      </section>

      {/* Facilities: what runs today vs what is planned, never mixed */}
      <section id="facilities" aria-labelledby="facilities-title" className="scroll-mt-24 bg-sage-mist py-20 md:py-28">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="reveal flex max-w-3xl flex-col gap-4">
            <h2 id="facilities-title" className={h2Class}>{about.facilitiesTitle[lang]}</h2>
            <p className="text-lg leading-relaxed">{about.facilitiesText[lang]}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {([["current", about.currentTitle, about.current, "check"], ["planned", about.plannedTitle, about.planned, "clock"]] as const).map(([key, title, items, icon], i) => (
              <div key={key} style={d(i * 120)} className={`reveal flex flex-col gap-5 rounded-[2rem] p-7 sm:p-9 ${key === "current" ? "bg-white shadow-soft ring-1 ring-sage-line" : "border-2 border-dashed border-deep-sage"}`}>
                <h3 className="flex items-center gap-3 font-display text-2xl font-bold">
                  <span className={`grid h-10 w-10 place-items-center rounded-full ${key === "current" ? "bg-charcoal text-sage-white" : "bg-white text-charcoal ring-1 ring-deep-sage"}`}><Icon name={icon} className="h-5 w-5" /></span>
                  {title[lang]}
                </h3>
                <ul className="flex flex-col gap-3">
                  {items.map((x) => (
                    <li key={x.en} className="flex gap-3 leading-relaxed text-charcoal"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-deep-sage" />{x[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Pending label={about.facilitiesPending[lang]} className="reveal" />
          <div className="reveal flex max-w-3xl flex-col gap-3 pt-4">
            <h3 className="font-display text-2xl font-bold">{about.futureTitle[lang]}</h3>
            <p className="text-lg leading-relaxed">{about.future[lang]}</p>
          </div>
        </div>
      </section>

      {/* Positioning statement */}
      <section aria-label={identity.name[lang]} className="py-20 md:py-28">
        <div className={`${container} reveal mx-auto flex max-w-4xl flex-col items-center gap-6 text-center`}>
          <Icon name="leaf" className="h-8 w-8 text-deep-sage" />
          <p className="font-display text-2xl leading-snug text-charcoal sm:text-3xl rtl:leading-[2.1]">{about.closing[lang]}</p>
          <p className="font-semibold text-sage-ink">{identity.tagline[lang]}</p>
        </div>
      </section>
    </>
  );
}
