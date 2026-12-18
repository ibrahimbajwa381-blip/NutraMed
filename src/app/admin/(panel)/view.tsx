"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { HOURS, WEEKDAYS, report, type Count } from "@/lib/analytics";
import { useAdmin, type InquiryStatus } from "@/components/admin/store";
import { Columns, Donut, Funnel, LineChart, SegmentedBar } from "@/components/admin/charts";
import { Box, Toggle, more } from "@/components/admin/bento";
import { AdminPageHeader } from "@/components/admin/ui";
import { EventCalendar } from "@/components/admin/EventCalendar";
import { Badge } from "@/components/ui/Badge";
import { FadeImage } from "@/components/ui/FadeImage";
import { img } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";

const n = (x: number) => x.toLocaleString("en");
const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
const dur = (s: number) => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
const ago = (ts: number) => { const h = Math.round((Date.now() - ts) / 3600_000); return h < 1 ? "Just now" : h < 24 ? `${h}h ago` : `${Math.round(h / 24)}d ago`; };
const pkt = (ts: number, o: Intl.DateTimeFormatOptions) => new Date(ts).toLocaleDateString("en-GB", { ...o, timeZone: "Asia/Karachi" });
const DAY = 86_400_000;
/** Top four plus "Other", so the slices add up to the whole. */
const top = (data: Count[], total: number): Count[] => {
  const head = data.slice(0, 4);
  const rest = total - head.reduce((s, d) => s + d.value, 0);
  return rest > 0 ? [...head, { label: "Other", value: rest }] : head;
};

const statusIcon = { New: "alert", Contacted: "phone", Closed: "check" } as const;
const statusTone = { New: "available", Contacted: "accent", Closed: "neutral" } as const;

