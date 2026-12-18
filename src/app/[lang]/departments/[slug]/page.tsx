import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";
import { siteSettings } from "@/lib/published";
import { departmentBySlug, departments, deptPage, patientResources, regimentalTherapies, safety } from "@/lib/institution";
import { DeptBadge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PageHero, container } from "@/components/ui/Section";

export const generateStaticParams = () => departments.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/departments/[slug]">) {
  const dep = departmentBySlug((await params).slug);
  return metaFor("departments", `/departments/${dep?.slug ?? ""}`, dep && ((l) => ({ title: dep.title[l], description: dep.summary[l] })));
}

const h2 = "font-display text-2xl font-bold sm:text-3xl";

/*
 * One clinical department, in the brief's fixed nine-part format (Part 6): introduction, scope and objective,
 * services, suitability and assessment, safety, team, appointments, FAQs, related resources.
 */
export default function Department({ params }: PageProps<"/[lang]/departments/[slug]">) {
  // params awaited inside Suspense so navigation is instant (partialPrefetching); fallback holds the hero's space.
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-sage-white" />}>
      <DepartmentBody params={params} />
    </Suspense>
  );
}

async function DepartmentBody({ params }: Pick<PageProps<"/[lang]/departments/[slug]">, "params">) {
  const { lang, t } = await getI18n();
  const dep = departmentBySlug((await params).slug);
  if (!dep) notFound();
  const p = (path: string) => localePath(lang, path);
  const { whatsapp } = await siteSettings();
  const open = dep.status === "operational";
  const i = departments.indexOf(dep);
  const next = departments[(i + 1) % departments.length];

  const toc = [
    ["intro", dep.title[lang]],
    ["services", dep.focusTitle[lang]],
    ["suitability", deptPage.suitabilityTitle[lang]],
    ["safety", deptPage.safetyTitle[lang]],
    ["team", deptPage.teamTitle[lang]],
    ["appointments", deptPage.appointmentTitle[lang]],
    ["faq", deptPage.faqTitle[lang]],
  ] as const;

  return (
    <>
      <PageHero title={dep.title[lang]} text={dep.summary[lang]} image={dep.image} imageFocus="object-center" full={false}>
        <div className="rise mt-6 flex flex-wrap items-center gap-3" style={{ "--d": "200ms" } as React.CSSProperties}>
          <span className="inline-flex rounded-pill bg-white p-1 shadow-soft"><DeptBadge status={dep.status} labels={t.common} /></span>
          <span className="text-sm text-sage-white/90">{deptPage.statusHelp[dep.status][lang]}</span>
        </div>
      </PageHero>

      <div className={`${container} grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_20rem] lg:gap-16`}>
        <article className="flex min-w-0 flex-col gap-14">
          {/* 1–2 · introduction, scope and objective */}
          <section id="intro" aria-labelledby="intro-h" className="reveal flex scroll-mt-28 flex-col gap-4">
            <h2 id="intro-h" className="sr-only">{dep.title[lang]}</h2>
            {dep.intro.map((x, k) => <p key={k} className={`leading-relaxed ${k === 0 ? "text-xl text-charcoal" : "text-lg"}`}>{x[lang]}</p>)}
            <div className="mt-2 rounded-[1.5rem] bg-sage-mist p-6 ring-1 ring-sage-line">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-sage-ink rtl:text-base rtl:tracking-normal">{deptPage.objective[lang]}</h3>
              <p className="mt-2 text-lg leading-relaxed text-charcoal">{dep.objective[lang]}</p>
            </div>
          </section>

          {dep.notice && (
            <p role="note" className="reveal flex gap-3 rounded-[1.5rem] border-2 border-clay bg-white p-6 leading-relaxed text-charcoal">
              <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
              <span><strong className="font-bold">{deptPage.important[lang]}: </strong>{dep.notice[lang]}</span>
            </p>
          )}

          {/* 3 · services */}
          <section id="services" aria-labelledby="services-h" className="reveal flex scroll-mt-28 flex-col gap-5">
            <h2 id="services-h" className={h2}>{dep.focusTitle[lang]}</h2>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {dep.focus.map((f) => (
                <li key={f.en} className="flex gap-3 leading-relaxed text-charcoal"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-deep-sage" />{f[lang]}</li>
              ))}
            </ul>
            {dep.slug === "regimental-therapies" && (
              <dl className="mt-4 grid border-t border-sage-line sm:grid-cols-2 sm:gap-x-8">
                {regimentalTherapies.map((r) => (
                  <div key={r.name.en} className="flex flex-col gap-1 border-b border-sage-line py-4">
                    <dt className="flex items-center gap-3 font-display text-lg font-bold text-charcoal"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage-mist text-deep-sage"><Icon name={r.icon} className="h-5 w-5" /></span>{r.name[lang]}</dt>
                    <dd className="leading-relaxed">{r.text[lang]}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>

          {/* 4 · suitability and assessment */}
          <section id="suitability" aria-labelledby="suit-h" className="reveal flex scroll-mt-28 flex-col gap-4">
            <h2 id="suit-h" className={h2}>{deptPage.suitabilityTitle[lang]}</h2>
            <p className="text-lg leading-relaxed">{deptPage.suitability[lang]}</p>
          </section>

          {/* 5 · safety and contraindications */}
          <section id="safety" aria-labelledby="safety-h" className="reveal on-dark flex scroll-mt-28 flex-col gap-5 rounded-[2rem] bg-charcoal p-7 text-sage-white sm:p-10">
            <h2 id="safety-h" className={`${h2} text-white`}>{deptPage.safetyTitle[lang]}</h2>
            {dep.safety.map((x) => <p key={x.en} className="text-lg leading-relaxed text-white">{x[lang]}</p>)}
            <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {safety.points.map((pt) => (
                <li key={pt.en} className="flex gap-3 leading-relaxed text-sage-white/90"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-warm-gold" />{pt[lang]}</li>
              ))}
            </ul>
            <p className="flex gap-3 font-semibold leading-relaxed text-white"><Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-warm-gold" />{safety.warning[lang]}</p>
          </section>

          {/* 6 · team */}
          <section id="team" aria-labelledby="team-h" className="reveal flex scroll-mt-28 flex-col gap-4">
            <h2 id="team-h" className={h2}>{deptPage.teamTitle[lang]}</h2>
            <p className="text-lg leading-relaxed">{deptPage.team[lang]}</p>
            <Link href={p("/about/founder")} className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-sage-ink underline decoration-warm-gold decoration-2 underline-offset-8">{t.meta.founder.title} <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" /></Link>
          </section>

          {/* 7 · appointments: only operational departments take bookings */}
          <section id="appointments" aria-labelledby="appt-h" className="reveal flex scroll-mt-28 flex-col items-start gap-4 rounded-[2rem] bg-sage-mist p-7 ring-1 ring-sage-line sm:p-10">
            <h2 id="appt-h" className={h2}>{deptPage.appointmentTitle[lang]}</h2>
            <p className="text-lg leading-relaxed">{open ? deptPage.appointmentOpen[lang] : deptPage.appointmentClosed[lang]}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <ButtonLink href={`${p("/contact")}#${open ? "appointment" : "enquiry"}`} variant="dark">{open ? t.nav.book : t.contact.formTitle} <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" /></ButtonLink>
              <ButtonLink href={whatsappLink(`${t.common.whatsappMessage} (${dep.title[lang]})`, whatsapp)} variant="secondary"><Icon name="whatsapp" className="h-5 w-5" />{t.common.chatWhatsapp}</ButtonLink>
            </div>
          </section>

          {/* 8 · FAQs */}
          <section id="faq" aria-labelledby="faq-h" className="reveal flex scroll-mt-28 flex-col gap-4">
            <h2 id="faq-h" className={h2}>{deptPage.faqTitle[lang]}</h2>
            <div className="flex flex-col gap-3">
              {patientResources.faqs.slice(0, 4).map((f) => (
                <details key={f.q.en} className="group rounded-2xl bg-white ring-1 ring-sage-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold text-charcoal [&::-webkit-details-marker]:hidden">
                    {f.q[lang]}
                    <Icon name="plus" className="h-5 w-5 shrink-0 text-sage-ink transition-transform group-open:rotate-45 motion-reduce:transition-none" />
                  </summary>
                  <p className="px-6 pb-5 leading-relaxed">{f.a[lang]}</p>
                </details>
              ))}
            </div>
          </section>

          {/* 9 · related patient resources */}
          <section aria-labelledby="res-h" className="reveal flex flex-col gap-4">
            <h2 id="res-h" className={h2}>{deptPage.resourcesTitle[lang]}</h2>
            <ul className="flex flex-wrap gap-2.5">
              {patientResources.sections.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <Link href={`${p("/patient-resources")}#${s.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-pill bg-white px-4 py-2 font-semibold text-charcoal shadow-soft ring-1 ring-sage-line hover:bg-sage-mist">
                    <Icon name="book" className="h-4 w-4 text-deep-sage" />{s.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* On this page + next department; sticky on desktop */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <nav aria-label={dep.title[lang]} className="hidden rounded-[1.5rem] bg-white p-5 shadow-soft ring-1 ring-sage-line lg:block">
            <ul className="flex flex-col">
              {toc.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className="flex min-h-10 items-center rounded-xl px-3 text-[0.95rem] text-charcoal hover:bg-sage-mist">{label}</a></li>
              ))}
            </ul>
          </nav>
          <Link href={p(`/departments/${next.slug}`)} className="group flex flex-col gap-2 rounded-[1.5rem] bg-charcoal p-6 text-sage-white">
            <span className="text-sm text-sage-white/80">{deptPage.next[lang]}</span>
            <span className="font-display text-xl font-bold text-white">{next.title[lang]}</span>
            <DeptBadge status={next.status} labels={t.common} />
          </Link>
          <Link href={p("/departments")} className="inline-flex min-h-11 items-center gap-2 font-semibold text-sage-ink">
            <Icon name="back" className="h-4 w-4 rtl:rotate-180" />{deptPage.all[lang]}
          </Link>
        </aside>
      </div>
    </>
  );
}
