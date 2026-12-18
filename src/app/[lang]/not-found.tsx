import NextLink from "next/link";
import { localePath } from "@/lib/i18n";
import { getI18n } from "@/lib/dictionaries";
import { navKeys } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/Section";
import { BackButton } from "@/components/site/BackButton";

/** FR-12: branded, bilingual 404. */
export default async function NotFound() {
  const { lang, t } = await getI18n();
  const n = t.notFound;
  return (
    <section className="relative overflow-hidden">
      <div className={`${container} relative flex flex-col items-center gap-6 py-20 text-center md:py-28`}>
        <p aria-hidden className="font-display text-[7rem] font-bold leading-none text-deep-sage sm:text-[10rem]">{n.code}</p>
        <h1 className="font-display text-4xl font-bold text-balance sm:text-5xl">{n.title}</h1>
        <p className="max-w-lg text-lg text-charcoal/85">{n.text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href={localePath(lang)}><Icon name="home" />{n.home}</ButtonLink>
          <BackButton label={n.back} fallback={localePath(lang)} />
        </div>
        <nav aria-label={t.footer.explore} className="mt-6">
          <ul className="flex flex-wrap justify-center gap-2">
            {navKeys.slice(1).map(([path, key]) => (
              <li key={key}>
                <NextLink href={localePath(lang, path)} className="inline-flex min-h-11 items-center rounded-pill bg-white px-4 text-sm font-medium text-charcoal ring-1 ring-deep-sage hover:bg-sage-mist">{t.nav[key]}</NextLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
