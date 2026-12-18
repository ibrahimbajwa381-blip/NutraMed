"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const easing = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const STAGGER = 70; // ms between list items
const MAX_STAGGERED = 10; // items after this appear with the last one, so long lists never drag

/** Picks the entrance from the block's place in the layout, so pages need nothing beyond `.reveal`. */
function keyframesFor(el: HTMLElement): Keyframe[] {
  let x = 0;
  const parent = el.parentElement;
  // Side-by-side pair (two-column grid, i.e. desktop only): each half slides in from its own side; RTL mirrors it.
  if (parent && getComputedStyle(parent).display === "grid" && getComputedStyle(parent).gridTemplateColumns.split(" ").length === 2) {
    const first = parent.firstElementChild === el;
    const rtl = getComputedStyle(el).direction === "rtl";
    x = (first ? -1 : 1) * (rtl ? -1 : 1) * 40;
  }
  const isImage = el.matches("figure") || (!!el.querySelector("img") && !el.querySelector("p, h2, h3"));
  const from = `translate(${x}px, ${x ? 0 : 28}px)${isImage ? " scale(0.94)" : ""}`;
  return [{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }];
}

/**
 * Brings each `.reveal` in as it scrolls into view, on every page, on phones and desktops alike.
 * Text rises, photos settle in from a slight zoom, two-column pairs slide in from their sides, and lists inside a block
 * cascade item by item. Stagger whole blocks with style="--d: 120ms".
 * Only blocks still below the fold are hidden, and only once JS runs, so nothing already on screen ever blinks out.
 * Uses element.animate() rather than classes/inline styles, so it never touches React-owned attributes.
 * Also picks up `.reveal` elements added later (gallery filters, form states). Off under prefers-reduced-motion.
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
          const el = e.target as HTMLElement;
          io.unobserve(el);
          holds.get(el)?.cancel();
          holds.delete(el);
          const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
          // fill "backwards" keeps it hidden during the stagger delay; afterwards nothing is held, so hover lifts still work
          el.animate(keyframesFor(el), { duration: 800, easing, delay, fill: "backwards" });
          // Cascade list items that aren't reveals themselves (pills, checklists, research interests).
          el.querySelectorAll(":scope ul > li:not(.reveal), :scope ol > li:not(.reveal)").forEach((li, i) =>
            li.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
              duration: 600,
              easing,
              delay: delay + 180 + Math.min(i, MAX_STAGGERED) * STAGGER,
              fill: "backwards",
            }),
          );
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
