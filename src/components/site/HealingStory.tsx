"use client";

import { useEffect, useRef, useState } from "react";

type Chapter = { title: string; text: string };

/**
 * Scroll-driven 3D story of Dr. Aymen's specialty. The section is tall; its inner stage sticks to the
 * viewport while scroll progress drives the camera. three.js loads only here, after hydration.
 * Without WebGL the chapter text still works on its own.
 */
export function HealingStory({ title, hint, label, chapters }: { title: string; hint: string; label: string; chapters: Chapter[] }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = section.current!;
    const cv = canvas.current!;
    let story: Awaited<ReturnType<typeof import("./healing-story-scene")["createHealingStory"]>> | undefined;
    let visible = false;
    let cancelled = false;

    const progress = () => {
      const r = el.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    };
    const onScroll = () => {
      const p = progress();
      story?.setProgress(p);
      setActive(Math.min(chapters.length - 1, Math.floor(p * chapters.length)));
    };
    const ro = new ResizeObserver(([e]) => story?.resize(e.contentRect.width, e.contentRect.height));
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) story?.start();
      else story?.stop();
    });

    import("./healing-story-scene")
      .then(({ createHealingStory }) => {
        if (cancelled) return;
        story = createHealingStory(cv, {
          reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
          rtl: getComputedStyle(el).direction === "rtl",
          lite: matchMedia("(pointer: coarse)").matches || innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4 || ((navigator as { deviceMemory?: number }).deviceMemory ?? 8) <= 4,
          onLost: () => setReady(false), // GPU reset: hide the canvas, the text chapters still work
        });
        story.resize(cv.clientWidth, cv.clientHeight);
        story.setProgress(progress());
        if (visible) story.start();
        setReady(true);
      })
      .catch(() => {}); // no WebGL: the text chapters remain

    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    ro.observe(cv);
    io.observe(el);
    return () => {
      cancelled = true;
      removeEventListener("scroll", onScroll);
      ro.disconnect();
      io.disconnect();
      story?.dispose();
    };
  }, [chapters.length]);

  return (
    <section ref={section} aria-labelledby="home-story" className="relative h-[560vh] bg-sage-white">
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvas}
          role="img"
          aria-label={label}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 motion-reduce:transition-none ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {/* Soft edge so the scene melts into the sections around it. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-sage-white to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-sage-white to-transparent" />

        <div className="pointer-events-none relative mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-5 pb-5 pt-24 sm:px-8 sm:pb-8 sm:pt-28 lg:justify-center lg:gap-10 lg:pb-0 lg:pt-24 [@media(max-height:500px)]:justify-end [@media(max-height:500px)]:pb-3">
          <div className="max-w-md [@media(max-height:500px)]:hidden">
            <h2 id="home-story" className="font-display text-3xl font-bold leading-tight text-balance sm:text-5xl">{title}</h2>
          </div>

          <div className="w-full max-w-md self-center rounded-card bg-white/85 p-5 shadow-lift sm:p-6 lg:self-start [@media(max-height:500px)]:max-w-xs [@media(max-height:500px)]:self-start [@media(max-height:500px)]:p-4 ring-1 ring-sage-line backdrop-blur-md">
            <ol className="grid">
              {chapters.map((c, i) => (
                <li
                  key={c.title}
                  aria-current={i === active ? "step" : undefined}
                  className={`[grid-area:1/1] transition-all duration-500 motion-reduce:transition-none ${i === active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-ink">
                    {String(i + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-charcoal sm:text-2xl [@media(max-height:500px)]:text-lg">{c.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed sm:text-base [@media(max-height:500px)]:text-sm [@media(max-height:500px)]:leading-snug">{c.text}</p>
                </li>
              ))}
            </ol>
            <div aria-hidden className="mt-4 flex gap-1.5 sm:mt-5 [@media(max-height:500px)]:mt-3">
              {chapters.map((c, i) => (
                <span key={c.title} className={`h-1.5 rounded-pill transition-all duration-500 motion-reduce:transition-none ${i === active ? "w-8 bg-deep-sage" : "w-3 bg-sage-line"}`} />
              ))}
            </div>
            <p className="mt-3 text-sm text-body/90 sm:mt-4 [@media(max-height:500px)]:hidden">{hint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
