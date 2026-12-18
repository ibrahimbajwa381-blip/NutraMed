import Link from "next/link";
import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { photo } from "@/lib/content";
import { legalKeys } from "@/lib/site";
import { patientResources as pr } from "@/lib/institution";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero, container, h2Class } from "@/components/ui/Section";
import { SafetyPanel } from "@/components/site/SafetyPanel";

export const generateMetadata = () => metaFor("patientResources", "/patient-resources");

const stepIcons: IconName[] = ["mail", "phone", "pulse", "heart"];
const sectionIcons: Record<string, IconName> = {
  assessment: "search", history: "book", medicines: "mortar", hijama: "cupping",
  "natural-medicine-safety": "leaf", rights: "hand", referral: "users", privacy: "shield",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Patient Resources (brief, Part 7 page 9): booking, assessment, disclosure, procedure safety, rights, referral, FAQs. */
export default async function PatientResources() {
  const { lang, t } = await getI18n();
  const p = (path: string) => localePath(lang, path);
  const nf = new Intl.NumberFormat(lang === "ur" ? "ur-PK" : "en", { minimumIntegerDigits: 2 });
  const policies = legalKeys.filter(([, k]) => ["patientRights", "appointmentPolicy", "privacy", "disclaimer"].includes(k));

  return (
    <>
      <PageHero title={pr.title[lang]} text={pr.intro[lang]} image={photo("regimental-assessment-desk")} imageFocus="object-center" full={false} />

      {/* How to book */}
      <section aria-labelledby="book" className="py-20 md:py-28">
        <div className={`${container} flex flex-col gap-12`}>
          <div className="reveal flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="book" className={h2Class}>{pr.stepsTitle[lang]}</h2>
            <ButtonLink href={`${p("/contact")}#appointment`} variant="dark">{t.nav.book} <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" /></ButtonLink>
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pr.steps.map((s, i) => (
              <li key={s.title.en} style={d(i * 80)} className="reveal flex flex-col gap-3 border-t-2 border-charcoal pt-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-mist text-sage-ink ring-1 ring-sage-line"><Icon name={stepIcons[i] ?? "check"} className="h-6 w-6" /></span>
                  <span className="font-display text-sm font-bold text-sage-ink">{nf.format(i + 1)}</span>
                </div>
                <h3 className="font-display text-xl font-bold">{s.title[lang]}</h3>
                <p className="leading-relaxed">{s.text[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Guidance, with a jump list */}
      <section className="bg-sage-mist py-20 md:py-28">
        <div className={`${container} grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16`}>
          <nav aria-label={pr.title[lang]} className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
              {pr.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex min-h-11 items-center gap-2.5 rounded-pill bg-white px-4 text-[0.95rem] text-charcoal ring-1 ring-sage-line hover:bg-sage-white lg:rounded-xl lg:bg-transparent lg:ring-0 lg:hover:bg-white"><Icon name={sectionIcons[s.id] ?? "leaf"} className="h-4 w-4 shrink-0 text-sage-ink" />{s.title[lang]}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-5">
            {pr.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="reveal scroll-mt-28 rounded-[1.75rem] bg-white p-7 shadow-soft ring-1 ring-sage-line sm:p-9">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage-mist text-sage-ink"><Icon name={sectionIcons[s.id] ?? "leaf"} className="h-6 w-6" /></span>
                  <h2 id={`${s.id}-h`} className="pt-2 font-display text-2xl font-bold">{s.title[lang]}</h2>
                </div>
                <p className="mt-4 text-lg leading-relaxed">{s.body[lang]}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section aria-labelledby="faq" className="py-20 md:py-28">
        <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <div className="reveal flex flex-col gap-6">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-mist text-sage-ink"><Icon name="quote" className="h-6 w-6" /></span>
            <h2 id="faq" className={h2Class}>{pr.faqTitle[lang]}</h2>
            <ul className="flex flex-col gap-2">
              {policies.map(([path, key]) => (
                <li key={key}><Link href={p(path)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-sage-ink underline decoration-warm-gold decoration-2 underline-offset-8">{t.meta[key].title} <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" /></Link></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            {pr.faqs.map((f) => (
              <details key={f.q.en} className="reveal group rounded-2xl bg-white ring-1 ring-sage-line open:shadow-soft">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold text-charcoal [&::-webkit-details-marker]:hidden">
                  {f.q[lang]}
                  <Icon name="plus" className="h-5 w-5 shrink-0 text-sage-ink transition-transform group-open:rotate-45 motion-reduce:transition-none" />
                </summary>
                <p className="px-6 pb-5 leading-relaxed">{f.a[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className={`${container} pb-16 md:pb-20`}>
        <SafetyPanel lang={lang} />
      </div>
    </>
  );
}
