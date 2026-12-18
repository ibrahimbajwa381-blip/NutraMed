/*
 * Traffic dashboard model (FR-13 – FR-23), shaped like the SRS `visits` / `page_views` / `events`
 * collections. Real visits come from /api/track via /api/admin/visits; `mockVisits` only feeds the tests.
 */

export const SOURCES = ["Direct", "Google", "Facebook", "Instagram", "WhatsApp", "YouTube", "TikTok", "Other referrers", "Campaign (utm)"] as const;
export type Source = (typeof SOURCES)[number];
const SOCIAL_APPS: readonly string[] = ["Facebook", "Instagram", "WhatsApp", "TikTok", "YouTube"];
export type SocialApp = "Facebook" | "Instagram" | "WhatsApp" | "TikTok" | "YouTube";
export type SocialContext = "post" | "bio" | "story" | "ad" | "chat";
export type Device = "Mobile" | "Desktop" | "Tablet";

export type Visit = {
  id: string;
  visitorId: string;
  start: number; // epoch ms
  source: Source;
  utm?: string;
  social?: { app: SocialApp; context: SocialContext };
  city: string;
  device: Device;
  browser: string;
  pages: string[]; // readable page names in order (FR-19, FR-22)
  inquiry: boolean; // contact / interest submit or WhatsApp click (FR-15)
  durationSec: number;
  isOwner: boolean; // FR-22: labelled, excluded from figures
  isBot: boolean; // FR-23: filtered out
};

export const PAGES = ["Home", "About", "Clinical Departments", "Research & Innovation", "Academy of Tibb", "Preventive Wellness", "Collaborations", "Patient Resources", "News & Events", "Contact"];
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Gujranwala", "Sialkot", "Sahiwal", "Bahawalpur", "Peshawar", "Dubai", "London"];
const BROWSERS = ["Chrome", "Safari", "Samsung Internet", "Facebook in-app", "Instagram in-app", "Firefox", "Edge"];

const PKT_OFFSET = 5 * 3600_000; // Pakistan Standard Time, UTC+5, no DST
const DAY = 86_400_000;
/** Day index in Pakistan time (FR-16). */
export const pktDay = (ts: number) => Math.floor((ts + PKT_OFFSET) / DAY);
export const pktDate = (day: number) => new Date(day * DAY); // read with UTC getters
const pktHour = (ts: number) => Math.floor(((ts + PKT_OFFSET) % DAY) / 3600_000);
const pktWeekday = (ts: number) => (pktDate(pktDay(ts)).getUTCDay() + 6) % 7; // 0 = Monday
export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const HOURS = Array.from({ length: 24 }, (_, h) => `${h % 12 || 12}${h < 12 ? "am" : "pm"}`);

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pick<T>(r: () => number, items: readonly T[], weights?: number[]) {
  if (!weights) return items[Math.floor(r() * items.length)];
  let x = r() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < items.length; i++) if ((x -= weights[i]) < 0) return items[i];
  return items[items.length - 1];
}

// Quiet nights, a late-morning rise and an evening peak (PKT hour 0–23).
const HOUR_INDEX = Array.from({ length: 24 }, (_, h) => h);
const HOUR_WEIGHTS = [2, 1, 0.6, 0.4, 0.3, 0.5, 1, 2, 3.5, 5, 6, 6.5, 7, 6.5, 6, 6, 6.5, 7.5, 8.5, 9.5, 9, 7, 4.5, 3];

