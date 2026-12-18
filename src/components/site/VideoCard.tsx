"use client";

import { useState } from "react";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { embedUrl, isVideoFile } from "@/lib/video";

/** Facade: loads the iframe only on click (NFR-01). With no URL yet, shows a placeholder. */
export function VideoCard({ url, title, playLabel, soonLabel, tone, poster }: { url: string; title: string; playLabel: string; soonLabel: string; tone: number; poster?: string }) {
  const [playing, setPlaying] = useState(false);
  const file = url ? isVideoFile(url) : false;
  const src = file ? url : url ? embedUrl(url) : null;

  return (
    <figure className="reveal overflow-hidden rounded-card bg-white shadow-soft ring-1 ring-sage-line">
      <div className="relative aspect-video">
        {playing && src && file ? (
          // Portrait phone clips sit centred on a dark backdrop instead of being cropped.
          <video src={src} poster={poster} controls autoPlay playsInline preload="metadata" title={title} className="absolute inset-0 h-full w-full bg-charcoal object-contain" />
        ) : playing && src ? (
          <iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
        ) : (
          <>
            {/* Artwork sets its own `relative`, so position it via a wrapper or it collapses to zero height. */}
            <div className="absolute inset-0">
              <Artwork src={poster} alt="" tone={tone + 1} className="h-full w-full" sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
            <div className="absolute inset-0 grid place-items-center">
              {src ? (
                <button type="button" onClick={() => setPlaying(true)} className="grid h-16 w-16 place-items-center rounded-full bg-charcoal text-sage-white shadow-lift hover:bg-sage-ink">
                  <Icon name="play" className="h-7 w-7 translate-x-0.5" label={`${playLabel}: ${title}`} />
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-pill bg-sage-white px-4 py-2 text-sm font-semibold text-charcoal shadow-soft">
                  <Icon name="video" className="h-4 w-4" />
                  {soonLabel}
                </span>
              )}
            </div>
          </>
        )}
      </div>
      <figcaption className="p-5 font-semibold">{title}</figcaption>
    </figure>
  );
}
