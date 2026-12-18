import { FadeImage } from "@/components/ui/FadeImage";

/*
 * Image slot. Renders the real photo when `src` exists; otherwise a soft gradient
 * placeholder with the leaf mark (no stock photos, no invented imagery). DR-03: the caption sits on a
 * solid chip, never directly on the artwork.
 */
const tones = [
  { bg: "from-sage-mist via-white to-olive/60" },
  { bg: "from-oak/80 via-white to-sage-mist" },
  { bg: "from-olive/70 via-sage-mist to-white" },
] as const;

type Props = {
  src?: string;
  alt: string;
  caption?: string;
  tone?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** show the whole photo (lightbox) instead of cropping it to fill the frame */
  contain?: boolean;
};

export function Artwork({ src, alt, caption, tone = 0, className = "aspect-[4/3]", sizes = "(min-width: 1024px) 33vw, 100vw", priority, contain }: Props) {
  const t = tones[tone % tones.length];
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-sage-mist ${className}`}>
        <FadeImage src={src} alt={alt} fill sizes={sizes} priority={priority} className={contain ? "object-contain" : "object-cover"} />
      </div>
    );
  }
  return (
    <div role="img" aria-label={alt} className={`relative overflow-hidden bg-gradient-to-br ${t.bg} ${className}`}>
      <div aria-hidden className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
      <svg aria-hidden viewBox="0 0 40 40" className="absolute start-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-deep-sage/35">
        <path d="M19 34C9 32 5 23 7 10c9 1 15 7 14 18" fill="currentColor" opacity=".55" />
        <path d="M21 34c10-2 14-11 12-24-9 1-15 7-14 18" fill="currentColor" />
      </svg>
      {caption && (
        <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-pill bg-sage-white/95 px-3 py-1 text-xs font-medium text-charcoal shadow-soft">
          {caption}
        </span>
      )}
    </div>
  );
}
