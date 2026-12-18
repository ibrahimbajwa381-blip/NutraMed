"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { localePath, switchLocalePath, type Locale } from "@/lib/i18n";
import { navKeys } from "@/lib/site";
import type { Dict } from "@/lib/dictionaries/en";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { container } from "@/components/ui/Section";

type Props = { lang: Locale; nav: Dict["nav"]; whatsappHref: string; whatsappLabel: string; siteName: string; tagline: string };

// Desktop bar: Home is the logo; these four sit in the bar and the rest go under "More". The mobile menu lists all ten.
const mainPaths = ["/about", "/departments", "/research", "/academy"];

export function Header({ lang, nav, whatsappHref, whatsappLabel, siteName, tagline }: Props) {
  const pathname = usePathname() ?? localePath(lang);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const other: Locale = lang === "en" ? "ur" : "en";

  // Close the mobile menu on Escape (links close it on click).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!more) return;
    const close = (e: MouseEvent) => !(e.target as Element).closest("#more-menu, [aria-controls='more-menu']") && setMore(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [more]);

  const links = navKeys.map(([path, key]) => {
    const href = localePath(lang, path);
    const active = path === "" ? pathname === href : pathname.startsWith(href);
    return { href, label: nav[key], active };
  });

  const switcher = (
    <Link
      href={switchLocalePath(pathname, other)}
      hrefLang={other}
      // A prefetch of unprefixed English URLs from /ur loops forever (the router reads /about as [lang]=about).
      prefetch={false}
      lang={other}
      aria-label={nav.languageLabel}
      onClick={() => setOpen(false)}
      className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-pill border border-current/30 px-3.5 text-sm font-semibold max-sm:px-3 max-[359px]:px-2! hover:bg-white/10 ${other === "ur" ? "font-urdu" : "latin font-sans"}`}
    >
      <Icon name="globe" className="h-4 w-4 max-sm:hidden" />
      {nav.language}
    </Link>
  );

  const main = links.filter((_, i) => mainPaths.includes(navKeys[i][0]));
  const extra = links.filter((_, i) => navKeys[i][0] !== "" && !mainPaths.includes(navKeys[i][0]));
  const bookHref = `${localePath(lang, "/contact")}#appointment`;
  const linkClass =
    "relative inline-flex min-h-10 items-center whitespace-nowrap px-3 text-[0.95rem] font-medium text-white/80 transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-white after:transition-transform hover:text-white hover:after:scale-x-100 aria-[current=page]:font-semibold aria-[current=page]:text-white aria-[current=page]:after:scale-x-100";

  return (
    <header className="on-dark sticky top-0 z-40 pt-2 text-white">
      <div className={container}>
      {/* floating pill nav (after the client's reference); 0.5rem + 4rem keeps the 4.5rem height heroes tuck under */}
      <div className="flex h-16 items-center justify-between gap-2 sm:gap-3 rounded-pill bg-charcoal/85 pe-2 ps-5 shadow-lift max-sm:ps-3 ring-1 ring-white/10 backdrop-blur-md sm:-mx-4 sm:ps-7">
        <Link href={localePath(lang)} className="min-w-0 xl:shrink-0" aria-label={siteName}>
          <Logo name={siteName} tagline={tagline} onDark compactOnXl />
        </Link>

        <nav aria-label={nav.primary} className="hidden xl:block">
          <ul className="flex items-center gap-0.5 xl:gap-2">
            {main.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={l.active ? "page" : undefined} className={linkClass}>{l.label}</Link>
              </li>
            ))}
            <li className="relative" onKeyDown={(e) => e.key === "Escape" && setMore(false)}>
              <button type="button" aria-expanded={more} aria-controls="more-menu" onClick={() => setMore((v) => !v)} className={`${linkClass} gap-1.5 ${extra.some((l) => l.active) ? "text-white!" : ""}`}>
                {nav.more}
                <Icon name="chevron" className={`h-3.5 w-3.5 transition-transform ${more ? "-rotate-90" : "rotate-90"}`} />
              </button>
              {more && (
                <ul id="more-menu" className="absolute end-0 top-full mt-4 flex w-64 flex-col rounded-2xl bg-white p-2 text-charcoal shadow-lift ring-1 ring-sage-line">
                  {extra.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={() => setMore(false)} aria-current={l.active ? "page" : undefined} className="flex min-h-11 items-center rounded-xl px-4 text-charcoal hover:bg-sage-mist aria-[current=page]:bg-sage-mist aria-[current=page]:font-semibold">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 max-sm:gap-1.5 max-[359px]:gap-1">
          {switcher}
          <Link
            href={localePath(lang, "/account")}
            aria-label={nav.account}
            title={nav.account}
            aria-current={/\/(account|dashboard)$/.test(pathname) ? "page" : undefined}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-current/30 hover:bg-white/10 aria-[current=page]:bg-white/15 max-sm:hidden"
          >
            <Icon name="user" className="h-5 w-5" />
          </Link>
          <Link href={bookHref} className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-pill bg-warm-gold px-6 text-[0.95rem] font-semibold text-charcoal shadow-soft transition-colors hover:bg-white max-sm:px-4 xl:max-[1440px]:px-4">
            <span className="sm:max-xl:hidden min-[1440px]:hidden">{nav.bookShort}</span>
            <span className="max-sm:hidden xl:max-[1439px]:hidden">{nav.book}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-pill border border-white/30 text-white hover:bg-white/10 xl:hidden"
          >
            <Icon name="menu" label={nav.openMenu} />
          </button>
        </div>
      </div>
      </div>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={nav.menu} className="fixed inset-0 z-50 xl:hidden">
          <div className="absolute inset-0 bg-charcoal/60" onClick={() => setOpen(false)} aria-hidden />
          <div className="absolute inset-y-0 end-0 flex w-full max-w-sm flex-col overflow-y-auto bg-sage-white p-5 text-charcoal shadow-lift">
            <div className="mb-6 flex items-center justify-between">
              <Logo name={siteName} tagline={tagline} />
              <button type="button" autoFocus onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white text-charcoal shadow-soft">
                <Icon name="close" label={nav.closeMenu} />
              </button>
            </div>
            <nav aria-label={nav.primary}>
              <ul className="flex flex-col gap-1">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={l.active ? "page" : undefined}
                      className="flex min-h-12 items-center justify-between rounded-xl px-4 text-lg text-charcoal hover:bg-sage-mist aria-[current=page]:bg-sage-mist aria-[current=page]:font-semibold"
                    >
                      {l.label}
                      <Icon name="chevron" className="h-4 w-4 text-sage-ink rtl:rotate-180" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <Link href={bookHref} onClick={() => setOpen(false)} className={buttonClass("dark")}>
                <Icon name="clock" />
                {nav.book}
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
                <Icon name="whatsapp" />
                {whatsappLabel}
              </a>
              <div className="flex gap-3">
                {switcher}
                <Link href={localePath(lang, "/account")} onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-current/30 px-3.5 text-sm font-semibold">
                  <Icon name="user" className="h-4 w-4" />
                  {nav.account}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
