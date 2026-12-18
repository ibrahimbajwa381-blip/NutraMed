"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const easing = "cubic-bezier(0.2, 0.7, 0.2, 1)";

/**
 * Slides each `.reveal` up as it scrolls into view, on every page.
 * Only blocks still below the fold are hidden, and only once JS runs, so nothing already on screen
 * ever blinks out and back in (that was the "load, disappear, come back" jump).
 * Uses element.animate() rather than classes/inline styles, so it never touches React-owned attributes.
 * Also picks up `.reveal` elements added later (gallery filters, form states).
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const holds = new Map<Element, Animation>();
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          holds.get(e.target)?.cancel();
          holds.delete(e.target);
          const delay = parseFloat(getComputedStyle(e.target).getPropertyValue("--d")) || 0;
          // fill "backwards" keeps it hidden during the stagger delay; afterwards nothing is held, so hover lifts still work
          e.target.animate([{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }], { duration: 750, easing, delay, fill: "backwards" });
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const watch = (root: ParentNode) =>
      root.querySelectorAll(".reveal").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.getBoundingClientRect().top < innerHeight) return; // already on screen: leave it alone
        holds.set(el, el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" }));
        io.observe(el);
      });
    watch(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof Element && watch(n.parentElement ?? document));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      holds.forEach((a) => a.cancel());
    };
  }, [pathname]);
  return null;
}
