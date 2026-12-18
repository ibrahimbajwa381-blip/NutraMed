"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { Count } from "@/lib/analytics";
import { Icon, type IconName } from "@/components/ui/Icon";

/* Building blocks shared by the bento-style admin dashboards (Overview, Traffic). */

const n = (x: number) => x.toLocaleString("en");

/** Card: white panel with a hairline border. */
export function Box({ title, action, children, className = "", id }: { title?: string; action?: ReactNode; children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`min-w-0 rounded-2xl bg-white p-5 ring-1 ring-sage-line/70 sm:p-6 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {title && <h2 className="font-display text-lg font-semibold tracking-tight">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** Visible link to the admin page that manages this section. */
export const more = (href: string, label: string) => (
  <Link href={href} className="inline-flex min-h-9 items-center gap-1.5 rounded-pill bg-sage-mist px-3.5 text-xs font-semibold text-charcoal hover:bg-sage">
    {label}
    <Icon name="arrow" className="h-3.5 w-3.5 rtl:rotate-180" />
  </Link>
);

/** Week-on-week change as an arrow + words, never colour alone. */
export function Delta({ now, before, vs = "vs previous 7 days" }: { now: number; before: number; vs?: string }) {
  if (!before) return null;
  const up = now >= before;
  return (
    <span className="inline-flex items-center gap-1 rounded-pill bg-sage-mist px-2.5 py-1 text-xs font-semibold">
      <Icon name={up ? "up" : "down"} className="h-3.5 w-3.5" />
      {Math.abs(((now - before) / before) * 100).toFixed(0)}%<span className="font-normal opacity-80">{vs}</span>
    </span>
  );
}

/** Segmented pill control; `format` labels non-string values, `disabled` greys out options that do not apply. */
export function Toggle<T extends string | number>({ label, options, value, onChange, format = String, disabled }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void; format?: (v: T) => string; disabled?: (v: T) => boolean }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap rounded-[1.25rem] bg-sage-mist p-1">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} disabled={disabled?.(o)} onClick={() => onChange(o)} className="min-h-9 rounded-pill px-3.5 text-xs font-semibold text-charcoal/80 disabled:opacity-40 aria-pressed:bg-charcoal aria-pressed:text-sage-white">
          {format(o)}
        </button>
      ))}
    </div>
  );
}

export const PAGE_ICON: Record<string, IconName> = {
  Home: "home", About: "users", "Clinical Departments": "leaf", "Research & Innovation": "book", "Academy of Tibb": "cap",
  "Preventive Wellness": "heart", Collaborations: "users", "Patient Resources": "shield", "News & Events": "flag", Contact: "phone",
};
export const APP_ICON: Record<string, IconName> = { Facebook: "facebook", Instagram: "instagram", WhatsApp: "whatsapp", YouTube: "youtube", TikTok: "tiktok" };

/** Leaderboard: #1 gets a spotlight panel, the rest are compact rows with an icon, a thin bar and a share pill. */
export function RankList({ data, total, label, icon, unit = "visits", max = 5 }: { data: Count[]; total: number; label: string; icon: (l: string) => IconName; unit?: string; max?: number }) {
  const rows = data.slice(0, max);
  if (!rows.length) return <p className="py-6 text-center text-sm text-charcoal/80">No data for this period.</p>;
  const [first, ...rest] = rows;
  const share = (v: number) => (total ? `${((v / total) * 100).toFixed(1)}%` : "0%");
  return (
    <ol aria-label={label} className="flex flex-col gap-2">
      <li className="relative overflow-hidden rounded-2xl bg-charcoal p-4 text-sage-white">
        <div aria-hidden className="absolute -end-8 -top-10 h-28 w-28 rounded-full bg-sage/25 blur-2xl" />
        <div className="relative flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sage-white/10"><Icon name={icon(first.label)} className="h-5 w-5 text-sage" /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-[0.7rem] font-semibold uppercase tracking-wider text-sage">Rank 1</span>
            <span className="block truncate font-semibold">{first.label}</span>
          </span>
          <span className="text-end">
            <span className="block font-sans text-2xl font-bold tracking-tight lining-nums tabular-nums">{n(first.value)}</span>
            <span className="block text-xs text-sage-white/75">{share(first.value)} of {unit}</span>
          </span>
        </div>
      </li>
      {rest.map((d, i) => (
        <li key={d.label} className="flex items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-sage-mist/60">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sage-mist"><Icon name={icon(d.label)} className="h-4 w-4 text-sage-ink" /></span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline justify-between gap-2 text-sm">
              <span className="truncate"><span className="me-1.5 text-xs text-charcoal/60 tabular-nums">{i + 2}</span>{d.label}</span>
              <span className="font-semibold tabular-nums">{n(d.value)}</span>
            </span>
            <span className="mt-1.5 flex items-center gap-2">
              <span className="h-1.5 flex-1 rounded-full bg-sage-mist"><span className="grow-x block h-full rounded-full bg-gradient-to-r from-deep-sage to-sage" style={{ width: `${(d.value / first.value) * 100}%` }} /></span>
              <span className="w-12 text-end text-[0.7rem] text-charcoal/75 tabular-nums">{share(d.value)}</span>
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
