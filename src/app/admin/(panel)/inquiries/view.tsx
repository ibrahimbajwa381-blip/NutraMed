"use client";

import { useMemo, useState } from "react";
import { toCsv } from "@/lib/csv";
import { useAdmin, type Inquiry, type InquiryStatus } from "@/components/admin/store";
import { AdminPageHeader, EmptyState, SearchInput, useConfirm } from "@/components/admin/ui";
import { Box } from "@/components/admin/bento";
import { Columns, Donut } from "@/components/admin/charts";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Field";

const STATUSES: InquiryStatus[] = ["New", "Contacted", "Closed"];
const statusIcon = { New: "alert", Contacted: "phone", Closed: "check" } as const;
const statusTone = { New: "available", Contacted: "accent", Closed: "neutral" } as const;

const when = (ts: number) => new Date(ts).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const waNumber = (p: string) => p.replace(/\D/g, "").replace(/^0/, "92"); // local 03xx → 923xx
const ago = (ts: number) => { const h = Math.round((Date.now() - ts) / 3600_000); return h < 1 ? "Just now" : h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`; };
const DAY = 86_400_000;
const KINDS = { appointment: "Appointment request", contact: "General enquiry", course: "Course enquiry", collaboration: "Partnership enquiry", interest: "Interest (old form)" } as const;
const kindLabel = (q: Inquiry) => (q.kind === "interest" ? `Interest · ${q.interestType === "course" ? "Course" : "Treatment"}` : KINDS[q.kind]);

// FR-33: view, search, filter, set status, one-tap WhatsApp / call, CSV export.
export default function Inquiries() {
  const { state, update, toast } = useAdmin();
  const { confirm, dialog } = useConfirm();
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("");
  const [status, setStatus] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return state.inquiries
      .filter((x) => (!kind || x.kind === kind) && (!status || x.status === status))
      .filter((x) => !needle || [x.name, x.phone, x.email, x.subject, x.message, x.city, x.organisation ?? ""].some((v) => v.toLowerCase().includes(needle)))
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [state.inquiries, q, kind, status]);
  const open = state.inquiries.find((x) => x.id === openId) ?? null;

  const setStatusOf = (id: string, s: InquiryStatus) => {
    update("inquiries", (list) => list.map((x) => (x.id === id ? { ...x, status: s } : x))).then((ok) => ok && toast(`Marked as ${s}`));
  };

  function exportCsv() {
    const cols = ["createdAt", "kind", "status", "name", "phone", "email", "organisation", "city", "department", "date", "time", "course", "collabType", "interestType", "subject", "message", "consent", "language", "sourcePage"];
    const csv = toCsv(rows.map((r) => ({ ...r, createdAt: new Date(r.createdAt).toISOString() })), cols);
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" })); // BOM so Excel reads Urdu
    const a = Object.assign(document.createElement("a"), { href: url, download: `inquiries-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click();
    URL.revokeObjectURL(url);
    toast(`Exported ${rows.length} inquiries`);
  }

  const counts = Object.fromEntries(STATUSES.map((s) => [s, state.inquiries.filter((x) => x.status === s).length]));

  const [now] = useState(() => Date.now());
  const last14 = Array.from({ length: 14 }, (_, i) => {
    const start = new Date(now - (13 - i) * DAY).setHours(0, 0, 0, 0);
    return {
      label: new Date(start).toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      value: state.inquiries.filter((x) => x.createdAt >= start && x.createdAt < start + DAY).length,
    };
  });
  const cities = Object.entries(state.inquiries.reduce<Record<string, number>>((m, x) => (x.city && (m[x.city] = (m[x.city] ?? 0) + 1), m), {}))
    .sort((a, b) => b[1] - a[1]).slice(0, 5);
  const appointments = state.inquiries.filter((x) => x.kind === "appointment").length;
  const pickStatus = (s: string) => setStatus(status === s ? "" : s);
  const tiles: { key: string; label: string; value: number; icon: IconName; sub: string }[] = [
    { key: "", label: "All inquiries", value: state.inquiries.length, icon: "inbox", sub: `${appointments} appointment request${appointments === 1 ? "" : "s"}` },
    { key: "New", label: "New", value: counts.New, icon: statusIcon.New, sub: "Awaiting a reply" },
    { key: "Contacted", label: "Contacted", value: counts.Contacted, icon: statusIcon.Contacted, sub: "Reply sent" },
    { key: "Closed", label: "Closed", value: counts.Closed, icon: statusIcon.Closed, sub: "Resolved" },
  ];

  return (
    <>
      {/* Header */}
      <AdminPageHeader
        title="Inquiries"
        text="Submissions from the contact form and the Clinic & Institute interest form. Replies are sent manually by WhatsApp or phone."
        actions={
          <button type="button" onClick={exportCsv} disabled={!rows.length} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-sage-bright px-4 text-sm font-semibold text-charcoal hover:bg-sage-white disabled:opacity-50">
            <Icon name="download" className="h-4 w-4" /> Export CSV
          </button>
        }
      />

      {/* Status tiles double as filters */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {tiles.map((t) => {
          const on = status === t.key;
          return (
            <button
              key={t.label}
              type="button"
              aria-pressed={on}
              onClick={() => pickStatus(t.key)}
              className={`flex flex-col gap-3 rounded-2xl p-5 text-start ring-1 ring-sage-line/70 transition-colors sm:p-6 ${on ? "bg-charcoal text-sage-white" : "bg-white hover:bg-sage-mist/60"}`}
            >
              <span className={`flex items-center gap-2 text-sm ${on ? "text-sage-white/80" : "text-charcoal/80"}`}>
                <span className={`grid h-8 w-8 place-items-center rounded-full ${on ? "bg-sage-white/15" : "bg-sage-mist"}`}><Icon name={t.icon} className={`h-4 w-4 ${on ? "text-sage" : "text-sage-ink"}`} /></span>
                {t.label}
              </span>
              <span className="font-sans text-3xl font-bold tracking-tight lining-nums tabular-nums">{t.value}</span>
              <span className={`text-xs ${on ? "text-sage-white/75" : "text-charcoal/75"}`}>{t.sub}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        {/* Inbox */}
        <Box title={status ? `${status} inquiries` : "All inquiries"} action={<span className="text-xs text-charcoal/75">{rows.length} result{rows.length === 1 ? "" : "s"}</span>}>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <SearchInput value={q} onChange={setQ} label="Search name, phone, city…" />
            <label className="sm:w-52">
              <span className="sr-only">Form type</span>
              <Select value={kind} onChange={(e) => setKind(e.target.value)} className="min-h-11 rounded-pill py-2 text-sm">
                <option value="">All forms</option>
                {Object.entries(KINDS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
              </Select>
            </label>
          </div>
          <p className="sr-only" aria-live="polite">{rows.length} inquiries</p>

          {rows.length === 0 ? (
            <EmptyState title="No inquiries match" text="Clear the search or filters to see all inquiries." />
          ) : (
            <ul className="flex flex-col gap-2.5">
              {rows.map((x) => (
                <li key={x.id} className="flex flex-col gap-3 rounded-2xl bg-sage-mist/50 p-3 transition-colors hover:bg-sage-mist md:flex-row md:items-center">
                  <button type="button" onClick={() => setOpenId(x.id)} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-start">
                    <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sage font-semibold">{x.name.trim()[0]?.toUpperCase()}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">{x.name}</span>
                        <Badge tone={statusTone[x.status]} icon={statusIcon[x.status]}>{x.status}</Badge>
                      </span>
                      <span className="mt-0.5 block truncate text-sm">{x.subject || "Interest registration"}</span>
                      <span className="mt-0.5 block truncate text-xs text-charcoal/70">{[kindLabel(x), x.department, x.organisation, x.city].filter(Boolean).join(" · ")} · {x.language === "ur" ? "Urdu" : "English"} · <span title={when(x.createdAt)}>{ago(x.createdAt)}</span></span>
                    </span>
                  </button>
                  <div className="flex flex-wrap items-center gap-2 md:shrink-0">
                    <a href={`https://wa.me/${waNumber(x.phone)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${x.name}`} className="inline-flex min-h-10 items-center gap-1.5 rounded-pill bg-charcoal px-3.5 text-xs font-semibold text-sage-white hover:bg-sage-ink">
                      <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
                    </a>
                    <a href={`tel:${x.phone.replace(/\s/g, "")}`} aria-label={`Call ${x.name}`} className="inline-flex min-h-10 items-center gap-1.5 rounded-pill bg-white px-3.5 text-xs font-semibold hover:bg-sage">
                      <Icon name="phone" className="h-4 w-4" /> Call
                    </a>
                    <label>
                      <span className="sr-only">Status for {x.name}</span>
                      <Select value={x.status} onChange={(e) => setStatusOf(x.id, e.target.value as InquiryStatus)} className="min-h-10 w-32 rounded-pill py-1.5 text-xs">
                        {STATUSES.map((st) => <option key={st}>{st}</option>)}
                      </Select>
                    </label>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Box>

        {/* Insights */}
        <aside className="grid auto-rows-min gap-5 md:grid-cols-2 xl:grid-cols-1">
          <Box title="By status">
            <Donut data={STATUSES.map((st) => ({ label: st, value: counts[st] }))} label="Inquiries by status" unit="inquiries" />
          </Box>
          <Box title="Received, last 14 days">
            <Columns data={last14} label="Inquiries received per day, last 14 days" unit="inquiries" tickEvery={4} />
          </Box>
          <Box title="Top cities" className="md:col-span-2 xl:col-span-1">
            <ol className="flex flex-col gap-3">
              {cities.map(([city, c]) => (
                <li key={city}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-sage-ink" />{city}</span>
                    <span className="font-semibold tabular-nums">{c}</span>
                  </div>
                  <div className="h-2 rounded-full bg-sage-mist"><div className="grow-x h-full rounded-full bg-deep-sage" style={{ width: `${(c / (cities[0]?.[1] || 1)) * 100}%` }} /></div>
                </li>
              ))}
            </ol>
          </Box>
        </aside>
      </div>

      <Modal open={!!open} onClose={() => setOpenId(null)} title={open?.name ?? ""} size="md">
        {open && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              <Badge tone={statusTone[open.status]} icon={statusIcon[open.status]}>{open.status}</Badge>
              <Badge>{kindLabel(open)}</Badge>
            </div>
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {([["Phone", open.phone], ["Email", open.email || "—"], ["Organisation", open.organisation], ["City", open.city], ["Department", open.department], ["Preferred date", open.date], ["Preferred time", open.time], ["Programme", open.course], ["Collaboration", open.collabType], ["Received", when(open.createdAt)], ["Language", open.language === "ur" ? "Urdu" : "English"], ["From page", open.sourcePage]] as const).filter(([, v]) => v).map(([k, v]) => (
                <div key={k}><dt className="text-charcoal/75">{k}</dt><dd className="font-medium">{v}</dd></div>
              ))}
            </dl>
            {open.subject && <div><p className="text-sm text-charcoal/75">Subject</p><p className="font-semibold">{open.subject}</p></div>}
            {open.message && <p className="rounded-xl bg-white p-4 ring-1 ring-sage-line">{open.message}</p>}
            <div className="flex flex-wrap gap-2 border-t border-sage-line pt-5">
              {STATUSES.map((s) => (
                <Button key={s} variant={open.status === s ? "dark" : "secondary"} aria-pressed={open.status === s} onClick={() => setStatusOf(open.id, s)} className="min-h-10! px-4!">
                  {s}
                </Button>
              ))}
              <Button
                variant="ghost"
                className="ms-auto text-clay!"
                onClick={() => confirm("Delete this inquiry?", `The message from ${open.name} will be removed permanently.`, () => { setOpenId(null); update("inquiries", (l) => l.filter((x) => x.id !== open.id)).then((ok) => ok && toast("Inquiry deleted")); })}
              >
                <Icon name="trash" className="h-4 w-4" /> Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
      {dialog}
    </>
  );
}
