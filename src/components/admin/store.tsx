"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { GalleryCategory, GalleryItem, Milestone, NewsItem, StudentWork, Testimonial, Video } from "@/lib/content";
import type { Settings } from "@/lib/site";
import type { Visit } from "@/lib/analytics";

/*
 * Admin Panel state (FR-24 – FR-36). Loaded from /api once on entry; every `update` changes the
 * screen at once and saves in the background (reverted with an error toast if the save fails).
 */

export type InquiryStatus = "New" | "Contacted" | "Closed";
export type Inquiry = {
  id: string;
  kind: "contact" | "appointment" | "course" | "collaboration" | "interest";
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  city: string;
  interestType: "" | "treatment" | "course";
  // newer forms; absent on older records
  organisation?: string;
  department?: string;
  date?: string;
  time?: string;
  course?: string;
  collabType?: string;
  consent?: string;
  language: "en" | "ur";
  sourcePage: string;
  createdAt: number;
  status: InquiryStatus;
};

/** Admin-only diary entry: kept in the admin state and never read by the public site. */
export type EventKind = "Meeting" | "Occasion" | "Reminder";
export type CalendarEvent = { id: string; date: string /* YYYY-MM-DD, Pakistan time */; time: string /* HH:MM or "" */; title: string; kind: EventKind; note: string };

export type AdminState = {
  gallery: GalleryItem[]; // array position = display order
  categories: GalleryCategory[];
  videos: Video[];
  testimonials: Testimonial[];
  milestones: Milestone[];
  studentWork: StudentWork[];
  news: NewsItem[];
  events: CalendarEvent[];
  inquiries: Inquiry[];
  visits: Visit[]; // read-only: written by the site's tracker
  settings: Settings;
};
const LISTS = ["gallery", "categories", "videos", "testimonials", "milestones", "studentWork", "news", "events", "inquiries"] as const;

class SignedOut extends Error {}

