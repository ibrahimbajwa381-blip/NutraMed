"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * FR-13 – FR-23: sends one hit per page view to /api/track, which builds the Visit records the admin's
 * Traffic page reads. Visit = this browser tab session; visitor = this browser (localStorage).
 * Browsers that have signed in to the admin are flagged as the owner and left out of the figures.
 */
const PAGES: Record<string, string> = { "": "Home", about: "About", departments: "Clinical Departments", research: "Research & Innovation", academy: "Academy of Tibb", wellness: "Preventive Wellness", collaborations: "Collaborations", "patient-resources": "Patient Resources", news: "News & Events", contact: "Contact" };
const REFERRERS: [RegExp, string][] = [[/google\./, "Google"], [/facebook\.|fb\./, "Facebook"], [/instagram\./, "Instagram"], [/whatsapp\.|wa\.me/, "WhatsApp"], [/youtube\.|youtu\.be/, "YouTube"], [/tiktok\./, "TikTok"]];

let last: Record<string, unknown> | null = null;
const send = (hit: Record<string, unknown>) =>
  fetch("/api/track", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(hit) }).catch(() => {});

function arrival() {
  const utm = new URLSearchParams(location.search).get("utm_source");
  if (utm) return { source: "Campaign (utm)", utm };
  const host = document.referrer ? new URL(document.referrer).host : "";
  if (!host || host === location.host) return { source: "Direct" };
  return { source: REFERRERS.find(([re]) => re.test(host))?.[1] ?? "Other referrers" };
}

function stored(storage: Storage, key: string, make: () => string) {
  let v = storage.getItem(key);
  if (!v) storage.setItem(key, (v = make()));
  return v;
}

/** Marks the current visit as one that sent a form (FR-15). */
export function trackInquiry() {
  if (last) send({ ...last, inquiry: true });
}

export function Tracker() {
  const pathname = usePathname();
  useEffect(() => {
    const page = PAGES[pathname.replace(/^\/ur(?=\/|$)/, "").split("/")[1] ?? ""];
    if (!page) return;
    try {
      const visit = JSON.parse(stored(sessionStorage, "visit", () => JSON.stringify({ id: crypto.randomUUID(), ...arrival() })));
      last = { visitId: visit.id, visitorId: stored(localStorage, "visitor", () => crypto.randomUUID()), page, source: visit.source, utm: visit.utm, isOwner: localStorage.getItem("owner") === "1" };
      send(last);
    } catch {} // storage blocked (private mode): skip tracking
  }, [pathname]);
  return null;
}
