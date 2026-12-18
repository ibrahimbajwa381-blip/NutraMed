/*
 * Rules shared by the route handlers in src/app/api: which collections exist, server-side
 * validation of public input (NFR-03 repeats the browser checks), rate limiting and visitor parsing.
 * Pure: no Supabase or Next imports, so it runs under `node --test`.
 */
import { validate, type Rule } from "./validation.ts";
import { PAGES, SOURCES } from "./analytics.ts";

/** Lists the admin edits through the generic /api/admin/[collection] routes. */
export const EDITABLE = ["gallery", "categories", "videos", "testimonials", "milestones", "studentWork", "news", "events"] as const;
/** Lists the public site may read (events are the owner's private diary). */
export const PUBLIC = ["gallery", "categories", "videos", "testimonials", "milestones", "studentWork", "news"] as const;
/** Lists the admin may read: the editable ones plus form submissions and traffic. */
export const READABLE = [...EDITABLE, "inquiries", "visits"] as const;
export const STATUSES = ["New", "Contacted", "Closed"] as const;

export const isOneOf = <T extends string>(list: readonly T[], v: unknown): v is T => list.includes(v as T);
export const isId = (v: unknown): v is string => typeof v === "string" && /^[\w-]{1,64}$/.test(v);

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const INQUIRY_KINDS = ["contact", "appointment", "course", "collaboration", "interest"] as const;
export type InquiryKind = (typeof INQUIRY_KINDS)[number];
const COLLAB_TYPES = ["research", "academic", "industry", "clinical", "other"] as const;
const TIMES = ["morning", "afternoon", "evening"] as const;
const SOURCE: Record<InquiryKind, string> = { contact: "Contact", appointment: "Contact", course: "Academy of Tibb", collaboration: "Collaborations", interest: "Upcoming Plans" };

type Schema = Partial<Record<"name" | "phone" | "email" | "subject" | "message" | "city" | "department" | "date" | "time" | "course" | "organisation" | "collabType" | "consent", Rule[]>>;

/**
 * Public enquiry forms. Returns the stored record or field errors.
 *   contact        name, phone, email?, subject, message
 *   appointment    name, phone, email?, department, date?, time?, message, consent
 *   course         name, phone, email?, course?, message?
 *   collaboration  name, organisation, phone, email, collabType, message
 *   interest       legacy Upcoming Plans form, still accepted so old records keep their shape
 * `bookable`: departments that may take appointments (the brief: never accept bookings for services that are not operational).
 */
export function parseInquiry(body: Record<string, unknown>, now = Date.now(), bookable: readonly string[] = ["general"]) {
  const kind: InquiryKind = isOneOf(INQUIRY_KINDS, body.kind) ? body.kind : "contact";
  const v = {
    name: str(body.name, 120), phone: str(body.phone, 30), email: str(body.email, 200), subject: str(body.subject, 200),
    message: str(body.message || body.notes), city: str(body.city, 80),
    department: str(body.department, 60), date: str(body.date, 10), time: str(body.time, 20), course: str(body.course, 120),
    organisation: str(body.organisation, 160), collabType: str(body.collabType, 20), consent: body.consent === "yes" ? "yes" : "",
  };
  const base: Schema = { name: ["required"], phone: ["required", "phone"], email: ["optional-email"] };
  const schemas: Record<InquiryKind, Schema> = {
    contact: { ...base, subject: ["required"], message: ["required", "min10"] },
    appointment: { ...base, department: ["required"], message: ["required"], consent: ["required"] },
    course: base,
    collaboration: { ...base, organisation: ["required"], email: ["required", "email"], collabType: ["required"], message: ["required", "min10"] },
    interest: { name: ["required"], phone: ["required", "phone"], city: ["required"] },
  };
  const errors = validate(v, schemas[kind]);
  if (kind === "appointment" && v.department && !bookable.includes(v.department)) errors.department = "required";
  if (kind === "appointment" && v.date && (!/^\d{4}-\d{2}-\d{2}$/.test(v.date) || Number.isNaN(Date.parse(v.date)))) errors.date = "required";
  if (kind === "collaboration" && v.collabType && !isOneOf(COLLAB_TYPES, v.collabType)) errors.collabType = "required";
  if (Object.keys(errors).length) return { errors };
  return {
    inquiry: {
      ...v,
      time: isOneOf(TIMES, v.time) ? v.time : "",
      kind,
      interestType: kind === "interest" ? (body.interest === "course" ? "course" : "treatment") : "",
      language: body.language === "ur" ? "ur" : "en",
      sourcePage: str(body.sourcePage, 60) || SOURCE[kind],
      createdAt: now,
      status: "New" as const,
    },
  };
}

/**
 * Fixed-window limiter keyed by e.g. IP.
 * shortcut: in memory per server instance, so limits reset on deploy and are not shared between instances;
 * move to Upstash Redis or Vercel Firewall rate limiting if spam gets through.
 */
const hits = new Map<string, { n: number; reset: number }>();
export function rateLimited(key: string, max: number, windowMs: number, now = Date.now()) {
  const h = hits.get(key);
  if (!h || h.reset <= now) {
    if (hits.size > 10_000) hits.clear();
    hits.set(key, { n: 1, reset: now + windowMs });
    return false;
  }
  return ++h.n > max;
}

export const clientIp = (h: Headers) => h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";

export function parseAgent(ua: string) {
  return {
    device: /iPad|Tablet/i.test(ua) ? "Tablet" : /Mobi|Android|iPhone/i.test(ua) ? "Mobile" : "Desktop",
    browser: /FBAN|FBAV/.test(ua) ? "Facebook in-app" : /Instagram/.test(ua) ? "Instagram in-app" : /SamsungBrowser/.test(ua) ? "Samsung Internet"
      : /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Other",
    isBot: !ua || /bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua),
  } as const;
}

/** One page view from the site's tracker. Returns null for anything malformed. */
export function parseHit(body: Record<string, unknown>) {
  if (!isId(body.visitId) || !isId(body.visitorId) || !isOneOf(PAGES, body.page)) return null;
  return {
    visitId: body.visitId, visitorId: body.visitorId, page: body.page,
    source: isOneOf(SOURCES, body.source) ? body.source : "Direct",
    utm: str(body.utm, 100) || undefined,
    inquiry: body.inquiry === true,
    isOwner: body.isOwner === true,
  };
}

/** Visitor profile (/account). Field errors use the same keys as the site forms. */
export function parseProfile(body: Record<string, unknown>) {
  const v = { name: str(body.name, 120), phone: str(body.phone, 30), city: str(body.city, 80) };
  const errors = validate(v, { name: ["required"], phone: ["phone"] });
  if (Object.keys(errors).length) return { errors };
  return { profile: { ...v, language: body.language === "ur" ? ("ur" as const) : ("en" as const) } };
}