export function mockVisits(now: number, days = 90, seed = 7): Visit[] {
  const r = rng(seed);
  const visitors = Array.from({ length: 900 }, (_, i) => (i * 2654435761 >>> 0).toString(16).slice(-4).toUpperCase().padStart(4, "0"));
  const out: Visit[] = [];
  const today = pktDay(now);
  for (let d = days - 1; d >= 0; d--) {
    const day = today - d;
    const weekday = new Date(day * DAY).getUTCDay();
    const base = 22 + (days - d) * 0.25 + (weekday === 5 || weekday === 0 ? 10 : 0); // growing, busier Fri/Sun
    const count = Math.round(base * (0.7 + r() * 0.6));
    for (let i = 0; i < count; i++) {
      const start = day * DAY - PKT_OFFSET + Math.floor((pick(r, HOUR_INDEX, HOUR_WEIGHTS) + r()) * 3600_000);
      if (start > now) continue;
      const source = pick(r, SOURCES, [20, 14, 22, 20, 16, 4, 3, 2, 4]);
      const socialApp = SOCIAL_APPS.includes(source) ? (source as SocialApp) : undefined;
      const device = pick(r, ["Mobile", "Desktop", "Tablet"] as Device[], [74, 20, 6]);
      const n = 1 + Math.floor(r() ** 1.8 * 5);
      const pages = ["Home", ...Array.from({ length: n - 1 }, () => pick(r, PAGES.slice(1), [10, 18, 6, 9, 4, 3, 8, 7, 14]))];
      out.push({
        id: `v${out.length}`,
        visitorId: pick(r, visitors),
        start,
        source,
        utm: source === "Campaign (utm)" ? pick(r, ["facebook_ad", "instagram_bio", "whatsapp_status"]) : undefined,
        social: socialApp ? { app: socialApp, context: socialApp === "WhatsApp" ? pick(r, ["chat", "story"] as SocialContext[], [8, 2]) : pick(r, ["post", "bio", "story", "ad"] as SocialContext[], [5, 2, 3, 2]) } : undefined,
        city: pick(r, CITIES, [24, 12, 11, 7, 8, 6, 4, 3, 5, 3, 3, 2, 1]),
        device,
        browser: socialApp === "Facebook" ? "Facebook in-app" : socialApp === "Instagram" ? "Instagram in-app" : pick(r, BROWSERS.filter((b) => !b.includes("in-app")), device === "Desktop" ? [55, 15, 0, 18, 12] : [55, 30, 15, 0, 0]),
        pages,
        inquiry: r() < (pages.includes("Contact") || pages.includes("Academy of Tibb") ? 0.22 : 0.025),
        durationSec: n === 1 ? Math.floor(5 + r() * 40) : Math.floor(n * (30 + r() * 70)),
        isOwner: r() < 0.03,
        isBot: r() < 0.04,
      });
    }
  }
  return out;
}

export type Range = 1 | 7 | 14 | 30 | 90; // 14: overview compares this week with the last
export type Granularity = "day" | "week" | "month";
export type Count = { label: string; value: number };

const tally = (keys: string[]) => {
  const m = new Map<string, number>();
  for (const k of keys) m.set(k, (m.get(k) ?? 0) + 1);
  return [...m].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
};

