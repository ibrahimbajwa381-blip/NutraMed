"use client";

import { useState, type ReactNode } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { FadeImage } from "@/components/ui/FadeImage";
import { img } from "@/lib/content";

/**
 * Page header shared by every admin page: the home page's herbs photo under a dark olive scrim, with
 * title, one line of context and actions. `onDark` drops the banner for a page that already
 * sits on the photo (Overview).
 */
export function AdminPageHeader({ title, text, actions, children, onDark }: { title: string; text?: ReactNode; actions?: ReactNode; children?: ReactNode; onDark?: boolean }) {
  return (
    <header className={`on-dark relative mb-6 flex flex-col gap-4 text-sage-white sm:flex-row sm:items-end sm:justify-between ${onDark ? "" : "overflow-hidden rounded-2xl bg-charcoal p-6 ring-1 ring-sage-line/40 sm:p-8"}`}>
      {!onDark && (
        <>
          <FadeImage src={img("/images/services/natural-medicine.jpg")} alt="" fill loading="eager" sizes="(min-width: 1024px) 75vw, 100vw" className="object-cover object-[75%_50%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/60 max-sm:to-charcoal/80" />
        </>
      )}
      <div className="relative max-w-2xl">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-[2.5rem] sm:leading-[1.1]">{title}</h1>
        {text && <p className="mt-2 text-sm text-sage-white/80">{text}</p>}
        {children}
      </div>
      {actions && <div className="relative flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

/** Card used across the admin: white panel with a hairline border. */
export function Card({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 rounded-2xl bg-white p-5 ring-1 ring-sage-line/70 sm:p-6 ${className}`}>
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

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-sage-line bg-sage-mist/30 px-6 py-14 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-sage-ink"><Icon name="leaf" /></span>
      <p className="font-semibold">{title}</p>
      {text && <p className="max-w-sm text-sm text-charcoal/80">{text}</p>}
      {action}
    </div>
  );
}

/** FR-36: every delete asks first. */
export function useConfirm() {
  const [pending, setPending] = useState<{ title: string; text: string; run: () => void } | null>(null);
  const dialog = (
    <Modal open={!!pending} onClose={() => setPending(null)} title={pending?.title ?? ""} size="sm">
      <p className="text-charcoal/85">{pending?.text}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <Button variant="secondary" onClick={() => setPending(null)}>Cancel</Button>
        <Button variant="dark" className="bg-clay! hover:bg-charcoal!" onClick={() => { pending?.run(); setPending(null); }}>
          <Icon name="trash" className="h-4 w-4" /> Delete
        </Button>
      </div>
    </Modal>
  );
  return { confirm: (title: string, text: string, run: () => void) => setPending({ title, text, run }), dialog };
}

export function SearchInput({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label className="relative flex-1 sm:max-w-xs">
      <span className="sr-only">{label}</span>
      <Icon name="search" className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-sage-ink" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        className="min-h-11 w-full rounded-pill border border-deep-sage bg-white ps-10 pe-4 text-sm placeholder:text-charcoal/60 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sage-ink/70"
      />
    </label>
  );
}