// FR-25: the owner's analytics home, bento layout; sections are reached from the sidebar.
export default function Overview() {
  const { state } = useAdmin();
  const [{ now, today, week, fortnight, month, monthWeeks, quarter }] = useState(() => {
    const t = Date.now();
    const v = state.visits;
    return { now: t, today: report(v, t, 1), week: report(v, t, 7), fortnight: report(v, t, 14), month: report(v, t, 30), monthWeeks: report(v, t, 30, "week"), quarter: report(v, t, 90) };
  });
  const [clock, setClock] = useState(now);
  useEffect(() => { const id = setInterval(() => setClock(Date.now()), 10_000); return () => clearInterval(id); }, []);
  const [period, setPeriod] = useState<"Today" | "7 days" | "30 days">("7 days");
  const [tab, setTab] = useState<"All" | InquiryStatus>("All");
  const [day, setDay] = useState("All days");

  const last = { total: fortnight.total - week.total, pageViews: fortnight.pageViews - week.pageViews, inquiries: fortnight.inquiries - week.inquiries };
  const inq = state.inquiries;
  const newInquiries = inq.filter((q) => q.status === "New").length;
  const r = period === "Today" ? today : period === "7 days" ? week : month;
  const bars = period === "Today"
    ? HOURS.map((label, h) => ({ label, value: today.hourly.reduce((s, row) => s + row[h], 0) }))
    : period === "7 days"
    ? week.series.map((d, i) => ({ ...d, label: pkt(now - (6 - i) * DAY, { weekday: "short" }) }))
    : monthWeeks.series.map((d) => ({ ...d, label: d.label.split(" – ")[0] }));
  const ann = state.settings.announcement;
  const devices = ["Mobile", "Desktop", "Tablet"].map((label) => ({ label, value: month.devices.find((d) => d.label === label)?.value ?? 0 }));
  const byInquiries = [...month.channels].filter((c) => c.visits).sort((a, b) => b.inquiries - a.inquiries).slice(0, 5);
  const topInq = Math.max(1, ...byInquiries.map((c) => c.inquiries));
  const feed = [...inq].filter((q) => tab === "All" || q.status === tab).sort((a, b) => b.createdAt - a.createdAt).slice(0, 6);
  const hourRows = day === "All days" ? month.hourly : [month.hourly[WEEKDAYS.indexOf(day)]];
  const byHour = HOURS.map((label, h) => ({ label, value: hourRows.reduce((s, row) => s + row[h], 0) }));
  const peakHour = byHour.reduce((b, d, i) => (d.value > byHour[b].value ? i : b), 0);
  const insights = [
    { label: "Engaged visits", text: "of visitors opened more than one page", value: 1 - month.bounceRate },
    { label: "Mobile visitors", text: "visited from a phone", value: month.total ? devices[0].value / month.total : 0 },
    { label: "Social traffic", text: "arrived from Instagram, Facebook and other social apps", value: month.socialShare },
  ];
  // Week-on-week change in words; the arrow repeats it, colour never carries it alone.
  const change = (now: number, before: number) => {
    if (!before) return <span className="text-charcoal/65">No earlier week to compare</span>;
    const d = ((now - before) / before) * 100;
    return Math.abs(d) < 0.5 ? <span className="text-charcoal/65">Same as the week before</span> : (
      <span className="inline-flex items-center gap-1 font-semibold text-sage-ink"><Icon name={d > 0 ? "up" : "down"} className="h-3.5 w-3.5" />{Math.abs(d).toFixed(0)}% {d > 0 ? "more" : "fewer"} than the week before</span>
    );
  };
  const weekStats: [string, string, ReactNode][] = [
    ["Visits", n(week.total), change(week.total, last.total)],
    ["Page views", n(week.pageViews), change(week.pageViews, last.pageViews)],
    ["Inquiries", n(week.inquiries), change(week.inquiries, last.inquiries)],
    ["Visits that became an inquiry", pct(week.inquiryRate), last.total ? <span className="text-charcoal/65">{pct(last.inquiries / last.total)} the week before</span> : null],
  ];

  return (
    <div className="relative z-[1] grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
      {/* Page background: the home page's herbs photo under a dark olive scrim; starts after the desktop sidebar. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 lg:start-[15.5rem]">
        <FadeImage src={img("/images/services/natural-medicine.jpg")} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-charcoal/85 to-charcoal/95" />
      </div>
      <div className="xl:col-span-2">
        <AdminPageHeader
          onDark
          title="Overview"
          text="Website visits, inquiries and content at a glance."
          actions={<>
            <Link href="/" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-sage-white/30 px-4 text-sm font-semibold text-sage-white hover:bg-sage-white/10">
              <Icon name="globe" className="h-4 w-4" /> View website
            </Link>
            <Link href="/admin/traffic" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-sage-bright px-4 text-sm font-semibold text-charcoal hover:bg-sage-white">
              <Icon name="chart" className="h-4 w-4" /> Traffic report
            </Link>
          </>}
        />
      </div>

      {/* ── Main column ── */}
      <div className="grid min-w-0 auto-rows-min grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        <Welcome now={clock} visitsToday={today.total} newInquiries={newInquiries} />

        <Box className="col-span-2 lg:col-span-4" title="This week" action={<span className="text-xs text-charcoal/75">{pkt(now - 6 * DAY, { day: "numeric", month: "short" })} – {pkt(now, { day: "numeric", month: "short" })}</span>}>
          <dl className="grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-sage-line/80">
            {weekStats.map(([label, value, note], i) => (
              <div key={label} className={`flex flex-col gap-1.5 ${i % 2 ? "ps-4 lg:ps-6" : "pe-4 lg:pe-6"} ${i > 1 ? "lg:ps-6" : ""} ${i === 0 ? "lg:ps-0" : ""}`}>
                <dt className="text-sm text-charcoal/75">{label}</dt>
                <dd className="font-display text-4xl font-bold leading-none tracking-tight text-charcoal tabular-nums">{value}</dd>
                <dd className="text-xs leading-snug">{note}</dd>
              </div>
            ))}
          </dl>
        </Box>

        <Box className="col-span-2" title="Recent inquiries" action={more("/admin/inquiries", "All inquiries")}>
          <Toggle label="Filter inquiries" options={["All", "New", "Contacted", "Closed"] as const} value={tab} onChange={setTab} />
          {feed.length ? (
            <ul className="mt-4 flex flex-col gap-1">
              {feed.map((q) => (
                <li key={q.id} className="flex items-start gap-3 rounded-xl p-2 hover:bg-sage-mist/60">
                  <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage-mist text-sm font-semibold text-charcoal">{q.name.trim()[0]?.toUpperCase()}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-charcoal">{q.name}</span>
                    <span className="block truncate text-xs text-charcoal/80">{q.subject || q.message}</span>
                    <span className="mt-1 block text-[0.7rem] text-charcoal/70">{q.city} · {ago(q.createdAt)}</span>
                  </span>
                  <Badge tone={statusTone[q.status]} icon={statusIcon[q.status]}>{q.status}</Badge>
                </li>
              ))}
            </ul>
          ) : <p className="py-8 text-center text-sm text-charcoal/80">No inquiries in this category.</p>}
        </Box>

        <Box id="calendar" className="col-span-2 scroll-mt-24" title="Calendar" action={<span className="text-xs text-charcoal/75">Visits per day · your events</span>}>
          <EventCalendar now={now} daily={quarter.series} />
        </Box>
      </div>

      {/* ── Right rail ── */}
      <aside className="grid min-w-0 auto-rows-min gap-5 md:grid-cols-2 xl:grid-cols-1">
        <Box title="How people browse" action={<span className="text-xs text-charcoal/75">Last 30 days</span>}>
          <ul className="flex flex-col gap-5">
            {insights.map((d) => (
              <li key={d.label}>
                <p className="flex items-baseline gap-2.5 text-sm text-charcoal/85">
                  <span className="font-display text-2xl font-bold leading-none text-charcoal tabular-nums">{Math.round(d.value * 100)}%</span>
                  {d.text}
                </p>
                <div aria-hidden className="mt-2.5 h-1.5 rounded-full bg-sage-mist"><div className="h-full rounded-full bg-deep-sage" style={{ width: `${Math.round(d.value * 100)}%` }} /></div>
              </li>
            ))}
          </ul>
        </Box>
        <Box title="Devices" action={<span className="text-xs text-charcoal/75">Last 30 days</span>}>
          <SegmentedBar data={devices} label="Visits by device, last 30 days" />
        </Box>
      </aside>

      {/* ── Traffic summary and funnel ── */}
      <div className="grid gap-5 md:grid-cols-6 xl:col-span-2">
        {/* Statistics: today, 7 days or 30 days */}
        <Box className="md:col-span-4" title="Traffic summary" action={<Toggle label="Period" options={["Today", "7 days", "30 days"]} value={period} onChange={setPeriod} />}>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
            <p><span className="font-sans text-5xl font-bold tracking-tight lining-nums tabular-nums">{n(r.total)}</span> <span className="text-sm text-charcoal/75">visits</span></p>
            <span aria-hidden className="hidden h-10 w-px bg-sage-line sm:block" />
            <p><span className="font-sans text-5xl font-bold tracking-tight lining-nums tabular-nums">{r.inquiries}</span> <span className="text-sm text-charcoal/75">inquiries</span></p>
          </div>
          <div className="mt-5">
            <Columns data={bars} tickEvery={period === "Today" ? 4 : 1} label={period === "Today" ? "Visits per hour, today" : period === "7 days" ? "Visits per day, last 7 days" : "Visits per week, last 30 days"} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-sage-mist p-4">
              <Icon name="clock" className="h-5 w-5 text-sage-ink" />
              <p className="mt-2 font-sans text-2xl font-bold tracking-tight lining-nums tabular-nums">{dur(r.avgDuration)}</p>
              <p className="text-xs text-charcoal/75">Avg. session duration</p>
            </div>
            <div className="rounded-2xl bg-sage-mist p-4">
              <Icon name="back" className="h-5 w-5 text-sage-ink" />
              <p className="mt-2 font-sans text-2xl font-bold tracking-tight lining-nums tabular-nums">{pct(r.bounceRate)}</p>
              <p className="text-xs text-charcoal/75">Bounce rate</p>
            </div>
          </div>
          <div className="mt-4 flex justify-end">{more("/admin/traffic", "Full traffic report")}</div>
        </Box>

        {/* Funnel */}
        <Box className="md:col-span-2" title="Conversion funnel">
          <Funnel steps={month.funnel} />
          <p className="mt-4 text-xs text-charcoal/75">Last 30 days</p>
        </Box>
      </div>

      {/* ── Full width: when people visit, what brings them, what they read ── */}
      <div className="grid gap-5 lg:grid-cols-3 xl:col-span-2">
        {/* Busiest times: visits through the day, one day or all */}
        <Box className="lg:col-span-2" title="Visits by hour" action={<span className="text-sm text-charcoal/75">Last 30 days · Pakistan time</span>}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <Toggle label="Day of the week" options={["All days", ...WEEKDAYS]} value={day} onChange={setDay} />
            <p className="text-sm"><span className="font-semibold">Peak hour: {HOURS[peakHour]}</span><span className="text-charcoal/80"> ({n(byHour[peakHour].value)} visits)</span></p>
          </div>
          <LineChart data={byHour} highlight={peakHour} label={`Visits by hour of day, ${day === "All days" ? "all days" : `${day}s`}, last 30 days, Pakistan time`} />
        </Box>

        <Box title="Inquiries by channel" action={more("/admin/traffic", "Traffic report")}>
          <ol className="flex flex-col gap-3.5">
            {byInquiries.map((c) => (
              <li key={c.source}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold">{c.source}</span>
                  <span className="tabular-nums"><span className="font-semibold">{n(c.inquiries)}</span><span className="ms-2 text-charcoal/75">{pct(c.inquiryRate)} conversion</span></span>
                </div>
                <div className="h-2.5 rounded-full bg-sage-mist"><div className="grow-x h-full rounded-full bg-deep-sage" style={{ width: `${(c.inquiries / topInq) * 100}%` }} /></div>
              </li>
            ))}
          </ol>
        </Box>
        <Box title="Top pages" action={<span className="text-xs text-charcoal/75">Last 30 days</span>}>
          <Donut data={top(month.pages, month.pageViews)} label="Page views by page, last 30 days" unit="page views" />
        </Box>
        <Box title="Top cities" action={<span className="text-xs text-charcoal/75">Last 30 days</span>}>
          <Donut pie data={top(month.cities, month.total)} label="Visits by city, last 30 days" />
        </Box>
        <Box title="Social media referrals" action={<span className="text-xs text-charcoal/75">{pct(month.socialShare)} of all visits</span>}>
          <Donut data={month.social.slice(0, 5)} label="Visits from social apps, last 30 days" unit="social visits" />
        </Box>
      </div>

      {/* ── Website content: announcement, journey, testimonials ── */}
      <div className="grid gap-5 lg:grid-cols-3 xl:col-span-2">
        <h2 className="on-dark font-display text-2xl font-semibold text-sage-white lg:col-span-3">Website content</h2>

        <Box title="Announcement bar" action={more("/admin/announcement", "Manage")}>
          <Badge tone={ann.active ? "available" : "neutral"} icon={ann.active ? "eye" : "eyeOff"}>{ann.active ? "Live on website" : "Not displayed"}</Badge>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            <div className="rounded-2xl bg-sage-mist p-3">
              <dt className="text-xs font-semibold text-charcoal/70">English</dt>
              <dd className="mt-1">{ann.en || <span className="text-charcoal/60">Not set</span>}</dd>
            </div>
            <div className="rounded-2xl bg-sage-mist p-3">
              <dt className="text-xs font-semibold text-charcoal/70">Urdu</dt>
              {ann.ur ? <dd className="mt-1 font-urdu" lang="ur" dir="rtl">{ann.ur}</dd> : <dd className="mt-1 text-charcoal/60">Not set</dd>}
            </div>
          </dl>
        </Box>

        <Box title="Journey" action={more("/admin/journey", "Manage")}>
          <p className="mb-4 text-sm text-charcoal/80">{state.milestones.length} milestones · {state.milestones.filter((m) => !m.imageUrl).length} without a photograph</p>
          <ol className="relative flex flex-col gap-3 border-s-2 border-sage-line ps-5">
            {state.milestones.slice(0, 5).map((m) => (
              <li key={m.id} className="relative">
                <span aria-hidden className="absolute -start-[1.6rem] top-1.5 h-3 w-3 rounded-full bg-deep-sage ring-4 ring-white" />
                <p className="text-xs font-semibold text-sage-ink tabular-nums">{/\d/.test(m.year) ? m.year : "Year not set"}</p>
                <p className="truncate text-sm font-semibold">{m.title.en}</p>
              </li>
            ))}
          </ol>
          {state.milestones.length > 5 && <p className="mt-3 text-xs text-charcoal/75">+{state.milestones.length - 5} more</p>}
        </Box>

        <Box title="Testimonials" action={more("/admin/testimonials", "Manage")}>
          <p className="mb-4 text-sm text-charcoal/80">
            {state.testimonials.filter((t) => t.visible).length} published · {state.testimonials.filter((t) => !t.visible).length} hidden
          </p>
          {state.testimonials.length ? (
            <ul className="flex flex-col gap-3">
              {state.testimonials.slice(0, 3).map((t) => (
                <li key={t.id} className="rounded-2xl bg-sage-mist p-3">
                  <p className="line-clamp-2 text-sm">“{t.text.en}”</p>
                  <p className="mt-2 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold">{t.name}</span>
                    {!t.visible && <Badge icon="eyeOff">Hidden</Badge>}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-2xl bg-sage-mist px-4 py-8 text-center">
              <Icon name="quote" className="h-6 w-6 text-sage-ink" />
              <p className="text-sm">No testimonials have been added.</p>
              <Link href="/admin/testimonials" className="inline-flex min-h-10 items-center gap-1.5 rounded-pill bg-charcoal px-4 text-sm font-semibold text-sage-white hover:bg-sage-ink">
                <Icon name="plus" className="h-4 w-4" /> Add testimonial
              </Link>
            </div>
          )}
        </Box>
      </div>
    </div>
  );
}

/**
 * Welcome band in the home page's dark olive: a handwritten greeting (the site's one script accent),
 * what needs attention today in a sentence, and the next entry on the admin's own calendar.
 */
function Welcome({ now, visitsToday, newInquiries }: { now: number; visitsToday: number; newInquiries: number }) {
  const { state } = useAdmin();
  const today = new Date(now).toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });
  const next = state.events.filter((e) => e.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  const time = new Date(now).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" });
  const nextWhen = next && `${next.date === today ? "Today" : new Date(`${next.date}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })}${next.time ? ` · ${new Date(`2000-01-01T${next.time}:00Z`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })}` : ""}`;
  return (
    <section className="on-dark relative col-span-2 overflow-hidden rounded-2xl bg-gradient-to-br from-charcoal via-[#2f3721] to-[#4b5735] text-sage-white ring-1 ring-sage-white/15 lg:col-span-4">
      <div className="grid sm:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="p-6 sm:p-8">
          <p className="font-script text-3xl leading-none text-sage-bright">Welcome,</p>
          <h2 className="mt-1 font-display text-4xl font-bold tracking-tight text-sage-white sm:text-5xl">Admin</h2>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-sage-white/85">
            {newInquiries ? (
              <><Link href="/admin/inquiries" className="font-semibold text-sage-bright underline decoration-sage-bright/40 underline-offset-4 hover:decoration-sage-bright">{newInquiries} new {newInquiries === 1 ? "inquiry is" : "inquiries are"}</Link> waiting for a reply</>
            ) : "Every inquiry has been answered"}
            , and the website has had <strong className="font-semibold text-sage-white tabular-nums">{visitsToday.toLocaleString("en")} {visitsToday === 1 ? "visit" : "visits"}</strong> so far today.
          </p>
          <p className="mt-6 text-sm text-sage-white/65 tabular-nums">
            {time} · {new Date(now).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Karachi" })} · Pakistan time
          </p>
        </div>
        <a href="#calendar" className="group flex flex-col justify-end gap-1 border-t border-sage-white/15 bg-sage-white/[0.04] p-6 transition-colors hover:bg-sage-white/[0.08] sm:border-s sm:border-t-0 sm:p-8">
          <span className="text-xs font-semibold text-sage-white/65">Next on your calendar</span>
          {next ? (
            <>
              <span className="font-display text-lg font-semibold leading-snug text-sage-white">{next.title}</span>
              <span className="text-sm text-sage-bright">{nextWhen}</span>
            </>
          ) : (
            <span className="text-sm text-sage-white/85">Nothing planned. <span className="font-semibold text-sage-bright underline decoration-sage-bright/40 underline-offset-4 group-hover:decoration-sage-bright">Add a meeting</span></span>
          )}
        </a>
      </div>
    </section>
  );
}
