"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "./store";
import { useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import en from "@/lib/dictionaries/en";

export const adminNav: { href: string; label: string; icon: IconName; fr: string }[] = [
  { href: "/admin", label: "Overview", icon: "home", fr: "FR-25" },
  { href: "/admin/traffic", label: "Traffic", icon: "chart", fr: "FR-13" },
  { href: "/admin/inquiries", label: "Inquiries", icon: "inbox", fr: "FR-33" },
  { href: "/admin/news", label: "News & Events", icon: "flag", fr: "Brief p.10" },
  { href: "/admin/gallery", label: "Gallery", icon: "image", fr: "FR-26/27" },
  { href: "/admin/videos", label: "Videos", icon: "video", fr: "FR-28" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "quote", fr: "FR-29" },
  { href: "/admin/journey", label: "Founder milestones", icon: "award", fr: "FR-30" },
  { href: "/admin/student-work", label: "Student Work", icon: "users", fr: "FR-31" },
  { href: "/admin/announcement", label: "Announcement", icon: "alert", fr: "FR-32" },
  { href: "/admin/settings", label: "Site settings", icon: "settings", fr: "FR-34" },
];

/** FR-36: mobile-friendly shell — fixed sidebar on desktop, drawer on phones. */
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const current = [...adminNav].reverse().find((n) => (n.href === "/admin" ? pathname === n.href : pathname.startsWith(n.href)));
  const groups = [
    { label: "Analytics", items: adminNav.slice(0, 3) },
    { label: "Content", items: adminNav.slice(3, 10) },
    { label: "Settings", items: adminNav.slice(10) },
  ];
  const item = "flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-charcoal transition-colors hover:bg-sage-mist/70 hover:text-charcoal";

  const nav = (
    <nav aria-label="Admin" className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 pb-3">
      {groups.map((g) => (
        <div key={g.label} className="flex flex-col gap-0.5">
          <p className="px-3 pb-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-sage-ink">{g.label}</p>
          {g.items.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={current === n ? "page" : undefined}
              className={`${item} aria-[current=page]:bg-charcoal aria-[current=page]:font-bold aria-[current=page]:text-sage-white`}
            >
              <Icon name={n.icon} className="h-[1.125rem] w-[1.125rem] shrink-0" />
              {n.label}
            </Link>
          ))}
        </div>
      ))}
      <div className="mt-auto flex flex-col gap-0.5 border-t border-sage-line/70 pt-3">
        <Link href="/" className={item}><Icon name="globe" className="h-[1.125rem] w-[1.125rem]" /> View website</Link>
        <button type="button" onClick={() => signOut().then(() => router.replace("/admin/login"))} className={`${item} text-start`}><Icon name="logout" className="h-[1.125rem] w-[1.125rem]" /> Sign out</button>
      </div>
    </nav>
  );

  const brand = (
    <div className="flex items-center gap-3 px-6 py-6">
      {/* eslint-disable-next-line @next/next/no-img-element -- static favicon SVG */}
      <img src="/images/logo-mark.webp" alt="" className="h-9 w-auto shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className="font-bold text-charcoal">{en.meta.siteName}</span>
        <span className="text-xs text-sage-ink">{en.meta.tagline}</span>
      </span>
    </div>
  );

  return (
    <div className="min-h-dvh bg-[#f6f5f0] lg:grid lg:grid-cols-[15.5rem_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-e border-sage-line/70 bg-white lg:flex">
        {brand}
        {nav}
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden />
          <aside className="absolute inset-y-0 start-0 flex w-72 flex-col bg-white shadow-lift">
            <div className="flex items-center justify-between pe-3">
              {brand}
              <button type="button" autoFocus onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-sage-mist/70">
                <Icon name="close" label="Close menu" />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-sage-line/70 bg-white px-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setOpen(true)} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-lg border border-sage-line bg-white lg:hidden">
              <Icon name="menu" label="Open admin menu" />
            </button>
            <p className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-charcoal/55 sm:inline">Admin</span>
              <span aria-hidden className="hidden text-charcoal/30 sm:inline">/</span>
              <span className="truncate font-semibold text-charcoal">{current?.label ?? "Admin"}</span>
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-charcoal text-sm font-semibold text-sage-bright">A</span>
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
