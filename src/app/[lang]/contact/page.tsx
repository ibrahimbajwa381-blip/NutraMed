import Link from "next/link";
import { img } from "@/lib/content";
import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";
import { siteSettings } from "@/lib/published";
import { departments } from "@/lib/institution";
import { Artwork } from "@/components/ui/Artwork";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero, container } from "@/components/ui/Section";
import { AppointmentForm, ContactForm } from "@/components/site/Forms";
import { SocialLinks } from "@/components/site/SocialLinks";

export const generateMetadata = () => metaFor("contact", "/contact");

/*
 * Contact & Appointments (brief, Part 7 page 11). The appointment request form is the main path,
 * with call and WhatsApp beside it; the general enquiry form sits below. Course and partnership
 * enquiries live on their own pages and are linked here.
 */
export default async function Contact() {
  const { lang, t } = await getI18n();
  const c = t.contact;
  const p = (path: string) => localePath(lang, path);
  const settings = await siteSettings();
  const tel = `tel:${settings.phone.replace(/\s/g, "")}`;
  const bookable = departments.filter((d) => d.status === "operational").map((d) => ({ value: d.slug, label: d.title[lang] }));
  const rows: { label: string; value: string; href?: string; icon: IconName }[] = [
    { label: c.phone, value: settings.phone, href: tel, icon: "phone" },
    { label: c.email, value: settings.email, href: `mailto:${settings.email}`, icon: "mail" },
    { label: c.address, value: settings.address[lang], icon: "pin" },
  ];

  return (
    <>
      <PageHero title={c.title} text={c.intro} image={img("/images/contact-hero.jpg")} imageFocus="object-[55%_60%]" full={false} />

      <section className="py-16 md:py-24">
        <div className={`${container} grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]`}>
          {/* Appointment request */}
          <div id="appointment" className="reveal flex scroll-mt-28 flex-col gap-8 rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-sage-line sm:p-10 lg:p-12">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-3xl font-bold">{c.appointmentTitle}</h2>
              <p className="flex gap-2 text-charcoal/85"><Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-deep-sage" />{c.appointmentText}</p>
            </div>
            <AppointmentForm f={t.form} departments={bookable} />
          </div>

          {/* Talk to us + details */}
          <aside className="on-dark relative isolate flex flex-col gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-charcoal via-olive-ink to-sage-ink p-7 text-sage-white sm:p-10 lg:sticky lg:top-28 lg:self-start">
            <div aria-hidden className="absolute -end-24 -top-24 -z-10 h-72 w-72 rounded-full border border-sage/20" />
            <div className="flex flex-col gap-3">
              <h2 className="font-display text-2xl font-bold text-white">{c.whatsappTitle}</h2>
              <p className="leading-relaxed text-sage-white/90">{c.whatsappText}</p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink href={whatsappLink(t.common.whatsappMessage, settings.whatsapp)} variant="light" className="flex-1"><Icon name="whatsapp" />{c.whatsapp}</ButtonLink>
                {settings.phone && <ButtonLink href={tel} className="flex-1"><Icon name="phone" />{c.call}</ButtonLink>}
              </div>
            </div>
            <div className="flex flex-col gap-5 border-t border-sage-white/15 pt-7">
              <h2 className="font-display text-xl font-bold text-white">{c.infoTitle}</h2>
              <dl className="flex flex-col gap-5">
                {rows.map((r) => (
                  <div key={r.label} className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sage-white/10 text-sage ring-1 ring-sage-white/15"><Icon name={r.icon} /></span>
                    <div className="min-w-0">
                      <dt className="text-sm text-sage-white/80">{r.label}</dt>
                      <dd className="mt-0.5 break-words">
                        {!r.value ? <span className="italic text-sage-white/80">{t.common.toBeProvided}</span> : r.href ? <a href={r.href} dir="ltr" className="font-semibold text-white underline-offset-4 hover:underline">{r.value}</a> : <span className="font-semibold text-white">{r.value}</span>}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-col gap-3 border-t border-sage-white/15 pt-6">
              <p className="text-sm font-semibold text-sage-white/90">{c.socials}</p>
              <SocialLinks lang={lang} t={t} onDark />
            </div>
          </aside>
        </div>
      </section>

      {/* General enquiry + routes to the other forms */}
      <section className="bg-sage-mist py-16 md:py-24">
        <div className={`${container} grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]`}>
          <div className="reveal flex flex-col gap-5">
            <h2 className="font-display text-2xl font-bold">{c.otherTitle}</h2>
            <ul className="flex flex-col gap-3">
              {[[p("/academy#enquire"), c.courseLink, "cap"], [p("/collaborations#enquire"), c.collabLink, "users"]].map(([href, label, icon]) => (
                <li key={href}>
                  <Link href={href} className="flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-white px-5 py-3 font-semibold text-charcoal shadow-soft ring-1 ring-sage-line hover:ring-deep-sage">
                    <span className="flex items-center gap-3"><Icon name={icon as IconName} className="h-5 w-5 text-deep-sage" />{label}</span>
                    <Icon name="arrow" className="h-4 w-4 text-sage-ink rtl:rotate-180" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div id="enquiry" className="reveal flex scroll-mt-28 flex-col gap-6 rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-sage-line sm:p-10">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-bold">{c.formTitle}</h2>
              <p className="text-charcoal/85">{c.formText}</p>
            </div>
            <ContactForm f={t.form} />
          </div>
        </div>
      </section>

      <section aria-label={c.mapTitle} className="py-16 md:py-20">
        <div className={`${container} reveal overflow-hidden rounded-[2rem] shadow-soft`}>
          {settings.mapUrl ? (
            <iframe src={settings.mapUrl} title={c.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[4/3] w-full border-0 sm:aspect-[16/7]" />
          ) : (
            <Artwork alt={c.mapTitle} caption={c.mapPending} tone={1} className="aspect-[16/9] sm:aspect-[16/6]" />
          )}
        </div>
      </section>
    </>
  );
}