async function call(method: string, url: string, body?: unknown) {
  const res = await fetch(url, { method, headers: body === undefined ? undefined : { "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (res.status === 401) throw new SignedOut();
  if (!res.ok) throw new Error(((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? `Request failed (${res.status})`);
  return res.status === 204 ? null : res.json();
}

async function load(): Promise<AdminState> {
  const [lists, visits, settings] = await Promise.all([
    Promise.all(LISTS.map((k) => call("GET", `/api/admin/${k}`))),
    call("GET", "/api/admin/visits?days=91"),
    call("GET", "/api/settings"),
  ]);
  return { ...Object.fromEntries(LISTS.map((k, i) => [k, lists[i]])), visits, settings } as AdminState;
}

/** Sends one change to the server: whole list for content, per-item calls for inquiries. */
async function sync<K extends keyof AdminState>(key: K, prev: AdminState[K], next: AdminState[K]) {
  if (key === "settings") return call("PUT", "/api/settings", next);
  if (key === "inquiries") {
    const before = new Map((prev as Inquiry[]).map((x) => [x.id, x]));
    const kept = new Set((next as Inquiry[]).map((x) => x.id));
    return Promise.all([
      ...[...before.keys()].filter((id) => !kept.has(id)).map((id) => call("DELETE", `/api/admin/inquiries/${id}`)),
      ...(next as Inquiry[]).filter((x) => before.has(x.id) && before.get(x.id)!.status !== x.status).map((x) => call("PATCH", `/api/admin/inquiries/${x.id}`, { status: x.status })),
    ]);
  }
  if (key === "visits") return;
  return call("PUT", `/api/admin/${key}`, next);
}

/** Uploads a file straight to Storage and returns the URL to save in the item. */
/** Upload limits, in MB: the same as the Supabase buckets (videos: DR_aymend, photos: site-images). */
const MAX_MB = { video: 50, photo: 10 };

export async function uploadFile(file: File) {
  const kind = /\.(mp4|webm)$/i.test(file.name) ? "video" : "photo";
  const mb = file.size / 1_048_576;
  // Check first: Supabase only refuses a too-big file after receiving all of it.
  if (mb > MAX_MB[kind]) throw new Error(`"${file.name}" is ${mb.toFixed(1)} MB. A ${kind} can be at most ${MAX_MB[kind]} MB.`);
  const { uploadUrl, url } = (await call("POST", "/api/admin/upload", { name: file.name })) as { uploadUrl: string; url: string };
  const res = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type || "application/octet-stream" }, body: file });
  if (!res.ok) throw new Error(((await res.json().catch(() => ({}))) as { message?: string }).message ?? `storage answered ${res.status}`);
  return url;
}

export async function signOut() {
  await fetch("/api/admin/session", { method: "DELETE" });
}

type Toast = { id: number; text: string; tone: "ok" | "error" };
type Update = <K extends keyof AdminState>(key: K, fn: (prev: AdminState[K]) => AdminState[K]) => Promise<boolean>;

const Ctx = createContext<{
  state: AdminState;
  /** Changes the state now and saves it; resolves false (after reverting) when the save fails. */
  update: Update;
  toast: (text: string, tone?: Toast["tone"]) => void;
} | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<AdminState | null>(null);
  const [failed, setFailed] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const current = useRef<AdminState | null>(null);
  const queue = useRef<Partial<Record<keyof AdminState, Promise<unknown>>>>({});

  useEffect(() => {
    load().then((s) => { current.current = s; setState(s); }).catch((e) => (e instanceof SignedOut ? router.replace("/admin/login") : setFailed(String(e.message))));
  }, [router]);

  const toast = useCallback((text: string, tone: Toast["tone"] = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const update = useCallback<Update>(async (key, fn) => {
    const prev = current.current![key];
    const next = fn(prev);
    current.current = { ...current.current!, [key]: next };
    setState(current.current);
    // Saves of one list run in order, so a quick reorder never lands before the edit it follows.
    const run = (queue.current[key] ?? Promise.resolve()).catch(() => {}).then(() => sync(key, prev, next));
    queue.current[key] = run;
    try {
      await run;
      return true;
    } catch (e) {
      if (e instanceof SignedOut) { router.replace("/admin/login"); return false; }
      if (current.current![key] === next) { current.current = { ...current.current!, [key]: prev }; setState(current.current); }
      toast(`Not saved: ${(e as Error).message}`, "error");
      return false;
    }
  }, [router, toast]);

  if (!state) {
    return (
      <div role="status" className="grid min-h-dvh place-items-center bg-sage-white p-6 text-center text-charcoal">
        {failed ? (
          <span className="flex flex-col items-center gap-3">
            <span className="font-semibold">The admin could not load.</span>
            <span className="text-sm text-charcoal/80">{failed}</span>
            <button type="button" onClick={() => location.reload()} className="rounded-pill bg-charcoal px-5 py-2 font-semibold text-sage-white">Try again</button>
          </span>
        ) : (
          <span className="flex items-center gap-3">
            <span aria-hidden className="h-5 w-5 animate-spin rounded-full border-2 border-deep-sage border-t-transparent motion-reduce:animate-none" />
            Loading admin…
          </span>
        )}
      </div>
    );
  }

  return (
    <Ctx.Provider value={{ state, update, toast }}>
      {children}
      <div aria-live="polite" className="fixed inset-x-4 bottom-4 z-[60] flex flex-col items-center gap-2 sm:inset-x-auto sm:end-6">
        {toasts.map((t) => (
          <p key={t.id} role="status" className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium shadow-lift ${t.tone === "ok" ? "bg-charcoal text-sage-white" : "bg-white text-clay ring-2 ring-clay"}`}>
            <span aria-hidden>{t.tone === "ok" ? "✓" : "!"}</span>
            {t.text}
          </p>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useAdmin() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAdmin must be used inside <AdminProvider>");
  return c;
}

