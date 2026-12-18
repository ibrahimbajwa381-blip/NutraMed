import { getI18n } from "@/lib/dictionaries";
import { metaFor } from "@/lib/seo";
import { img } from "@/lib/content";
import { published } from "@/lib/published";
import { Gallery } from "@/components/site/Gallery";
import { NewsList } from "@/components/site/NewsList";
import { VideoCard } from "@/components/site/VideoCard";
import { PageHero, container, h2Class } from "@/components/ui/Section";

export const generateMetadata = () => metaFor("news", "/news");

/** News & Events (brief, Part 7 page 10): announcements (admin: News & Events), photo gallery and videos. */
export default async function News() {
  const { lang, t } = await getI18n();
  const [items, gallery, categories, videos] = await Promise.all([published("news"), published("gallery"), published("categories"), published("videos")]);

  return (
    <>
      <PageHero title={t.meta.news.title} text={t.news.intro} image={img("/images/photos/herbal-clinic-team-2.jpg")} imageFocus="object-[50%_45%]" full={false} />

      <section aria-labelledby="announcements" className="py-20 md:py-28">
        <div className={`${container} flex flex-col gap-10`}>
          <h2 id="announcements" className={`reveal ${h2Class}`}>{t.news.announcements}</h2>
          {items.length ? <NewsList items={items} lang={lang} t={t} /> : <p className="text-lg">{t.news.empty}</p>}
        </div>
      </section>

      <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-24 bg-sage-mist py-20 md:py-28">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="reveal flex max-w-3xl flex-col gap-4">
            <h2 id="gallery-title" className={h2Class}>{t.news.galleryTitle}</h2>
            <p className="text-lg leading-relaxed">{t.news.galleryIntro}</p>
          </div>
          <Gallery items={gallery} categories={categories} lang={lang} g={t.gallery} photoPending={t.common.photoPending} />
        </div>
      </section>

      {videos.length > 0 && (
        <section aria-labelledby="videos" className="py-20 md:py-28">
          <div className={`${container} flex flex-col gap-10`}>
            <div className="reveal flex max-w-3xl flex-col gap-4">
              <h2 id="videos" className={h2Class}>{t.gallery.videos}</h2>
              <p className="text-lg leading-relaxed">{t.gallery.videosIntro}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {videos.slice(0, 3).map((v, i) => (
                <VideoCard key={v.id} url={v.url} title={v.title[lang]} playLabel={t.gallery.play} soonLabel={t.gallery.videoSoon} tone={i} poster={v.poster} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
