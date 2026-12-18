import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { notFound } from "next/navigation";
import "../globals.css";
import { dirOf, isLocale, locales, localePath } from "@/lib/i18n";
import { dictFor } from "@/lib/dictionaries";
import { siteUrl, whatsappLink } from "@/lib/site";
import { siteSettings } from "@/lib/published";
import { Header } from "@/components/site/Header";
import { CtaBand } from "@/components/site/CtaBand";
import { Footer } from "@/components/site/Footer";
import { RevealObserver } from "@/components/site/RevealObserver";
import { Tracker } from "@/components/site/Tracker";
import { Icon } from "@/components/ui/Icon";
import { script, manrope, nastaliq, heading } from "@/lib/fonts";


export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const l = await langParam();
  const m = dictFor(isLocale(l) ? l : "en").meta;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: m.home.title, template: `%s · ${m.siteName}` },
    description: m.home.description,
  };
}

export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await langParam();
  if (!isLocale(lang)) notFound();
  const t = dictFor(lang);
  const settings = await siteSettings();
  const wa = whatsappLink(t.common.whatsappMessage, settings.whatsapp);

  return (
    <html lang={lang} dir={dirOf(lang)} data-scroll-behavior="smooth" className={`${script.variable} ${manrope.variable} ${nastaliq.variable} ${heading.variable}`} suppressHydrationWarning>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> */}
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <a href="#main" className="skip-link rounded-pill bg-charcoal px-4 py-2 text-sage-white">{t.nav.skip}</a>

        {/* FR-32 announcement bar */}
        {settings.announcement.active && settings.announcement[lang] && (
          <p className="bg-charcoal px-4 py-2 text-center text-sm text-sage-white">{settings.announcement[lang]}</p>
        )}

        <Header lang={lang} nav={t.nav} whatsappHref={wa} whatsappLabel={t.common.chatWhatsapp} siteName={t.meta.siteName} tagline={t.meta.tagline} />
        <main id="main" className="flex-1">{children}</main>
        <CtaBand t={t} contactHref={localePath(lang, "/contact")} />
        <Footer lang={lang} t={t} />
        <RevealObserver />
        <Tracker />

        {/* FR-04 floating WhatsApp button: WhatsApp green, a shade darker than #25D366 so the white glyph keeps 3:1 */}
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 end-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#1da851] text-white shadow-lift ring-4 ring-white transition-transform hover:scale-105 hover:bg-[#178a43] motion-reduce:hover:scale-100"
        >
          <Icon name="whatsapp" className="h-7 w-7" label={t.common.chatWhatsapp} />
        </a>
      </body>
    </html>
  );
}
