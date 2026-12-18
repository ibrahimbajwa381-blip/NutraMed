import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries/en";
import { legalKeys, navKeys, whatsappLink } from "@/lib/site";
import { siteSettings } from "@/lib/published";
import { departments } from "@/lib/institution";
import { container } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

// Prerendered with the page; the year refreshes whenever the page is rebuilt or revalidated.
async function year() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ lang, t }: { lang: Locale; t: Dict }) {
  const p = (path: string) => localePath(lang, path);
  const settings = await siteSettings();
  const link = "group inline-flex items-center gap-2 whitespace-nowrap text-sage-white/90 transition hover:text-white hover:translate-x-1 rtl:hover:-translate-x-1 motion-reduce:hover:translate-x-0";
  const dot = <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage/40 transition-colors group-hover:bg-sage" />;
  const heading = "mb-5 flex flex-col gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-sage after:h-0.5 after:w-8 after:rounded-full after:bg-deep-sage";
  const details: [string, string, "phone" | "whatsapp" | "mail" | "pin", string?][] = [
    [t.contact.phone, settings.phone, "phone", `tel:${settings.phone.replace(/\s/g, "")}`],
    [t.contact.whatsapp, settings.whatsapp && settings.phone, "whatsapp", whatsappLink(t.common.whatsappMessage, settings.whatsapp)],
    [t.contact.email, settings.email, "mail", `mailto:${settings.email}`],
    [t.contact.address, settings.address[lang], "pin"],
  ];

  return (
    <footer className="on-dark relative overflow-hidden bg-gradient-to-br from-charcoal via-charcoal to-olive-ink text-sage-white">
      <div aria-hidden className="absolute -end-24 -top-24 h-80 w-80 rounded-full border border-sage/15" />
      <div aria-hidden className="absolute -bottom-32 start-1/4 h-72 w-72 rounded-full bg-deep-sage/15 blur-3xl" />
      <svg aria-hidden viewBox="0 0 40 40" className="absolute -bottom-10 end-6 h-64 w-64 text-sage/[0.06]">
        <path d="M19 34C9 32 5 23 7 10c9 1 15 7 14 18" fill="currentColor" />
        <path d="M21 34c10-2 14-11 12-24-9 1-15 7-14 18" fill="currentColor" />
      </svg>
      <div className={`${container} relative grid gap-10 py-16 md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1.2fr_1.3fr] xl:gap-8`}>
        <div className="flex flex-col gap-4">
          <Logo name={t.meta.siteName} tagline={t.meta.tagline} onDark />
          <p className="max-w-sm text-sage-white/90">{t.footer.about}</p>
          <SocialLinks lang={lang} t={t} onDark />
        </div>

        <nav aria-labelledby="f-explore">
          <h2 id="f-explore" className={heading}>{t.footer.explore}</h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-3 xl:grid-cols-1">
            {navKeys.map(([path, key]) => (
              <li key={key}><Link className={link} href={p(path)}>{dot}{t.nav[key]}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{t.footer.departments}</h2>
          <ul className="grid gap-x-5 gap-y-3 sm:grid-cols-2 xl:grid-cols-1">
            {departments.map((d) => (
              <li key={d.slug} className="min-w-0"><Link className={link.replace("whitespace-nowrap", "")} href={p(`/departments/${d.slug}`)}>{dot}{d.title[lang]}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>{t.footer.contact}</h2>
          <ul className="flex flex-col gap-4">
            {details.map(([label, value, icon, href]) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sage-white/10 text-sage ring-1 ring-sage-white/15"><Icon name={icon} className="h-4 w-4" /></span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <span className="sr-only">{label}: </span>
                  {!value ? <span className="text-sage-white/80 italic">{label} — {t.common.toBeProvided}</span> : href ? <a href={href} dir="ltr" className="underline-offset-4 hover:text-white hover:underline">{value}</a> : value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-sage-white/15">
        <div className={`${container} py-8 text-sm text-sage-white/85`}>
          {/* Legal links get their own row: seven titles never fit beside the copyright line */}
          <ul className="flex flex-wrap gap-2" aria-label={t.footer.legal}>
            {legalKeys.map(([path, key]) => (
              <li key={key}>
                <Link className="inline-flex min-h-9 items-center rounded-full px-3.5 ring-1 ring-sage-white/15 transition-colors hover:bg-sage-white/10 hover:text-white hover:ring-sage-white/30" href={p(path)}>{t.meta[key].title}</Link>
              </li>
            ))}
          </ul>
          {/* pe-24 keeps the line clear of the floating WhatsApp button */}
          <div className="mt-6 flex flex-col gap-2 border-t border-sage-white/10 pt-6 pe-24 sm:flex-row sm:items-center sm:justify-between">
            <p>© {await year()} {t.meta.siteName}. {t.footer.rights}</p>
            <p>{t.footer.credit} <a className="font-semibold text-sage-white underline-offset-4 hover:text-white hover:underline" href="https://www.techcognify.com/" target="_blank" rel="noopener" dir="ltr">TechCognify.com</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
