"use client";

import { useState, type FormEvent } from "react";
import type { Count } from "@/lib/analytics";
import { useAdmin, type CalendarEvent, type EventKind } from "./store";
import { useConfirm } from "./ui";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea, describe } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";

const DAY = 86_400_000;
const WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const KINDS: EventKind[] = ["Meeting", "Occasion", "Reminder"];
const DOT: Record<EventKind, string> = { Meeting: "bg-charcoal", Occasion: "bg-deep-sage", Reminder: "bg-[#c9a96e]" };
const ymd = (ts: number) => new Date(ts).toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" }); // YYYY-MM-DD
const nice = (date: string, o: Intl.DateTimeFormatOptions) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
const time12 = (t: string) => (t ? new Date(`2000-01-01T${t}:00Z`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" }) : "All day");
const byWhen = (a: CalendarEvent, b: CalendarEvent) => (a.date + (a.time || "00:00")).localeCompare(b.date + (b.time || "00:00"));

/**
 * Month grid with each day's visits and the admin's own meetings and occasions.
 * Events live only in the admin state; nothing here is published to the website.
 * `daily` is the visit series ending today.
 */
export function EventCalendar({ now, daily }: { now: number; daily: Count[] }) {
  const { state, update, toast } = useAdmin();
  const { confirm, dialog } = useConfirm();
  const visits = new Map(daily.map((d, i) => [ymd(now - (daily.length - 1 - i) * DAY), d.value]));
  const [ty, tm] = ymd(now).split("-").map(Number);
  const [fy, fm] = ymd(now - (daily.length - 1) * DAY).split("-").map(Number);
  const [{ y, m }, setMonth] = useState({ y: ty, m: tm }); // m is 1–12
  const [open, setOpen] = useState<string | null>(null); // the day being edited
  const shift = (by: number) => setMonth(({ y, m }) => { const t = y * 12 + (m - 1) + by; return { y: Math.floor(t / 12), m: (t % 12) + 1 }; });
  const lead = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const todayKey = ymd(now);
  const events = state.events;
  const onDay = (key: string) => events.filter((e) => e.date === key).sort(byWhen);
  const upcoming = events.filter((e) => e.date >= todayKey).sort(byWhen).slice(0, 4);
  const remove = (e: CalendarEvent) => confirm("Delete this event?", `“${e.title}” on ${nice(e.date, { day: "numeric", month: "long" })} will be removed from your calendar.`, () => {
    update("events", (list) => list.filter((x) => x.id !== e.id)).then((ok) => ok && toast("Event deleted"));
  });
  const nav = "grid h-9 w-9 place-items-center rounded-lg hover:bg-sage-mist disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} disabled={y * 12 + m <= fy * 12 + fm} className={nav}><Icon name="chevron" label="Previous month" className="h-4 w-4 rotate-180" /></button>
        <p className="text-sm font-semibold text-charcoal" aria-live="polite">{nice(`${y}-${String(m).padStart(2, "0")}-01`, { month: "long", year: "numeric" })}</p>
        <button type="button" onClick={() => shift(1)} disabled={y * 12 + m >= ty * 12 + tm + 24} className={nav}><Icon name="chevron" label="Next month" className="h-4 w-4" /></button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEK.map((d) => <span key={d} className="pb-1 text-[0.7rem] font-semibold text-charcoal/60">{d}</span>)}
        {Array.from({ length: lead }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const key = `${y}-${String(m).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
          const v = visits.get(key);
          const list = onDay(key);
          const today = key === todayKey;
          const label = `${nice(key, { weekday: "long", day: "numeric", month: "long" })}${v !== undefined ? `, ${v} visits` : ""}${list.length ? `, ${list.length} event${list.length > 1 ? "s" : ""}` : ""}. Add or view events`;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setOpen(key)}
              aria-label={label}
              aria-current={today ? "date" : undefined}
              className={`flex min-h-14 flex-col items-center rounded-lg py-1.5 transition-colors ${today ? "bg-charcoal text-sage-white" : `hover:bg-sage-mist ${key < todayKey && v === undefined ? "text-charcoal/35" : "text-charcoal"}`} ${list.length && !today ? "bg-sage-mist/60" : ""}`}
            >
              <span className="text-sm font-semibold tabular-nums">{i + 1}</span>
              <span className={`text-[0.65rem] tabular-nums ${today ? "text-sage-bright" : "text-sage-ink"}`}>{v ?? " "}</span>
              {list.length > 0 && (
                <span aria-hidden className="mt-0.5 flex gap-0.5">
                  {list.slice(0, 3).map((e) => <span key={e.id} className={`h-1.5 w-1.5 rounded-full ${today ? "bg-sage-bright" : DOT[e.kind]}`} />)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5 border-t border-sage-line/70 pt-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-charcoal">Upcoming</p>
          <button type="button" onClick={() => setOpen(todayKey)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-charcoal px-3 text-xs font-semibold text-sage-white hover:bg-sage-ink">
            <Icon name="plus" className="h-3.5 w-3.5" /> Add event
          </button>
        </div>
        {upcoming.length ? (
          <ul className="flex flex-col gap-1.5">
            {upcoming.map((e) => <EventRow key={e.id} e={e} onDelete={() => remove(e)} />)}
          </ul>
        ) : (
          <p className="rounded-xl bg-sage-mist/50 px-4 py-4 text-center text-sm text-charcoal/75">No upcoming meetings or occasions. Click any day to add one.</p>
        )}
        <p className="mt-3 flex items-center gap-1.5 text-xs text-charcoal/65"><Icon name="eyeOff" className="h-3.5 w-3.5" /> Private to the admin panel, never shown on the website.</p>
      </div>

      {open && <DayDialog date={open} events={onDay(open)} onClose={() => setOpen(null)} onDelete={remove} />}
      {dialog}
    </div>
  );
}

function EventRow({ e, onDelete }: { e: CalendarEvent; onDelete: () => void }) {
  return (
    <li className="flex items-center gap-3 rounded-xl p-2 hover:bg-sage-mist/60">
      <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-sage-mist leading-none">
        <span className="text-[0.6rem] font-semibold uppercase text-sage-ink">{nice(e.date, { month: "short" })}</span>
        <span className="mt-0.5 text-base font-bold text-charcoal tabular-nums">{nice(e.date, { day: "numeric" })}</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-charcoal">{e.title}</span>
        <span className="flex items-center gap-1.5 text-xs text-charcoal/70">
          <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${DOT[e.kind]}`} />{e.kind} · {time12(e.time)}
        </span>
        {e.note && <span className="block truncate text-xs text-charcoal/60" title={e.note}>{e.note}</span>}
      </span>
      <button type="button" onClick={onDelete} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-charcoal/60 hover:bg-white hover:text-clay">
        <Icon name="trash" label={`Delete ${e.title}`} className="h-4 w-4" />
      </button>
    </li>
  );
}

/** One day: its events, and a form to add another (the date can still be changed). */
function DayDialog({ date, events, onClose, onDelete }: { date: string; events: CalendarEvent[]; onClose: () => void; onDelete: (e: CalendarEvent) => void }) {
  const { update, toast } = useAdmin();
  const [draft, setDraft] = useState({ date, time: "", title: "", kind: "Meeting" as EventKind, note: "" });
  const [error, setError] = useState<string>();

  function save(ev: FormEvent) {
    ev.preventDefault();
    if (!draft.title.trim()) return setError("Write a title for the event.");
    update("events", (list) => [...list, { ...draft, title: draft.title.trim(), note: draft.note.trim(), id: `ev${Date.now()}` }]).then((ok) => ok && toast("Event added to your calendar"));
    onClose();
  }

  return (
    <Modal open onClose={onClose} title={nice(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}>
      {events.length > 0 && (
        <ul className="mb-5 flex flex-col gap-1.5">
          {events.map((e) => <EventRow key={e.id} e={e} onDelete={() => onDelete(e)} />)}
        </ul>
      )}
      <form onSubmit={save} noValidate className="flex flex-col gap-4">
        <Field id="ev-title" label="Title" error={error}>
          <Input {...describe("ev-title", error)} value={draft.title} onChange={(e) => { setDraft({ ...draft, title: e.target.value }); setError(undefined); }} placeholder="e.g. Meeting with clinic staff" autoFocus />
        </Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field id="ev-kind" label="Type">
            <Select id="ev-kind" value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as EventKind })}>
              {KINDS.map((k) => <option key={k}>{k}</option>)}
            </Select>
          </Field>
          <Field id="ev-date" label="Date">
            <Input id="ev-date" type="date" required value={draft.date} onChange={(e) => e.target.value && setDraft({ ...draft, date: e.target.value })} />
          </Field>
          <Field id="ev-time" label="Time" optional="optional">
            <Input id="ev-time" type="time" value={draft.time} onChange={(e) => setDraft({ ...draft, time: e.target.value })} />
          </Field>
        </div>
        <Field id="ev-note" label="Note" optional="optional">
          <Textarea id="ev-note" rows={3} value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} placeholder="Place, people, anything to remember" />
        </Field>
        <p className="flex items-center gap-1.5 text-xs text-charcoal/70"><Icon name="eyeOff" className="h-3.5 w-3.5" /> Only you see this, in the admin panel. It is not shown on the website.</p>
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="dark"><Icon name="plus" className="h-4 w-4" /> Add event</Button>
        </div>
      </form>
    </Modal>
  );
}
