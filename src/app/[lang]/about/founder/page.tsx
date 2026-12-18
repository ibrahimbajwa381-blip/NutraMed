import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { photo } from "@/lib/content";
import { published } from "@/lib/published";
import { profile } from "@/lib/profile";
import { founder, research, webp } from "@/lib/institution";
import { FadeImage } from "@/components/ui/FadeImage";
import { Icon } from "@/components/ui/Icon";
import { Pending, container, h2Class } from "@/components/ui/Section";
import { SocialLinks } from "@/components/site/SocialLinks";
import { Timeline } from "@/components/site/Timeline";

export const generateMetadata = () => metaFor("founder", "/about/founder");

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// Real photographs from the client (Healthcare Expo 2025, Jinnah University for Women); captions say where, not what NutraMed offers.
const moments = [
  { src: webp("founder-expo-talk"), en: "Speaking at Healthcare Expo & Conference 2025, Karachi", ur: "ہیلتھ کیئر ایکسپو اینڈ کانفرنس 2025، کراچی میں خطاب" },
  { src: webp("expo-award"), en: "Recognition at Healthcare Expo 2025", ur: "ہیلتھ کیئر ایکسپو 2025 میں پذیرائی" },
  { src: webp("juw-eastern-medicine-clinic"), en: "Eastern Medicine Clinic team, Jinnah University for Women", ur: "ایسٹرن میڈیسن کلینک کی ٹیم، جناح یونیورسٹی برائے خواتین" },
  { src: webp("academic-visit"), en: "Academic visit, Department of Eastern Medicine", ur: "علمی دورہ، شعبۂ مشرقی طب" },
];

