"use client";

import { useState, type FormEvent } from "react";
import { useAdmin } from "@/components/admin/store";
import { AdminPageHeader, Card } from "@/components/admin/ui";
import { Button } from "@/components/ui/Button";
import { Field, Input, describe } from "@/components/ui/Field";

// FR-32: a top-of-site message in both languages, switched on or off.
export default function AnnouncementAdmin() {
  const { state, update, toast } = useAdmin();
  const [draft, setDraft] = useState(state.settings.announcement);
  const [errors, setErrors] = useState<{ en?: string; ur?: string }>({});
  const [saving, setSaving] = useState(false);

  async function save(e: FormEvent) {
    e.preventDefault();
    const errs = draft.active ? { en: draft.en.trim() ? undefined : "Write the English message.", ur: draft.ur.trim() ? undefined : "Write the Urdu message." } : {};
    setErrors(errs);
    if (errs.en || errs.ur) return;
    setSaving(true);
    const ok = await update("settings", (s) => ({ ...s, announcement: draft }));
    setSaving(false);
    if (ok) toast(draft.active ? "Announcement is live" : "Announcement turned off");
  }

  return (
    <>
      <AdminPageHeader title="Announcement bar" text="A short message shown at the very top of every page, for example an opening date." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <form onSubmit={save} noValidate className="flex flex-col gap-5">
            <label className="flex min-h-11 items-center justify-between gap-4 rounded-xl bg-sage-white p-4">
              <span>
                <span className="block font-semibold">Show the announcement</span>
                <span className="block text-sm text-charcoal/80">{draft.active ? "On — visible to all visitors" : "Off — hidden"}</span>
              </span>
              <input type="checkbox" role="switch" checked={draft.active} onChange={(e) => setDraft({ ...draft, active: e.target.checked })} className="h-6 w-6 accent-sage-ink" />
            </label>
            <Field id="ann-en" label="Message (English)" error={errors.en}>
              <Input {...describe("ann-en", errors.en)} maxLength={140} value={draft.en} onChange={(e) => setDraft({ ...draft, en: e.target.value })} placeholder="e.g. Clinic opening in Punjab soon" />
            </Field>
            <Field id="ann-ur" label="Message (Urdu)" error={errors.ur}>
              <Input {...describe("ann-ur", errors.ur)} maxLength={140} dir="rtl" lang="ur" value={draft.ur} onChange={(e) => setDraft({ ...draft, ur: e.target.value })} placeholder="مثلاً: پنجاب میں کلینک جلد کھل رہا ہے" />
            </Field>
            <div className="flex justify-end"><Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Button></div>
          </form>
        </Card>
        <Card title="Preview">
          {draft.active && (draft.en || draft.ur) ? (
            <div className="flex flex-col gap-3">
              <p className="rounded-lg bg-charcoal px-4 py-2 text-center text-sm text-sage-white">{draft.en || "—"}</p>
              <p lang="ur" dir="rtl" className="rounded-lg bg-charcoal px-4 py-2 text-center text-sm text-sage-white">{draft.ur || "—"}</p>
            </div>
          ) : (
            <p className="text-sm text-charcoal/80">The announcement is off, so nothing is shown above the header.</p>
          )}
        </Card>
      </div>
    </>
  );
}
