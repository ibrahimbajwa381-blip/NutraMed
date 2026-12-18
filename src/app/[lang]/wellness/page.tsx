import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { photo } from "@/lib/content";
import { wellness } from "@/lib/institution";
import { ButtonLink } from "@/components/ui/Button";
import { FadeImage } from "@/components/ui/FadeImage";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero, Pending, container, h2Class } from "@/components/ui/Section";

export const generateMetadata = () => metaFor("wellness", "/wellness");

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const icons: IconName[] = ["pulse", "leaf", "alert", "chart", "users", "clock"];

// The founder's real community work (client photographs).
const outreach = [
  { slug: "medical-camp-team", en: "Free medical camp", ur: "مفت طبی کیمپ" },
  { slug: "pink-ribbon-seminar", en: "Pink Ribbon breast-cancer awareness", ur: "پنک ربن: بریسٹ کینسر آگاہی" },
  { slug: "ramadan-diabetes-talk", en: "Ramadan and diabetes talk", ur: "رمضان اور ذیابیطس پر لیکچر" },
  { slug: "know-your-status", en: "Know Your Status drive", ur: "نو یور اسٹیٹس مہم" },
];

/** Preventive Wellness (brief, Part 7 page 7): lifestyle topics, community outreach, reviewed articles to come. */
export default async function Wellness() {
  const { lang, t } = await getI18n();

  return (
    <>
      <PageHero title={wellness.title[lang]} text={wellness.intro[lang]} image={photo("medical-camp-team")} imageFocus="object-[50%_40%]" full={false} />

      <section aria-label={t.meta.wellness.title} className="py-20 md:py-28">
        <ul className={`${container} grid border-t border-sage-line sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3`}>
          {wellness.topics.map((tp, i) => (
            <li key={tp.title.en} style={d((i % 3) * 80)} className="reveal flex gap-4 border-b border-sage-line py-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage-mist text-deep-sage"><Icon name={icons[i]} className="h-6 w-6" /></span>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-display text-xl font-bold">{tp.title[lang]}</h2>
                <p className="leading-relaxed">{tp.text[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="outreach" className="bg-sage-mist py-20 md:py-28">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="reveal flex max-w-3xl flex-col gap-4">
            <h2 id="outreach" className={h2Class}>{wellness.outreachTitle[lang]}</h2>
            <p className="text-lg leading-relaxed">{wellness.outreach[lang]}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {outreach.map((o, i) => (
              <li key={o.slug} style={d(i * 80)} className="reveal">
                <figure className="flex flex-col gap-3">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] shadow-soft">
                    <FadeImage src={photo(o.slug)} alt={o[lang]} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                  </div>
                  <figcaption className="font-semibold text-charcoal">{o[lang]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="articles" className="py-20 md:py-28">
        <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-start`}>
          <div className="reveal flex flex-col gap-5">
            <h2 id="articles" className={h2Class}>{wellness.articlesTitle[lang]}</h2>
            <Pending label={wellness.articlesPending[lang]} />
          </div>
          <div style={d(120)} className="reveal on-dark flex flex-col items-start gap-4 rounded-[2rem] bg-charcoal p-8 text-sage-white sm:p-10">
            <h2 className="font-display text-2xl font-bold text-white">{t.home.ctaTitle}</h2>
            <p className="leading-relaxed text-sage-white/90">{t.home.ctaText}</p>
            <ButtonLink href={`${localePath(lang, "/contact")}#appointment`} className="mt-2">{t.home.primaryCta}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
