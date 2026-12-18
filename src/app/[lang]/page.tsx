import Link from "next/link";
import { localePath } from "@/lib/i18n";
import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { img, photo } from "@/lib/content";
import { published, siteSettings } from "@/lib/published";
import { siteUrl } from "@/lib/site";
import { departments, founder, identity, regimentalTherapies } from "@/lib/institution";

import { FadeImage } from "@/components/ui/FadeImage";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/Section";
import { DeptBadge } from "@/components/ui/Badge";
import { NewsList } from "@/components/site/NewsList";

export const generateMetadata = () => metaFor("home", "");

const h2 = "font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.08] text-balance";
const outlineDark = "inline-flex min-h-12 items-center gap-2 rounded-pill border border-white/40 px-6 font-semibold text-white transition-colors hover:border-white hover:bg-white/10";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const Arrow = () => <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />;
// hero hub cards, in the order of t.home.hub: clinical care, research, education, collaboration
const hubTargets = ["#departments", "#research", "#education", "#collaboration"];

/*
 * Home: the NutraMed hub. The whole page sits on the hero's deep forest; white panels and photos carry the contrast.
 * One moving element per section (DR-02): the hero's front hub card floats;
 * everything else only fades in on scroll. Copy follows the brief's Part 5; the closing call to action is the site-wide CtaBand.
 */
