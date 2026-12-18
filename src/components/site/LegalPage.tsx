import { PageHero, Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

/** Readable legal-document layout. Content is a draft until approved by the client. */
export function LegalPage({ eyebrow, title, banner, sections }: { eyebrow: string; title: string; banner: string; sections: string[][] }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} full={false} />
      <Section surface="white">
        <article className="mx-auto max-w-3xl">
          <p role="note" className="mb-10 flex items-start gap-3 rounded-card border-2 border-dashed border-deep-sage bg-sage-white p-5">
            <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-sage-ink" />
            {banner}
          </p>
          <ol className="flex flex-col gap-10">
            {sections.map(([heading, body], i) => (
              <li key={heading} className="reveal flex gap-5">
                <span aria-hidden className="font-display text-3xl font-bold text-sage-ink">{(i + 1).toString().padStart(2, "0")}</span>
                <div className="flex flex-col gap-2">
                  <h2 className="font-display text-2xl font-bold">{heading}</h2>
                  <p className="text-lg leading-relaxed text-charcoal/90">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>
      </Section>
    </>
  );
}
