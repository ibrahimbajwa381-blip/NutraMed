"use client";

import { useState } from "react";
import type { Count } from "@/lib/analytics";

/*
 * Single-series charts: one hue (deep-sage, ≥3:1 on white) for every bar; the highlighted
 * bar is charcoal AND named in text, so the highlight never relies on colour alone.
 * Values and labels use text tokens, never the bar colour.
 */

const fmt = (n: number) => n.toLocaleString("en");

export function LineChart({ data, highlight, label, unit = "visits" }: { data: Count[]; highlight?: number; label: string; unit?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const raw = Math.max(1, ...data.map((d) => d.value));
  const step = raw > 50 ? 20 : raw > 10 ? 10 : 2;
  const max = Math.ceil(raw / step) * step;
  const ticks = [max, max / 2, 0];
  const last = Math.max(1, data.length - 1);
  const xp = (i: number) => (data.length < 2 ? 50 : (i / last) * 100); // % of plot width
  const yp = (v: number) => 100 - (v / max) * 100; // % of plot height
  const line = data.map((d, i) => `${i ? "L" : "M"}${xp(i)},${yp(d.value)}`).join("");
  const labelEvery = Math.ceil(data.length / 6);
  const active = hover ?? null;
  const shown = active ?? highlight;

  const pick = (clientX: number, el: HTMLElement) => {
    const { left, width } = el.getBoundingClientRect();
    setHover(Math.min(last, Math.max(0, Math.round(((clientX - left) / width) * last))));
  };

  return (
    <figure className="flex flex-col gap-3">
      <figcaption className="sr-only">{label}</figcaption>
      <div className="relative flex h-60 gap-2">
        <div aria-hidden className="flex w-8 flex-col justify-between text-end text-xs text-charcoal/75 tabular-nums">
          {ticks.map((t) => <span key={t}>{fmt(t)}</span>)}
        </div>
        <div
          role="img"
          tabIndex={0}
          aria-label={`${label}. ${active !== null ? `${data[active].label}: ${fmt(data[active].value)} ${unit}` : "Use the arrow keys to read each point."}`}
          className="relative flex-1 touch-pan-y rounded-sm"
          onPointerMove={(e) => pick(e.clientX, e.currentTarget)}
          onPointerDown={(e) => pick(e.clientX, e.currentTarget)}
          onPointerLeave={() => setHover(null)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            setHover((h) => Math.min(last, Math.max(0, (h ?? last) + (e.key === "ArrowRight" ? 1 : -1))));
          }}
        >
          <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
            {ticks.map((t) => <span key={t} className="border-t border-sage-line" />)}
          </div>
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="grow-y absolute inset-0 h-full w-full overflow-visible">
            <path d={`${line}L${xp(last)},100L${xp(0)},100Z`} className="fill-sage/35" />
            <path d={line} fill="none" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" className="stroke-deep-sage" />
          </svg>
          {active !== null && <span aria-hidden className="absolute inset-y-0 w-px bg-charcoal/40" style={{ left: `${xp(active)}%` }} />}
          {/* A dot on every point while they stay readable; past ~45 points only the active/busiest one. */}
          {data.map((d, i) =>
            i === shown || data.length <= 45 ? (
              <span
                key={i}
                aria-hidden
                className={`fade-late absolute -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white transition-[width,height] ${i === shown ? "h-3 w-3" : "h-2 w-2"} ${i === shown && i === highlight ? "bg-charcoal" : "bg-deep-sage"}`}
                style={{ left: `${xp(i)}%`, top: `${yp(d.value)}%` }}
              />
            ) : null,
          )}
          {active !== null && (
            <span
              aria-hidden
              className={`pointer-events-none absolute top-0 z-10 whitespace-nowrap rounded-lg bg-charcoal px-3 py-2 text-xs text-sage-white shadow-lift ${active > data.length / 2 ? "-translate-x-[calc(100%+0.75rem)]" : "translate-x-3"}`}
              style={{ left: `${xp(active)}%` }}
            >
              <span className="block font-semibold">{data[active].label}</span>
              {fmt(data[active].value)} {unit}{active === highlight && " · busiest"}
            </span>
          )}
        </div>
      </div>
      <div aria-hidden className="ms-10 flex justify-between gap-1 text-xs text-charcoal/75">
        {data.map((d, i) => (i % labelEvery === 0 || i === data.length - 1 ? <span key={i} className="truncate">{d.label}</span> : null))}
      </div>
      <DataTable data={data} label={label} unit={unit} />
    </figure>
  );
}

