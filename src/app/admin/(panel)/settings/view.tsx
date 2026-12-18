"use client";

import { useState, type FormEvent } from "react";
import { check } from "@/lib/validation";
import { useAdmin } from "@/components/admin/store";
import { get, set } from "@/components/admin/CollectionManager";
import { AdminPageHeader, Card } from "@/components/admin/ui";
import { Button } from "@/components/ui/Button";
import { Field, Input, describe } from "@/components/ui/Field";
import { socialNames } from "@/lib/site";

type Spec = { path: string; label: string; type?: string; dir?: "rtl" | "ltr"; hint?: string; validate?: (v: string) => string | undefined };
const url = (v: string) => (/^https:\/\/\S+\.\S+/.test(v) ? undefined : "Use a full link starting with https://");

const groups: { title: string; fields: Spec[] }[] = [
  {
    title: "Contact details",
    fields: [
      { path: "phone", label: "Phone", type: "tel", dir: "ltr", validate: (v) => (check(v, ["phone"]) ? "Enter a valid phone number." : undefined) },
      { path: "whatsapp", label: "WhatsApp number", type: "tel", dir: "ltr", hint: "With country code, e.g. 923001234567", validate: (v) => (/^\d{11,15}$/.test(v.replace(/\D/g, "")) ? undefined : "Use digits with the country code, e.g. 923001234567.") },
      { path: "email", label: "Email", type: "email", dir: "ltr", validate: (v) => (check(v, ["email"]) ? "Enter a valid email address." : undefined) },
      { path: "address.en", label: "Address (English)" },
      { path: "address.ur", label: "Address (Urdu)", dir: "rtl" },
      { path: "mapUrl", label: "Google Maps embed link", type: "url", dir: "ltr", hint: "From Google Maps → Share → Embed a map → copy the src link", validate: url },
    ],
  },
  {
    title: "Social media",
    fields: Object.entries(socialNames).map(([k, label]) => ({ path: `socials.${k}`, label, type: "url", dir: "ltr" as const, validate: url })),
  },
];

// FR-34: contact details and social links used across the whole site.
export default function SettingsAdmin() {
  const { state, update, toast } = useAdmin();
  const [draft, setDraft] = useState(() => structuredClone(state.settings));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  async function save(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    for (const f of groups.flatMap((g) => g.fields)) {
      const v = get(draft, f.path).trim();
      const m = v && f.validate?.(v);
      if (m) errs[f.path] = m;
    }
    setErrors(errs);
    if (Object.keys(errs).length) return toast("Please fix the highlighted fields.", "error");
    setSaving(true);
    const ok = await update("settings", () => draft);
    setSaving(false);
    if (ok) toast("Settings saved");
  }

  return (
    <>
      <AdminPageHeader title="Site settings" text="Leave a field empty and the website shows “To be provided” instead." />
      <form onSubmit={save} noValidate className="flex flex-col gap-6">
        {groups.map((g) => (
          <Card key={g.title} title={g.title}>
            <div className="grid gap-5 sm:grid-cols-2">
              {g.fields.map((f) => {
                const id = `set-${f.path}`;
                return (
                  <Field key={f.path} id={id} label={f.label} hint={f.hint} error={errors[f.path]} className={f.type === "url" && g.title !== "Social media" ? "sm:col-span-2" : ""}>
                    <Input {...describe(id, errors[f.path], f.hint)} type={f.type ?? "text"} dir={f.dir} lang={f.dir === "rtl" ? "ur" : undefined} value={get(draft, f.path)} onChange={(e) => setDraft((d) => set(d as never, f.path, e.target.value))} />
                  </Field>
                );
              })}
            </div>
          </Card>
        ))}
        <div className="sticky bottom-4 flex justify-end">
          <Button type="submit" disabled={saving} className="shadow-lift">{saving ? "Saving…" : "Save settings"}</Button>
        </div>
      </form>
    </>
  );
}