export default async function Home() {
  const { lang, t } = await getI18n();
  const h = t.home;
  const p = (path: string) => localePath(lang, path);
  const nf = new Intl.NumberFormat(lang === "ur" ? "ur-PK" : "en", { minimumIntegerDigits: 2 });
  const settings = await siteSettings();
  const latest = (await published("news")).slice(0, 3);
  // Structured data (brief 9.5): only facts the brief confirms, no ratings or accreditation.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: identity.name.en,
    alternateName: "NutraMed",
    description: t.meta.home.description,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    telephone: "+92-321-6809475",
    email: settings.email,
    address: { "@type": "PostalAddress", streetAddress: settings.address.en.replace(/, Bahawalpur$/, ""), addressLocality: "Bahawalpur", addressRegion: "Punjab", addressCountry: "PK" },
    founder: { "@type": "Person", name: founder.name.en },
    slogan: identity.tagline.en,
  };

  return (
    <div className="on-dark overflow-clip rounded-b-[2.5rem] bg-forest-deep text-cream md:rounded-b-[4rem]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      {/* Hero: herbal still-life under a deep-forest wash; copy on the reading side, the four strands of the hub stacked in depth on the other */}
      <section aria-labelledby="home-title" className="on-dark relative isolate -mt-[4.5rem] flex min-h-svh items-center overflow-hidden rounded-b-[2.5rem] bg-forest-deep text-cream md:rounded-b-[4rem] lg:h-svh lg:max-h-svh">
        <FadeImage src={img("/images/services/natural-medicine.jpg")} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[75%_50%] rtl:object-[25%_50%] rtl:-scale-x-100" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/90 to-forest-deep/40 rtl:bg-gradient-to-l max-lg:via-forest-deep/85 max-lg:to-forest-deep/80" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-forest-deep/80 to-transparent" />

        <div className={`${container} grid w-full items-center gap-12 pb-24 pt-32 md:pb-32 md:pt-40 lg:pb-12 lg:pt-28 lg:grid-cols-[1.2fr_0.8fr]`}>
          <div className="flex flex-col items-start gap-6">
            <p className="rise inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-cream rtl:text-sm rtl:tracking-normal">
              <span aria-hidden className="h-px w-8 bg-warm-gold" />
              {h.eyebrow}
            </p>
            <h1 id="home-title" style={d(80)} className="rise font-display text-[clamp(2.4rem,6vw,4.75rem)] font-bold leading-[1.06] tracking-tight text-balance text-white rtl:lg:text-[3.25rem] rtl:lg:leading-[1.7]">
              {h.titleLead}{" "}
              <span className="relative inline-block text-warm-gold">
                {h.titleAccent}
                <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-1.5 start-0 h-3 w-full text-warm-gold/70">
                  <path d="M3 10C60 3 140 2 197 8" stroke="currentColor" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              {h.titleTail && ` ${h.titleTail}`}
            </h1>
            <p style={d(160)} className="rise max-w-xl text-lg font-semibold leading-relaxed text-white md:text-xl">{h.lead}</p>
            <p style={d(200)} className="rise max-w-xl leading-relaxed text-cream/85">{h.text}</p>
            <div style={d(240)} className="rise flex flex-wrap gap-3 pt-2">
              <ButtonLink href={`${p("/contact")}#appointment`}>
                <Icon name="clock" className="h-5 w-5" />
                {h.primaryCta}
              </ButtonLink>
              <Link href={p("/departments")} className={outlineDark}>{h.departmentsCta} <Arrow /></Link>
            </div>
            <ul style={d(320)} className="rise flex flex-wrap gap-x-8 gap-y-2 pt-1">
              {[[p("/research"), h.researchLink], [p("/academy"), h.educationLink]].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-cream underline decoration-warm-gold decoration-2 underline-offset-8 hover:text-white">
                    {label} <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* the hub: four glass cards stepping back in depth, each jumping to its strand below; only the front one floats */}
          <nav aria-label={h.hubLabel} className="relative hidden h-[28rem] lg:block">
            <p aria-hidden className="absolute end-0 top-0 text-sm font-semibold text-cream/80">{h.hubLabel}</p>
            {h.hub.map((label, i) => {
              const front = i === h.hub.length - 1;
              return (
                <a
                  key={label}
                  href={hubTargets[i]}
                  style={{ insetInlineEnd: `${(h.hub.length - 1 - i) * 2.5}rem`, top: `${2.5 + i * (lang === "ur" ? 6.25 : 5.5)}rem`, zIndex: i }}
                  className={`group absolute w-64 rounded-3xl p-5 shadow-lift ring-1 backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-warm-gold ${front ? "float bg-white text-charcoal ring-white" : "bg-forest-deep/70 text-white ring-white/20 hover:bg-forest-deep/90 hover:ring-warm-gold/60"}`}
                >
                  <span className={`font-display text-sm font-bold ${front ? "text-deep-sage" : "text-warm-gold"}`}>{nf.format(i + 1)}</span>
                  <span className="mt-1 flex items-center justify-between gap-3 font-display text-2xl font-bold rtl:text-xl rtl:leading-[1.6]">
                    {label}
                    <span className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"><Arrow /></span>
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Welcome: layered photos (depth from overlap and shadow) beside the introduction */}
      <section aria-labelledby="home-intro" className="py-20 md:py-28">
        <div className={`${container} grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
          <div className="reveal relative mx-auto w-full max-w-md pb-16 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
              <FadeImage src={photo("exhibition-stall")} alt="" fill sizes="(min-width: 1024px) 32rem, 90vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-2 -end-4 w-1/2 overflow-hidden rounded-[1.5rem] shadow-lift ring-8 ring-forest-deep sm:-end-10">
              <div className="relative aspect-square">
                <FadeImage src={photo("students-outdoor")} alt="" fill sizes="16rem" className="object-cover" />
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-5">
            <h2 id="home-intro" style={d(80)} className={`reveal ${h2}`}>{h.introTitle}</h2>
            <p style={d(140)} className="reveal max-w-xl text-xl leading-relaxed text-white">{h.introText[0]}</p>
            {h.introText.slice(1).map((para, i) => (
              <p key={i} style={d(180 + i * 60)} className="reveal max-w-xl leading-relaxed">{para}</p>
            ))}
            <Link href={p("/about")} style={d(360)} className={`reveal mt-2 ${outlineDark}`}>{h.introCta} <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* Vision and mission: a forest panel with a white panel stepping over its edge */}
      <section aria-label={`${h.visionTitle} · ${h.missionTitle}`} className="py-20 md:py-28">
        <div className={`${container} grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-0`}>
          <div className="reveal on-dark relative rounded-[2rem] bg-charcoal p-8 text-sage-white sm:p-12 lg:pe-24">
            <Icon name="eye" className="h-8 w-8 text-warm-gold" />
            <h2 className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-warm-gold rtl:text-base rtl:tracking-normal">{h.visionTitle}</h2>
            <p className="mt-4 font-display text-2xl leading-snug text-white sm:text-3xl rtl:text-xl rtl:leading-[2.2] rtl:sm:text-2xl">{h.visionText}</p>
          </div>
          <div style={d(140)} className="reveal relative rounded-[2rem] bg-white p-8 shadow-lift ring-1 ring-sage-line sm:p-12 lg:-ms-16">
            <Icon name="flag" className="h-8 w-8 text-deep-sage" />
            <h2 className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-sage-ink rtl:text-base rtl:tracking-normal">{h.missionTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal sm:text-xl rtl:leading-[2.1]">{h.missionText}</p>
          </div>
        </div>
      </section>

      {/* Clinical departments: an editorial index, numbered, rather than a card grid */}
      <section id="departments" aria-labelledby="home-clinical" className="scroll-mt-24 py-20 md:py-28">
        <div className={`${container} flex flex-col gap-12`}>
          <div className="reveal grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <h2 id="home-clinical" className={h2}>
              {h.clinicalTitle.map((line, i) => (
                <span key={line} className={`block ${i === 1 ? "text-warm-gold" : ""}`}>{line}</span>
              ))}
            </h2>
            <p className="max-w-xl text-lg leading-relaxed">{h.clinicalText}</p>
          </div>
          <ol className="grid border-t border-white/15 md:grid-cols-2 md:gap-x-12">
            {departments.filter((dep) => dep.onHome).map((dep, i) => (
              <li key={dep.slug} style={d((i % 2) * 80)} className="reveal border-b border-white/15">
                <Link href={p(`/departments/${dep.slug}`)} className="group grid grid-cols-[3rem_1fr] gap-x-4 py-7">
                  <span className="font-display text-2xl font-bold text-warm-gold">{nf.format(i + 1)}</span>
                  <div className="flex flex-col items-start gap-1.5">
                    <h3 className="text-xl font-bold text-white decoration-warm-gold decoration-2 underline-offset-4 group-hover:underline">{dep.title[lang]}</h3>
                    <p className="leading-relaxed">{dep.summary[lang]}</p>
                    <span className="pt-1"><DeptBadge status={dep.status} labels={t.common} /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
          <ButtonLink href={p("/services")} className="reveal self-start">{h.clinicalCta} <Arrow /></ButtonLink>
        </div>
      </section>

      {/* Research: forest band, statement beside a specimen card of interests */}
      <section id="research" aria-labelledby="home-research" className="on-dark relative isolate scroll-mt-24 overflow-hidden py-20 text-sage-white md:py-28">
        <span aria-hidden className="absolute -bottom-40 start-1/3 -z-10 h-96 w-96 rounded-full bg-sage/20 blur-3xl" />
        <div className={`${container} grid items-start gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div className="reveal flex flex-col items-start gap-5 lg:sticky lg:top-28">
            <h2 id="home-research" className={`${h2} text-white`}>{h.researchTitle}</h2>
            <p className="max-w-xl text-xl font-semibold leading-relaxed text-white">{h.researchText[0]}</p>
            <p className="max-w-xl text-lg leading-relaxed text-sage-white/85">{h.researchText[1]}</p>
            <p className="max-w-xl border-s-2 border-warm-gold ps-4 leading-relaxed text-sage-white/85">{h.researchGoal}</p>
            <ButtonLink href={p("/research")} className="mt-2">{h.researchCta} <Arrow /></ButtonLink>
          </div>
          <div style={d(140)} className="reveal rounded-[2rem] bg-white/[0.06] p-7 ring-1 ring-white/15 sm:p-9">
            <h3 className="font-bold text-white">{h.researchListTitle}</h3>
            <ul className="mt-5 flex flex-col">
              {h.researchItems.map((item) => (
                <li key={item} className="flex gap-4 border-t border-white/10 py-4 text-sage-white/90 first:border-t-0">
                  <Icon name="leaf" className="mt-1 h-5 w-5 shrink-0 text-warm-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Education: photo beside the proposed activities as pills, on a warm wash */}
      <section id="education" aria-labelledby="home-education" className="scroll-mt-24 py-20 md:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
          <div className="reveal relative overflow-hidden rounded-[2rem] shadow-lift ring-8 ring-white">
            <div className="relative aspect-[4/3] lg:aspect-[5/6]">
              <FadeImage src={photo("students-assessment")} alt="" fill sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="flex flex-col items-start gap-5">
            <h2 id="home-education" style={d(80)} className={`reveal ${h2}`}>
              {h.educationTitle.map((line, i) => (
                <span key={line} className={`block ${i === 1 ? "text-warm-gold" : ""}`}>{line}</span>
              ))}
            </h2>
            <p style={d(120)} className="reveal max-w-xl text-lg leading-relaxed">{h.educationText}</p>
            <h3 style={d(160)} className="reveal pt-2 font-bold">{h.educationListTitle}</h3>
            <div style={d(180)} className="reveal w-full rounded-[1.5rem] bg-white p-5">
              <p className="font-display font-bold text-charcoal">{h.regimentalLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-x-1.5 gap-y-2">
                {regimentalTherapies.map((r) => (
                  <li key={r.name.en} title={r.text[lang]} className="inline-flex items-center gap-1.5 rounded-pill bg-sage-mist px-3 py-1 text-sm font-semibold text-charcoal"><Icon name={r.icon} className="h-4 w-4 text-deep-sage" />{r.name[lang]}</li>
                ))}
              </ul>
            </div>
            <ul style={d(200)} className="reveal flex flex-wrap gap-2.5">
              {h.educationItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 rounded-pill bg-white px-4 py-2 text-[0.95rem] font-semibold text-charcoal shadow-soft ring-1 ring-sage-line">
                  <Icon name="check" className="h-4 w-4 text-deep-sage" />
                  {item.replace(/[.۔]$/, "")}
                </li>
              ))}
            </ul>
            <p style={d(240)} className="reveal flex max-w-xl gap-3 pt-2 text-[0.95rem] leading-relaxed">
              <Icon name="alert" className="mt-1 h-5 w-5 shrink-0 text-warm-gold" />
              {h.educationNote}
            </p>
            <Link href={p("/academy")} style={d(280)} className={`reveal mt-2 ${outlineDark}`}>{h.educationCta} <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* Founder: copy beside a portrait on an offset frame; the frame tilts on hover (this section's one 3D element) */}
      <section aria-labelledby="home-founder" className="py-20 md:py-28">
        <div className={`${container} grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20`}>
          <div className="flex flex-col items-start gap-5">
            <h2 id="home-founder" className={`reveal ${h2}`}>{founder.title[lang]}</h2>
            {founder.bio.map((para, i) => (
              <p key={i} style={d(80 + i * 60)} className={`reveal max-w-xl leading-relaxed ${i === 0 ? "text-xl text-white" : ""}`}>{para[lang]}</p>
            ))}
            <Link href={p("/about/founder")} style={d(360)} className={`reveal mt-2 ${outlineDark}`}>{h.founderCta} <Arrow /></Link>
          </div>
          <figure className="reveal group relative mx-auto w-full max-w-sm [perspective:900px] lg:max-w-none">
            <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-white/10 rtl:-translate-x-4" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-sage-line transition-transform duration-500 ease-out group-hover:[transform:rotateY(-5deg)_rotateX(3deg)] motion-reduce:transition-none motion-reduce:group-hover:transform-none">
              <div className="relative aspect-[4/5]">
                <FadeImage src={photo("hero")} alt={h.founderAlt} fill sizes="(min-width: 1024px) 30rem, 90vw" className="object-cover object-top" />
              </div>
              <figcaption className="bg-white p-4 sm:absolute sm:inset-x-4 sm:bottom-4 sm:rounded-2xl sm:bg-white/95 text-sm font-semibold text-charcoal shadow-soft">
                <span className="block font-display text-lg font-bold">{founder.name[lang]}</span>
                {founder.role[lang]}
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* Collaboration: statement beside a list of interests in one white panel */}
      <section id="collaboration" aria-labelledby="home-collab" className="scroll-mt-24 py-20 md:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
          <div className="reveal flex flex-col items-start gap-5">
            <h2 id="home-collab" className={h2}>{h.collabTitle}</h2>
            <p className="max-w-xl text-lg leading-relaxed">{h.collabText}</p>
            <ButtonLink href={`${p("/collaborations")}#enquire`} className="mt-2">{h.collabCta} <Arrow /></ButtonLink>
          </div>
          <div style={d(140)} className="reveal rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-sage-line sm:p-9">
            <h3 className="font-bold text-charcoal">{h.collabListTitle}</h3>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {h.collabItems.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-charcoal">
                  <span aria-hidden className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage-mist text-deep-sage"><Icon name="check" className="h-3.5 w-3.5" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Latest news (admin: News & Events) */}
      {latest.length > 0 && (
        <section aria-labelledby="home-news" className="py-20 md:py-28">
          <div className={`${container} flex flex-col gap-10`}>
            <div className="reveal flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="home-news" className={h2}>{h.newsTitle}</h2>
              <Link href={p("/news")} className={outlineDark}>{h.newsCta} <Arrow /></Link>
            </div>
            <NewsList items={latest} lang={lang} t={t} />
          </div>
        </section>
      )}
    </div>
  );
}