/** Tiny trend line for stat tiles; colour comes from the text colour (currentColor). */
export function Sparkline({ data, className = "" }: { data: Count[]; className?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const last = Math.max(1, data.length - 1);
  const pts = data.map((d, i) => `${(i / last) * 100},${30 - (d.value / max) * 27}`);
  return (
    <svg aria-hidden viewBox="0 0 100 30" preserveAspectRatio="none" className={`grow-y block w-full overflow-visible ${className}`}>
      <path d={`M0,30L${pts.join("L")}L100,30Z`} fill="currentColor" opacity={0.16} />
      <path d={`M${pts.join("L")}`} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/** Rounded pill bars for a handful of values (tile-sized); the largest is charcoal, the rest sage. */
export function Pills({ data, label, unit = "visits", className = "h-24" }: { data: Count[]; label: string; unit?: string; className?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const top = data.reduce((b, d, i) => (d.value > data[b].value ? i : b), 0);
  return (
    <ul aria-label={label} className={`flex items-end justify-between gap-1.5 ${className}`}>
      {data.map((d, i) => (
        <li key={d.label + i} title={`${d.label}: ${fmt(d.value)} ${unit}`} className="flex h-full flex-1 items-end justify-center">
          <span className="sr-only">{d.label}: {fmt(d.value)} {unit}</span>
          <span aria-hidden className={`grow-y block w-full max-w-5 rounded-full transition-[height] duration-500 ${i === top ? "bg-charcoal" : "bg-sage"}`} style={{ height: d.value ? `${Math.max((d.value / max) * 100, 12)}%` : "6px" }} />
        </li>
      ))}
    </ul>
  );
}

/** Vertical bars for a short fixed sequence (e.g. weekdays). The largest bar is charcoal and named. */
/** `tickEvery` labels only every nth bar when there are many (e.g. 24 hours). */
export function Columns({ data, label, unit = "visits", tickEvery = 1 }: { data: Count[]; label: string; unit?: string; tickEvery?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));
  const top = data.reduce((b, d, i) => (d.value > data[b].value ? i : b), 0);
  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="sr-only">{label}</figcaption>
      <ul className="flex h-72 items-stretch gap-2 pt-6 sm:gap-3" onPointerLeave={() => setHover(null)}>
        {data.map((d, i) => {
          const h = (d.value / max) * 100;
          const on = hover === i || (hover === null && i === top);
          return (
            <li key={d.label} className="relative flex-1">
              <span aria-hidden className={`absolute inset-x-0 text-center text-xs font-semibold tabular-nums transition-opacity ${on ? "opacity-100" : "opacity-0"}`} style={{ bottom: `calc(${h}% + 0.35rem)` }}>
                {fmt(d.value)}
              </span>
              <button
                type="button"
                aria-label={`${d.label}: ${fmt(d.value)} ${unit}${i === top ? " (busiest)" : ""}`}
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className={`grow-y absolute inset-x-0 bottom-0 rounded-t-lg transition-[height,background-color] duration-500 ease-out ${i === top || hover === i ? "bg-charcoal" : "bg-deep-sage"}`}
                style={{ height: `${Math.max(h, d.value ? 2 : 0)}%` }}
              />
            </li>
          );
        })}
      </ul>
      <div aria-hidden className="flex gap-2 border-t border-sage-line pt-2 text-center text-xs text-charcoal/75 sm:gap-3">
        {data.map((d, i) => <span key={d.label} className={`min-w-0 flex-1 ${tickEvery > 1 ? "overflow-visible whitespace-nowrap" : "truncate"}`}>{i % tickEvery === 0 ? d.label : ""}</span>)}
      </div>
    </figure>
  );
}

/** Steps of a journey, each a share of the first; one hue getting darker as people go deeper. */
export function Funnel({ steps }: { steps: Count[] }) {
  const first = Math.max(1, steps[0]?.value ?? 0);
  const shades = ["bg-sage", "bg-deep-sage", "bg-sage-ink", "bg-charcoal"];
  return (
    <ol className="flex flex-col gap-3">
      {steps.map((s, i) => (
        <li key={s.label}>
          <p className="text-sm">{s.label}</p>
          <p className="mb-1.5 text-sm tabular-nums">
            <span className="font-semibold">{fmt(s.value)}</span>
            {i > 0 && <span className="ms-2 text-xs text-charcoal/75">{steps[i - 1].value ? Math.round((s.value / steps[i - 1].value) * 100) : 0}% of previous step</span>}
          </p>
          <div className="flex h-8 justify-center rounded-lg bg-sage-mist">
            <div className={`grow-x h-full rounded-lg ${shades[i % shades.length]}`} style={{ transformOrigin: "center", width: `${Math.max((s.value / first) * 100, s.value ? 2 : 0)}%` }} />
          </div>
        </li>
      ))}
    </ol>
  );
}

/*
 * Categorical slots 1–5 in the site palette (dark to light, then warm), assigned in a fixed
 * entity order. The legend names each part with its value, so colour is never the only cue.
 */
const SERIES = ["#262c1b", "#66744c", "#a8b87a", "#c9a96e", "#8a5a44"]; // site palette: deep olive, olive, sage, sand gold, clay brown

/** One whole split into a few parts, read at a glance. */
export function SegmentedBar({ data, label }: { data: Count[]; label: string }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const pct = (v: number) => (total ? `${((v / total) * 100).toFixed(1)}%` : "0%");
  return (
    <figure className="flex flex-col gap-4">
      <figcaption className="sr-only">{label}</figcaption>
      <div aria-hidden className="grow-x flex h-12 gap-0.5 overflow-hidden rounded-xl bg-sage-mist">
        {data.map((d, i) => d.value > 0 && <span key={d.label} title={`${d.label}: ${fmt(d.value)}`} style={{ flexBasis: pct(d.value), background: SERIES[i % SERIES.length] }} />)}
      </div>
      <ul className="grid gap-2">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2.5 text-sm">
            <span aria-hidden className="h-3 w-3 shrink-0 rounded-[3px]" style={{ background: SERIES[i % SERIES.length] }} />
            <span className="flex-1">{d.label}</span>
            <span className="font-semibold tabular-nums">{fmt(d.value)}</span>
            <span className="w-14 text-end text-charcoal/75 tabular-nums">{pct(d.value)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** One whole split into ≤5 parts; pass data in a fixed entity order so a slice keeps its colour. `pie` fills the centre. */
export function Donut({ data, label, unit = "visits", pie }: { data: Count[]; label: string; unit?: string; pie?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((s, d) => s + d.value, 0);
  const R = pie ? 25 : 40, W = pie ? 50 : 14, C = 2 * Math.PI * R, GAP = pie ? 0.6 : 1.2; // a pie is a ring as thick as its diameter
  const lens = data.map((d) => (total ? (d.value / total) * C : 0));
  const arcs = lens.map((len, i) => ({ len, start: lens.slice(0, i).reduce((s, l) => s + l, 0) }));
  const pct = (v: number) => (total ? `${((v / total) * 100).toFixed(1)}%` : "0%");
  const focus = hover !== null ? data[hover] : null;
  if (!total) return <p className="py-6 text-center text-sm text-charcoal/80">No data for this period.</p>;
  return (
    <figure className="flex flex-col items-center gap-5">
      <figcaption className="sr-only">{label}</figcaption>
      <div className="relative h-44 w-44 shrink-0">
        <svg viewBox="0 0 100 100" aria-hidden className="donut-in h-full w-full -rotate-90" onPointerLeave={() => setHover(null)}>
          <circle cx="50" cy="50" r={R} fill="none" strokeWidth={W} className="stroke-sage-mist" />
          {arcs.map((a, i) => (
            <circle
              key={data[i].label}
              cx="50" cy="50" r={R} fill="none"
              stroke={SERIES[i % SERIES.length]}
              strokeWidth={pie ? W : hover === i ? 17 : 14}
              strokeDasharray={`${Math.max(a.len - (data.length > 1 ? GAP : 0), 0)} ${C}`}
              strokeDashoffset={-a.start}
              opacity={hover === null || hover === i ? 1 : 0.85}
              onPointerEnter={() => setHover(i)}
              className="transition-[opacity,stroke-width]"
            />
          ))}
        </svg>
        {!pie && <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-bold tracking-tight lining-nums tabular-nums">{fmt(focus ? focus.value : total)}</span>
          <span className="max-w-28 truncate text-xs text-charcoal/75">{focus ? `${focus.label} · ${pct(focus.value)}` : `total ${unit}`}</span>
        </div>}
      </div>
      <ul aria-label={label} className="flex w-full flex-col gap-1">
        {data.map((d, i) => (
          <li key={d.label}>
            <button
              type="button"
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className="flex min-h-9 w-full items-center gap-2.5 rounded-lg px-2 text-start text-sm hover:bg-sage-mist"
            >
              <span aria-hidden className="h-3 w-3 shrink-0 rounded-[3px]" style={{ background: SERIES[i % SERIES.length] }} />
              <span className="min-w-0 flex-1 truncate">{d.label}</span>
              <span className="font-semibold tabular-nums">{fmt(d.value)}</span>
              <span className="w-12 text-end text-charcoal/75 tabular-nums">{pct(d.value)}</span>
            </button>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function DataTable({ data, label, unit }: { data: Count[]; label: string; unit: string }) {
  return (
    <details className="text-sm">
      <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-sage-ink">Show as table</summary>
      <div className="max-h-64 overflow-auto rounded-xl ring-1 ring-sage-line">
        <table className="w-full text-start">
          <caption className="sr-only">{label}</caption>
          <thead className="sticky top-0 bg-sage-mist">
            <tr><th scope="col" className="p-2 text-start">Period</th><th scope="col" className="p-2 text-end capitalize">{unit}</th></tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={d.label + i} className="border-t border-sage-line">
                <th scope="row" className="p-2 text-start font-normal">{d.label}</th>
                <td className="p-2 text-end tabular-nums">{fmt(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