/** Founder & Leadership (brief, Part 7 page 3): photograph, biography, qualifications, full profile, publications, milestones. */
export default async function Founder() {
  const { lang, t } = await getI18n();
  const milestones = await published("milestones");

  return (
    <>
      {/* Hero: portrait beside name, role, qualifications and biography */}
      <section aria-labelledby="founder-title" className="on-dark relative isolate -mt-[4.5rem] overflow-hidden bg-gradient-to-b from-sage-ink to-charcoal pb-16 pt-32 text-sage-white md:pb-24 md:pt-40">
        <span aria-hidden className="absolute -top-32 end-1/4 -z-10 h-96 w-[40rem] rounded-full bg-sage/15 blur-3xl" />
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <figure className="rise relative mx-auto w-full max-w-sm lg:max-w-none">
            <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-warm-gold/30 rtl:-translate-x-4" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
              <FadeImage src={photo("portrait")} alt={t.home.founderAlt} fill priority sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover object-top" />
            </div>
          </figure>
          <div className="flex flex-col items-start gap-5">
            <p style={d(60)} className="rise text-sm font-semibold uppercase tracking-[0.18em] text-warm-gold rtl:text-base rtl:tracking-normal">{t.meta.founder.title}</p>
            <h1 id="founder-title" style={d(100)} className="rise font-display text-[clamp(2.4rem,5.5vw,4.25rem)] font-bold leading-[1.06] text-white">{founder.name[lang]}</h1>
            <p style={d(160)} className="rise text-xl font-semibold text-cream">{founder.role[lang]}</p>
            <ul style={d(220)} className="rise flex flex-wrap gap-2.5">
              {founder.qualifications.map((q) => (
                <li key={q.en} className="inline-flex items-center gap-2 rounded-pill bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20">
                  <Icon name="cap" className="h-4 w-4 text-warm-gold" />{q[lang]}
                </li>
              ))}
            </ul>
            {founder.bio.slice(1).map((x, i) => (
              <p key={i} style={d(280 + i * 60)} className="rise max-w-2xl leading-relaxed text-sage-white/90">{x[lang]}</p>
            ))}
            <div style={d(460)} className="rise pt-2"><SocialLinks lang={lang} t={t} onDark /></div>
          </div>
        </div>
      </section>

      {/* Leadership statement and publications */}
      <section aria-labelledby="leadership-title" className="py-20 md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div className="reveal flex flex-col gap-5">
            <h2 id="leadership-title" className={h2Class}>{founder.title[lang]}</h2>
            <p className="text-xl leading-relaxed text-charcoal">{founder.bio[0][lang]}</p>
            <p className="text-lg leading-relaxed">{founder.bio[3][lang]}</p>
          </div>
          <div style={d(120)} className="reveal flex flex-col gap-4 rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-sage-line sm:p-9">
            <Icon name="book" className="h-8 w-8 text-deep-sage" />
            <h3 className="font-display text-2xl font-bold">{research.publicationsTitle[lang]}</h3>
            <p className="leading-relaxed">{research.publications[lang]}</p>
            <p className="pt-2 text-sm font-semibold text-sage-ink">{research.profilesLabel[lang]}</p>
            <SocialLinks lang={lang} t={t} />
          </div>
        </div>
      </section>

      {/* Full profile, as supplied: native disclosure, keyboard friendly */}
      <section aria-labelledby="profile-title" className="bg-sage-mist py-20 md:py-28">
        <div className={`${container} grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16`}>
          <h2 id="profile-title" className={`reveal ${h2Class} lg:sticky lg:top-28 lg:self-start`}>
            {founder.profileTitle[lang]}
          </h2>
          <div className="flex flex-col gap-3">
            {profile.map((sec, i) => (
              <details key={sec.id} open={i === 0} className="reveal group rounded-2xl bg-white ring-1 ring-sage-line open:shadow-soft">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-4 font-display text-lg font-bold text-charcoal focus-visible:ring-3 focus-visible:ring-sage-ink/70 [&::-webkit-details-marker]:hidden">
                  {sec.title[lang]}
                  <Icon name="plus" className="h-5 w-5 shrink-0 text-sage-ink transition-transform group-open:rotate-45 motion-reduce:transition-none" />
                </summary>
                <div className="flex flex-col gap-4 px-6 pb-6 leading-relaxed">
                  {sec.body[lang].map((b, j) =>
                    typeof b === "string" ? (
                      <p key={j}>{b}</p>
                    ) : (
                      <ul key={j} className="flex flex-col gap-2">
                        {b.map((li) => <li key={li} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-deep-sage" />{li}</li>)}
                      </ul>
                    ),
                  )}
                  {sec.pending && <Pending label={t.common.contentPending} />}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Moments: real photographs */}
      <section aria-label={founder.photosLabel[lang]} className="py-20 md:py-28">
        <ul className={`${container} grid gap-5 sm:grid-cols-2 lg:grid-cols-4`}>
          {moments.map((m, i) => (
            <li key={m.src} style={d(i * 80)} className="reveal">
              <figure className="flex flex-col gap-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-soft">
                  <FadeImage src={m.src} alt={m[lang]} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                </div>
                <figcaption className="text-sm leading-relaxed text-charcoal">{m[lang]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* Milestones (edited in the admin's Founder milestones) */}
      <section id="milestones" aria-labelledby="milestones-title" className="scroll-mt-24 bg-sage-mist py-20 md:py-28">
        <div className={`${container} flex flex-col gap-12`}>
          <h2 id="milestones-title" className={`reveal ${h2Class}`}>{t.journey.title}</h2>
          <Timeline items={milestones} lang={lang} t={t} />
        </div>
      </section>

      {/* Leadership team */}
      <section aria-labelledby="team-title" className="py-20 md:py-24">
        <div className={`${container} grid items-center gap-6 md:grid-cols-[auto_1fr]`}>
          <span className="grid h-20 w-20 place-items-center rounded-full bg-sage-mist text-deep-sage ring-1 ring-sage-line"><Icon name="user" className="h-8 w-8" /></span>
          <div className="flex flex-col gap-3">
            <h2 id="team-title" className="font-display text-2xl font-bold">{founder.coFounder.name[lang]}</h2>
            <Pending label={founder.coFounder.pending[lang]} />
          </div>
        </div>
      </section>
    </>
  );
}
