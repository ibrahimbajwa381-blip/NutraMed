// DR-03 / WCAG AA: every text-on-surface pairing used in the UI. Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const c = Object.fromEntries([...css.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));

function lum(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function ratio(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// [foreground, background, minimum, where it is used]
const pairs: [string, string, number, string][] = [
  ["charcoal", "sage-white", 4.5, "body text on page"],
  ["charcoal", "white", 4.5, "body text on cards"],
  ["charcoal", "sage-mist", 4.5, "text on alternate sections"],
  ["charcoal", "sage", 4.5, "text on sage-green panels"],
  ["sage-ink", "sage-white", 4.5, "links, eyebrows, accent text"],
  ["sage-ink", "white", 4.5, "links on cards"],
  ["sage-ink", "sage-mist", 4.5, "accent text on alternate sections"],
  ["white", "sage-ink", 4.5, "file-input button label"],
  ["white", "olive-ink", 4.5, "primary button label"],
  ["charcoal", "sage-line", 4.5, "secondary button hover"],
  ["body", "sage-white", 4.5, "body text on page"],
  ["body", "white", 4.5, "body text on cards"],
  ["body", "sage-mist", 4.5, "body text on beige cards"],
  ["sage-white", "charcoal", 4.5, "footer / dark button text"],
  ["sage", "charcoal", 4.5, "accent text on dark footer"],
  ["sage-bright", "charcoal", 4.5, "accent words and buttons on dark bands"],
  ["charcoal", "sage-bright", 4.5, "button label on bright sage"],
  ["clay", "white", 4.5, "error message on form"],
  ["clay", "sage-white", 4.5, "error message on page"],
  ["forest", "ivory", 4.5, "about page headings and text"],
  ["forest", "sage-soft", 4.5, "about vision panel"],
  ["ivory", "forest", 4.5, "about mission panel text"],
  ["body", "ivory", 4.5, "about body text"],
  ["gold-muted", "forest", 3, "about large numerals on forest"],
  ["cream", "forest-deep", 4.5, "home hero text"],
  ["white", "forest-deep", 4.5, "home hero heading"],
  ["warm-gold", "forest-deep", 3, "home hero accent word (large type only)"],
  ["forest-deep", "white", 4.5, "home hero stat card numeral"],
  ["earth", "white", 4.5, "home hero stat card small text"],
  ["deep-sage", "sage-white", 3, "large headings accent, control borders, focus ring"],
  ["deep-sage", "white", 3, "input borders, chart bars (non-text)"],
  ["sage-ink", "sage-white", 3, "focus ring"],
  ["sage", "charcoal", 3, "focus ring on dark"],
  // busiest-day bar vs other bars: decorative only, the busiest day is also named in text (WCAG 1.4.1)
  ["charcoal", "deep-sage", 2.3, "busiest-day bar vs other bars"],
];

for (const [fg, bg, min, use] of pairs) {
  test(`${fg} on ${bg} ≥ ${min} (${use})`, () => {
    assert.ok(c[fg] && c[bg], `missing token ${fg} or ${bg}`);
    const r = ratio(c[fg], c[bg]);
    assert.ok(r >= min, `${r.toFixed(2)}:1`);
  });
}

// Documented failures: these pairings must never be used for text.
test("sage text on sage-white fails AA (must not be used)", () => {
  assert.ok(ratio(c["sage"], c["sage-white"]) < 3);
});
