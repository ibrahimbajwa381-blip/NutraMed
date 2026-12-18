"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { useAdmin } from "@/components/admin/store";
import { HOURS, SOURCES, report, type Count, type Granularity, type Range, type Source } from "@/lib/analytics";
import { Columns, Donut, Funnel, LineChart, Sparkline } from "@/components/admin/charts";
import { APP_ICON, Box, PAGE_ICON, RankList, Toggle } from "@/components/admin/bento";
import { AdminPageHeader } from "@/components/admin/ui";
import { Badge } from "@/components/ui/Badge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Field";

const RANGES = [1, 7, 30, 90] as const satisfies readonly Range[];
const RANGE_LABEL: Record<Range, string> = { 1: "Today", 7: "7 days", 14: "14 days", 30: "30 days", 90: "90 days" };
const GRAINS = ["day", "week", "month"] as const satisfies readonly Granularity[];
const GRAIN_LABEL: Record<Granularity, string> = { day: "Daily", week: "Weekly", month: "Monthly" };

const CHANNEL_ICON: Record<Source, IconName> = {
  Direct: "globe", Google: "search", Facebook: "facebook", Instagram: "instagram", WhatsApp: "whatsapp",
  YouTube: "youtube", TikTok: "tiktok", "Other referrers": "arrow", "Campaign (utm)": "flag",
};
// Brand colours (WhatsApp/YouTube darkened a touch so white text stays readable).
const CHANNEL_COLOR: Record<Source, string> = {
  Direct: "#143d24", Google: "#1a73e8", Facebook: "#1877f2", Instagram: "#d62976", WhatsApp: "#128c7e",
  YouTube: "#e00000", TikTok: "#000000", "Other referrers": "#143d24", "Campaign (utm)": "#143d24",
};
const SHORT: Partial<Record<Source, string>> = { "Other referrers": "Other", "Campaign (utm)": "Campaign" };