const fmtDay = (day: number) => pktDate(day).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** `channel` narrows every figure to one source; `channels` always compares all of them. */
export function report(all: Visit[], now: number, range: Range, granularity: Granularity = "day", channel?: Source) {
  const today = pktDay(now);
  const from = today - range + 1;
  const inRange = all.filter((v) => !v.isBot && pktDay(v.start) >= from && (!channel || v.source === channel));
  const counted = all.filter((v) => !v.isBot && !v.isOwner && pktDay(v.start) >= from);
  const visits = inRange.filter((v) => !v.isOwner);

  const channels = SOURCES.map((source) => {
    const vs = counted.filter((v) => v.source === source);
    const inq = vs.filter((v) => v.inquiry).length;
    return {
      source,
      visits: vs.length,
      share: counted.length ? vs.length / counted.length : 0,
      visitors: new Set(vs.map((v) => v.visitorId)).size,
      inquiries: inq,
      inquiryRate: vs.length ? inq / vs.length : 0,
      topPage: tally(vs.flatMap((v) => v.pages.slice(1)))[0]?.label ?? "Home",
    };
  }).sort((a, b) => b.visits - a.visits);

  const total = visits.length;
  const pageViews = visits.reduce((s, v) => s + v.pages.length, 0);
  const visitors = new Set(visits.map((v) => v.visitorId)).size;
  const inquiries = visits.filter((v) => v.inquiry).length;
  const bounces = visits.filter((v) => v.pages.length === 1).length;
  const avgDuration = total ? Math.round(visits.reduce((s, v) => s + v.durationSec, 0) / total) : 0;

  // Time series in PKT, zero-filled; `weight` says what one visit adds (1 visit, its page views, an inquiry).
  const days = Array.from({ length: range }, (_, i) => from + i);
  const seriesOf = (weight: (v: Visit) => number): Count[] => {
    const dayCounts = new Map<number, number>();
    for (const v of visits) dayCounts.set(pktDay(v.start), (dayCounts.get(pktDay(v.start)) ?? 0) + weight(v));
    if (granularity === "day" || range === 1) return days.map((d) => ({ label: fmtDay(d), value: dayCounts.get(d) ?? 0 }));
    if (granularity === "week") {
      const out: Count[] = [];
      for (let i = 0; i < days.length; i += 7) {
        const chunk = days.slice(i, i + 7);
        out.push({ label: `${fmtDay(chunk[0])} – ${fmtDay(chunk[chunk.length - 1])}`, value: chunk.reduce((s, d) => s + (dayCounts.get(d) ?? 0), 0) });
      }
      return out;
    }
    const m = new Map<string, number>();
    for (const d of days) {
      const k = pktDate(d).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
      m.set(k, (m.get(k) ?? 0) + (dayCounts.get(d) ?? 0));
    }
    return [...m].map(([label, value]) => ({ label, value }));
  };
  const series = seriesOf(() => 1);
  const busiest = series.reduce((b, c, i) => (c.value > series[b].value ? i : b), 0);

  const social = tally(visits.flatMap((v) => (v.social ? [v.social.app] : [])));
  const contexts = tally(visits.flatMap((v) => (v.social ? [v.social.context] : [])));

  // Busiest times: weekday × hour of day, Pakistan time.
  const hourly = WEEKDAYS.map(() => HOURS.map(() => 0));
  for (const v of visits) hourly[pktWeekday(v.start)][pktHour(v.start)]++;

  // Nested steps, so each one is a subset of the one before.
  const explored = visits.filter((v) => v.pages.length > 1);
  const interested = explored.filter((v) => v.pages.some((p) => p === "Clinical Departments" || p === "Academy of Tibb" || p === "Contact"));
  const funnel: Count[] = [
    { label: "Sessions", value: total },
    { label: "Multi-page sessions", value: explored.length },
    { label: "Viewed departments, academy or contact", value: interested.length },
    { label: "Inquiries submitted", value: interested.filter((v) => v.inquiry).length },
  ];

  return {
    total,
    pageViews,
    visitors,
    inquiries,
    inquiryRate: total ? inquiries / total : 0,
    bounceRate: total ? bounces / total : 0,
    avgDuration,
    series,
    pageViewSeries: seriesOf((v) => v.pages.length),
    inquirySeries: seriesOf((v) => (v.inquiry ? 1 : 0)),
    busiest,
    hourly,
    weekdays: WEEKDAYS.map((label, i) => ({ label, value: hourly[i].reduce((a, b) => a + b, 0) })),
    funnel,
    sources: tally(visits.map((v) => v.source)),
    channels,
    campaigns: tally(visits.flatMap((v) => (v.utm ? [v.utm] : []))),
    social,
    socialShare: total ? social.reduce((s, x) => s + x.value, 0) / total : 0,
    contexts,
    pages: tally(visits.flatMap((v) => v.pages)),
    devices: tally(visits.map((v) => v.device)),
    browsers: tally(visits.map((v) => v.browser)),
    cities: tally(visits.map((v) => v.city)).slice(0, 10),
    botsFiltered: all.filter((v) => v.isBot && pktDay(v.start) >= from).length,
    recent: [...inRange].sort((a, b) => b.start - a.start).slice(0, 30),
  };
}

export type Report = ReturnType<typeof report>;
