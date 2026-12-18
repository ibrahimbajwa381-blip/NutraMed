"use client";

import Image, { type ImageProps } from "next/image";

/**
 * next/image that fades (and slightly sharpens) in once loaded instead of popping in.
 * Hidden only while scripting is on, so photos never stay invisible without JavaScript.
 * The loaded flag lives on the <img> as data-loaded (no React state, no re-render), and the ref
 * catches images that finished loading before hydration, when onLoad would never fire.
 */
export function FadeImage({ className = "", onLoad, alt, ...props }: ImageProps) {
  const mark = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth) img.dataset.loaded = "";
  };
  return (
    <Image
      {...props}
      alt={alt}
      ref={mark}
      onLoad={(e) => {
        e.currentTarget.dataset.loaded = "";
        onLoad?.(e);
      }}
      className={`transition-[opacity,filter,scale] duration-700 ease-out motion-reduce:transition-none [@media(scripting:enabled)]:not-data-loaded:scale-[1.02] [@media(scripting:enabled)]:not-data-loaded:opacity-0 [@media(scripting:enabled)]:not-data-loaded:blur-sm ${className}`}
    />
  );
}