const n = (x: number) => x.toLocaleString("en");
const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
const dur = (s: number) => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
const ago = (ts: number) => { const m = Math.round((Date.now() - ts) / 60_000); return m < 60 ? `${Math.max(m, 1)} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };
/** Counts in a fixed order, zero-filled, so every donut slice keeps its colour. */
const ordered = (data: Count[], groups: [string, string[]][]): Count[] =>
  groups.map(([label, keys]) => ({ label, value: data.filter((d) => keys.includes(d.label)).reduce((s, d) => s + d.value, 0) }));

function Kpi({ icon, label, value, sub, trend }: { icon: IconName; label: string; value: string; sub: ReactNode; trend?: Count[] }) {
  return (
    <Box className="flex flex-col">
      <p className="flex items-center gap-2 text-sm text-charcoal/80">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-sage-mist"><Icon name={icon} className="h-4 w-4 text-sage-ink" /></span>
        {label}
      </p>
      <p className="mt-3 font-sans text-3xl font-bold tracking-tight lining-nums tabular-nums">{value}</p>
      {trend && <Sparkline data={trend} className="mt-3 h-8 text-deep-sage" />}
      <p className="mt-auto pt-3 text-xs text-charcoal/75">{sub}</p>
    </Box>
  );
}

// FR-13 – FR-23, visits recorded by /api/track. Bots are filtered and owner visits excluded from every figure.
export default function Traffic() {
  const [range, setRange] = useState<Range>(30);
  const [grain, setGrain] = useState<Granularity>("day");
  const [channel, setChannel] = useState<Source | "">("");
  const { visits } = useAdmin().state;
  const [now] = useState(Date.now);
  const effectiveGrain: Granularity = range === 1 || range === 7 ? "day" : range === 30 && grain === "month" ? "week" : grain;
  const r = useMemo(() => report(visits, now, range, effectiveGrain, channel || undefined), [visits, now, range, effectiveGrain, channel]);
  const busiest = r.series[r.busiest];
  const per = effectiveGrain === "day" ? "day" : effectiveGrain;
  const period = range === 1 ? "today" : `the last ${range} days`;

  const sourceGroups = ordered(r.sources, [
    ["Social media", ["Facebook", "Instagram", "WhatsApp", "YouTube", "TikTok"]],
    ["Google search", ["Google"]],
    ["Direct", ["Direct"]],
    ["Campaign links", ["Campaign (utm)"]],
    ["Other websites", ["Other referrers"]],
  ]);
  const devices = ordered(r.devices, [["Mobile", ["Mobile"]], ["Desktop", ["Desktop"]], ["Tablet", ["Tablet"]]]);
  const top4 = r.browsers.slice(0, 4);
  const browsers = [...top4, { label: "Other", value: r.browsers.slice(4).reduce((s, b) => s + b.value, 0) }].filter((b) => b.value > 0);
  const byChannel = SOURCES.map((s) => ({ label: SHORT[s] ?? s, value: r.channels.find((c) => c.source === s)?.visits ?? 0 }));
  const convRanked = [...r.channels].filter((c) => c.visits).sort((a, b) => b.inquiryRate - a.inquiryRate);
  const topRate = Math.max(0.0001, ...convRanked.map((c) => c.inquiryRate));
  const byHour = HOURS.map((label, h) => ({ label, value: r.hourly.reduce((s, row) => s + row[h], 0) }));
  const peakHour = byHour.reduce((b, d, i) => (d.value > byHour[b].value ? i : b), 0);

  return (
    <>
      {/* Header */}
      <AdminPageHeader title="Traffic" text={`Visitor activity, acquisition channels and on-site behaviour for ${period}. All times are Pakistan Standard Time.`}>
        <p className="mt-3 inline-flex items-center gap-2 rounded-pill border border-sage-white/25 bg-sage-white/10 px-3 py-1 text-xs font-semibold">
          <Icon name="check" className="h-3.5 w-3.5 text-sage-bright" /> {n(r.botsFiltered)} bot visits excluded · owner visits excluded
        </p>
      </AdminPageHeader>

      {/* Filters */}
      <div className="sticky top-16 z-20 mb-5 flex flex-wrap items-center gap-3 rounded-2xl bg-white/90 p-3 ring-1 ring-sage-line/70 backdrop-blur">
        <Toggle label="Date range" options={RANGES} value={range as (typeof RANGES)[number]} onChange={setRange} format={(v) => RANGE_LABEL[v]} />
        <Toggle label="Chart grouping" options={GRAINS} value={effectiveGrain} onChange={setGrain} format={(v) => GRAIN_LABEL[v]} disabled={(g) => (range <= 7 ? g !== "day" : range === 30 && g === "month")} />
        <label className="inline-flex items-center gap-2 text-xs font-semibold">
          <span className="sr-only sm:not-sr-only">Channel</span>
          <Select value={channel} onChange={(e) => setChannel(e.target.value as Source | "")} className="min-h-10 w-auto rounded-pill py-1.5 text-sm">
            <option value="">All channels</option>
            {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        </label>
        {channel && (
          <button type="button" onClick={() => setChannel("")} className="inline-flex min-h-10 items-center gap-2 rounded-pill bg-charcoal px-4 text-xs font-semibold text-sage-white hover:bg-sage-ink">
            <Icon name={CHANNEL_ICON[channel]} className="h-3.5 w-3.5" /> {channel} only <Icon name="close" className="h-3.5 w-3.5" /><span className="sr-only">, show all channels</span>
          </button>
        )}
      </div>

      {/* FR-15 KPIs */}
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-6">
        <Kpi icon="chart" label="Visits" value={n(r.total)} sub="Sessions" trend={r.series} />
        <Kpi icon="users" label="Unique visitors" value={n(r.visitors)} sub={`${(r.visitors ? r.total / r.visitors : 0).toFixed(2)} visits per visitor`} />
        <Kpi icon="eye" label="Page views" value={n(r.pageViews)} sub={`${(r.total ? r.pageViews / r.total : 0).toFixed(1)} pages per visit`} trend={r.pageViewSeries} />
        <Kpi icon="whatsapp" label="Inquiries" value={n(r.inquiries)} sub={`${pct(r.inquiryRate)} conversion rate`} trend={r.inquirySeries} />
        <Kpi icon="back" label="Bounce rate" value={pct(r.bounceRate)} sub="Single-page sessions" />
        <Kpi icon="clock" label="Avg. session" value={dur(r.avgDuration)} sub="Time on site" />
      </div>

      {/* FR-16 trend + FR-17 source mix */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Box className="lg:col-span-2" title={`Visits per ${per}`} action={busiest && busiest.value > 0 ? <Badge tone="available">Peak: {busiest.label} · {n(busiest.value)}</Badge> : null}>
          <LineChart data={r.series} highlight={r.busiest} label={`Visits per ${per}, ${period}, Pakistan time`} />
        </Box>
        <Box title="Traffic sources" action={<span className="text-xs text-charcoal/75">{RANGE_LABEL[range]}</span>}>
          <Donut data={sourceGroups} label="Visits by traffic source" />
        </Box>
      </div>

      {/* FR-17/18 channels */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Box className="lg:col-span-2" title="Visits by channel" action={<span className="text-xs text-charcoal/75">Select a channel to filter the page</span>}>
          <Columns data={byChannel} label={`Visits by channel, ${period}`} />
          <ul className="mt-4 flex flex-wrap gap-2">
            {SOURCES.map((s) => {
              const on = channel === s;
              return (
                <li key={s}>
                  <button type="button" aria-pressed={on} onClick={() => setChannel(on ? "" : s)} style={{ "--c": CHANNEL_COLOR[s] } as CSSProperties} className="group inline-flex min-h-9 items-center gap-1.5 rounded-pill bg-sage-mist px-3 text-xs font-semibold hover:bg-sage aria-pressed:bg-(--c) aria-pressed:text-white">
                    <Icon name={CHANNEL_ICON[s]} className="h-3.5 w-3.5 text-(--c) group-aria-pressed:text-white" /> {SHORT[s] ?? s}
                  </button>
                </li>
              );
            })}
          </ul>
        </Box>
        <Box title="Conversion by channel" action={<span className="text-xs text-charcoal/75">Inquiries ÷ visits</span>}>
          <ol className="flex flex-col gap-3">
            {convRanked.map((c) => (
              <li key={c.source}>
                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2"><Icon name={CHANNEL_ICON[c.source]} className="h-4 w-4 text-sage-ink" />{c.source}</span>
                  <span className="tabular-nums"><span className="font-semibold">{pct(c.inquiryRate)}</span><span className="ms-2 text-xs text-charcoal/70">{c.inquiries} of {n(c.visits)}</span></span>
                </div>
                <div className="h-2 rounded-full bg-sage-mist"><div className="grow-x h-full rounded-full bg-deep-sage" style={{ width: `${(c.inquiryRate / topRate) * 100}%` }} /></div>
              </li>
            ))}
          </ol>
        </Box>
      </div>

      {/* When people visit */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Box className="lg:col-span-2" title="Visits by hour of day" action={<span className="text-sm"><span className="font-semibold">Peak hour: {HOURS[peakHour]}</span><span className="text-charcoal/75"> ({n(byHour[peakHour].value)} visits)</span></span>}>
          <LineChart data={byHour} highlight={peakHour} label={`Visits by hour of day, ${period}, Pakistan time`} />
        </Box>
        <Box title="Visits by weekday">
          <Columns data={r.weekdays} label={`Visits by weekday, ${period}`} />
        </Box>
      </div>

      {/* FR-20 devices & browsers, conversion */}
      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <Box title="Devices">
          <Donut data={devices} label="Visits by device" />
        </Box>
        <Box title="Browsers">
          <Donut data={browsers} label="Visits by browser" />
        </Box>
        <Box title="Conversion funnel" className="md:col-span-2 xl:col-span-1">
          <Funnel steps={r.funnel} />
        </Box>
      </div>

      {/* FR-18 social, FR-19 pages, FR-21 cities */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Box title="Social media referrals" action={<span className="text-xs text-charcoal/75">{pct(r.socialShare)} of visits</span>}>
          <RankList data={r.social} total={r.total} label="Visits from social apps" unit="all visits" icon={(l) => APP_ICON[l] ?? "globe"} />
        </Box>
        <Box title="Top pages" action={<span className="text-xs text-charcoal/75">{n(r.pageViews)} page views</span>}>
          <RankList data={r.pages} total={r.pageViews} label="Most viewed pages" unit="page views" icon={(l) => PAGE_ICON[l] ?? "eye"} />
        </Box>
        <Box title="Top cities">
          <RankList data={r.cities} total={r.total} label="Visitors by city" icon={() => "pin"} />
        </Box>
      </div>

      {/* FR-22 recent sessions, as a feed */}
      <Box className="mt-5" title="Recent sessions" action={<span className="text-xs text-charcoal/75">Owner sessions are labelled and excluded · IP addresses are not stored</span>}>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {r.recent.slice(0, 9).map((v) => (
            <li key={v.id} className="flex gap-3 rounded-2xl bg-sage-mist/60 p-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white"><Icon name={CHANNEL_ICON[v.source]} className="h-4 w-4 text-sage-ink" /></span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2 text-sm">
                  <span className="truncate font-semibold">{v.social ? `${v.social.app} · ${v.social.context}` : v.source}</span>
                  <span className="shrink-0 text-xs text-charcoal/70">{ago(v.start)}</span>
                </span>
                <span className="mt-0.5 flex items-center gap-2 text-xs text-charcoal/75">
                  {v.city} · {v.device} · {v.pages.length} page{v.pages.length > 1 ? "s" : ""}
                  {v.isOwner && <Badge tone="accent" icon="users">You</Badge>}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Box>
    </>
  );
}
