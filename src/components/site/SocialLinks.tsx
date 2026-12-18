import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries/en";
import { socialNames as names } from "@/lib/site";
import { siteSettings } from "@/lib/published";
import { Icon } from "@/components/ui/Icon";

/** Official brand colours. ResearchGate's teal is too light for a white glyph (2:1), so its icon is dark. */
const brand: Record<keyof typeof names, { background: string; color?: string }> = {
  linkedin: { background: "#0A66C2" },
  researchgate: { background: "#00CCBB", color: "#062B28" },
  scholar: { background: "#4285F4" },
  publons: { background: "#336699" },
  scopus: { background: "#E9711C" },
  facebook: { background: "#1877F2" },
  instagram: { background: "radial-gradient(circle at 30% 107%, #FDF497 0%, #FD5949 45%, #D6249F 60%, #285AEB 90%)" },
  youtube: { background: "#FF0000" },
  tiktok: { background: "#000000" },
};

/** Real links once supplied; until then a non-interactive icon marked "link pending". */
export async function SocialLinks({ t, onDark }: { lang: Locale; t: Dict; onDark?: boolean }) {
  const settings = await siteSettings();
  const chip = `grid place-items-center rounded-full text-white ${onDark ? "h-10 w-10 ring-1 ring-sage-white/20" : "h-11 w-11"}`;
  return (
    <ul className="flex flex-wrap gap-2" aria-label={t.contact.socials}>
      {(Object.keys(names) as (keyof typeof names)[]).map((k) => {
        const url = settings.socials[k];
        return (
          <li key={k}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" style={brand[k]} className={`${chip} transition hover:brightness-110 hover:-translate-y-0.5`}>
                <Icon name={k} label={names[k]} />
              </a>
            ) : (
              <span style={brand[k]} className={`${chip} opacity-60`} title={`${names[k]} — ${t.common.linkPending}`}>
                <Icon name={k} label={`${names[k]} — ${t.common.linkPending}`} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
