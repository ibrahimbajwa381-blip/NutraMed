import { FadeImage } from "@/components/ui/FadeImage";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { LineArt } from "@/components/site/LineArt";

export const container = "mx-auto w-full max-w-[88rem] px-5 sm:px-8";
/** Section heading size shared by the home and inner pages. */
export const h2Class = "font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.1] text-balance";

const surfaces = {
  light: "bg-sage-white",
  white: "bg-white",
  mist: "bg-sage-mist",
  sage: "bg-sage",
  dark: "bg-gradient-to-b from-sage-ink to-charcoal text-sage-white on-dark",
} as const;

export function Section({ surface = "light", className = "", id, children, labelledBy }: { surface?: keyof typeof surfaces; className?: string; id?: string; children: ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${surfaces[surface]} py-20 md:py-28 ${className}`}>
      <div className={container}>{children}</div>
    </section>
  );
}

/** Eyebrow + display heading + intro. `onDark` swaps accent text to sage (5.05:1 on charcoal). */
export function SectionHeading({ id, eyebrow, title, text, align = "start", onDark, as: H = "h2" }: { id?: string; eyebrow?: string; title: string; text?: string; align?: "start" | "center"; onDark?: boolean; as?: "h1" | "h2" }) {
  const center = align === "center" ? "mx-auto text-center items-center" : "";
  return (
    <div className={`reveal flex max-w-2xl flex-col gap-4 ${center}`}>
      {eyebrow && (
        <p className={`inline-flex w-fit items-center rounded-pill px-3.5 py-1 text-xs font-semibold ${onDark ? "bg-sage-white/10 text-sage" : "bg-sage-mist text-sage-ink ring-1 ring-sage-line"}`}>{eyebrow}</p>
      )}
      <H id={id} className={`font-display text-balance ${H === "h1" ? "text-4xl font-bold sm:text-6xl" : "text-3xl font-bold sm:text-4xl"} leading-[1.1]`}>
        {title}
      </H>
      {text && <p className={`text-lg leading-relaxed ${onDark ? "text-sage-white/90" : "text-charcoal/85"}`}>{text}</p>}
    </div>
  );
}

/** Inner-page header: dark teal band under the header, over a tinted photo when one is given (matches the home hero). */
export function PageHero({ eyebrow, title, text, children, image, imageFocus = "object-[50%_22%]", full = true }: { eyebrow?: string; title: string; text?: string; children?: ReactNode; /** fill the screen height (off for short legal pages) */ full?: boolean; /** decorative background photo */ image?: string; /** object-position class aiming the crop at the photo's subject */ imageFocus?: string }) {
  return (
    <section className={`on-dark relative isolate -mt-[4.5rem] flex items-center ${full ? "min-h-svh" : ""} overflow-hidden bg-gradient-to-b from-sage-ink to-charcoal text-sage-white`}>
      {image ? (
        <>
          <FadeImage src={image} alt="" fill priority sizes="100vw" className={`-z-10 object-cover ${imageFocus}`} />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-charcoal/90 via-charcoal/60 to-charcoal/30 rtl:bg-gradient-to-bl" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
        </>
      ) : (
        <>
          <span aria-hidden className="absolute -top-32 end-1/4 -z-10 h-96 w-[40rem] rounded-full bg-sage/15 blur-3xl" />
          <LineArt className="hidden text-white/20 md:block" />
        </>
      )}
      <div className={`${container} relative w-full pb-16 pt-36 md:pb-24 md:pt-44`}>
        <SectionHeading as="h1" onDark eyebrow={eyebrow} title={title} text={text} />
        {children}
      </div>
    </section>
  );
}

/** Clearly-marked slot for content the client hasn't supplied yet. */
export function Pending({ label, className = "" }: { label: string; className?: string }) {
  return (
    <p className={`flex items-start gap-3 rounded-card border-2 border-dashed border-deep-sage bg-white/70 p-5 text-charcoal ${className}`}>
      <Icon name="leaf" className="mt-0.5 h-5 w-5 shrink-0 text-sage-ink" />
      <span>{label}</span>
    </p>
  );
}
