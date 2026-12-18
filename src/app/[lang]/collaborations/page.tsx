import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { collaborations, webp } from "@/lib/institution";
import { FadeImage } from "@/components/ui/FadeImage";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero, Pending, container, h2Class } from "@/components/ui/Section";
import { CollaborationForm } from "@/components/site/Forms";

export const generateMetadata = () => metaFor("collaborations", "/collaborations");

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const icons: IconName[] = ["cap", "book", "leaf", "heart", "globe"];

/** Collaborations (brief, Part 7 page 8). No partner is named until an agreement exists. */
export default async function Collaborations() {
  const { lang, t } = await getI18n();

  return (
    <>
      <PageHero title={collaborations.title[lang]} text={collaborations.intro[lang]} image={webp("expo-panel")} imageFocus="object-center" full={false} />

      <section aria-label={t.meta.collaborations.title} className="py-20 md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16`}>
          <ul className="grid border-t border-sage-line sm:grid-cols-2 sm:gap-x-10">
            {collaborations.areas.map((a, i) => (
              <li key={a.title.en} style={d((i % 2) * 80)} className="reveal flex gap-4 border-b border-sage-line py-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sage-mist text-deep-sage"><Icon name={icons[i]} className="h-5 w-5" /></span>
                <div className="flex flex-col gap-1">
                  <h2 className="font-display text-xl font-bold">{a.title[lang]}</h2>
                  <p className="leading-relaxed">{a.text[lang]}</p>
                </div>
              </li>
            ))}
          </ul>
          <div style={d(120)} className="reveal flex flex-col gap-5 self-start rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-sage-line sm:p-9">
            <h2 className="font-bold">{collaborations.interestsTitle[lang]}</h2>
            <ul className="flex flex-col gap-3.5">
              {t.home.collabItems.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-charcoal">
                  <span aria-hidden className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage-mist text-deep-sage"><Icon name="check" className="h-3.5 w-3.5" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="partners" className="bg-sage-mist py-16 md:py-20">
        <div className={`${container} grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]`}>
          <div className="reveal relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-soft">
            <FadeImage src={webp("academic-meeting-2")} alt="" fill sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
          </div>
          <div className="reveal flex flex-col gap-4">
            <h2 id="partners" className={h2Class}>{collaborations.partnersTitle[lang]}</h2>
            <Pending label={collaborations.partnersPending[lang]} />
          </div>
        </div>
      </section>

      <section id="enquire" aria-labelledby="enquire-title" className="scroll-mt-24 py-20 md:py-28">
        <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <div className="reveal flex flex-col gap-4">
            <h2 id="enquire-title" className={h2Class}>{collaborations.formTitle[lang]}</h2>
            <p className="text-lg leading-relaxed">{collaborations.formText[lang]}</p>
          </div>
          <div style={d(120)} className="reveal rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-sage-line sm:p-10">
            <CollaborationForm f={t.form} />
          </div>
        </div>
      </section>
    </>
  );
}
