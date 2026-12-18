"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { validate, type Rule } from "@/lib/validation";
import type { Dict } from "@/lib/dictionaries/en";
import { Field, Input, Select, Textarea, describe } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { trackInquiry } from "./Tracker";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "radio" | "date" | "checkbox";
  rules?: Rule[];
  options?: { value: string; label: string }[];
  optional?: boolean;
  autoComplete?: string;
  wide?: boolean;
  placeholder?: string;
  hint?: string;
};

/**
 * Public enquiry forms: validates in the browser, then posts to /api/inquiries, which checks again, rate-limits
 * and stores it for the admin's Inquiries page. `idPrefix` doubles as the inquiry kind (see parseInquiry).
 */
const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

export function SiteForm({ fields, f, submitLabel, successText, idPrefix }: { fields: FieldDef[]; f: Dict["form"]; submitLabel: string; successText: string; idPrefix: string }) {
  const empty = Object.fromEntries(fields.map((d) => [d.name, d.type === "radio" || d.type === "select" ? (d.options?.[0]?.value ?? "") : ""]));
  const [values, setValues] = useState<Record<string, string>>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Signed-in visitors: fill empty fields from their /account profile.
  useEffect(() => {
    fetch("/api/account").then((r) => r.json()).then((me: { email: string | null; profile: Record<string, string> | null }) => {
      if (!me.email) return;
      const known: Record<string, string> = { ...me.profile, email: me.email };
      setValues((v) => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x || (k !== "language" && known[k]) || x])));
    }).catch(() => {});
  }, []);

  const schema = Object.fromEntries(fields.filter((d) => d.rules).map((d) => [d.name, d.rules!]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("website")) return setState("done"); // honeypot filled → silently drop bots

    const found = validate(values, schema);
    const msgs = Object.fromEntries(Object.entries(found).map(([k, v]) => [k, f.errors[v!]]));
    setErrors(msgs);
    if (Object.keys(msgs).length) {
      summaryRef.current?.focus();
      formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setState("sending");
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, kind: idPrefix, language: document.documentElement.lang === "ur" ? "ur" : "en" }),
    }).catch(() => null);
    if (res?.ok) {
      trackInquiry();
      return setState("done");
    }
    setState("idle");
    const fields = ((await res?.json().catch(() => null)) as { fields?: Record<string, keyof Dict["form"]["errors"]> } | null)?.fields;
    setErrors(fields ? Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, f.errors[v]])) : { _form: f.sendFailed });
    summaryRef.current?.focus();
  }

  const set = (name: string, v: string) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors((s) => { const next = { ...s }; delete next[name]; return next; });
  };

  if (state === "done") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-card bg-sage-mist p-8">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-charcoal text-sage-white"><Icon name="check" /></span>
        <h3 className="font-display text-2xl font-bold">{f.successTitle}</h3>
        <p>{successText}</p>
        <Button variant="secondary" onClick={() => { setValues(empty); setState("idle"); }}>{f.again}</Button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <p ref={summaryRef} tabIndex={-1} role="alert" className={hasErrors ? "flex items-center gap-2 rounded-xl bg-white p-4 font-medium text-clay ring-1 ring-clay sm:col-span-2" : "sr-only"}>
        {hasErrors && <><Icon name="alert" className="h-5 w-5" />{errors._form ?? f.errorSummary}</>}
      </p>

      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
      <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>{f.honeypot}<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {fields.map((d) => {
        const id = `${idPrefix}-${d.name}`;
        const err = errors[d.name];
        const common = { ...describe(id, err, d.hint), name: d.name, value: values[d.name], autoComplete: d.autoComplete, required: d.rules?.includes("required"), placeholder: d.placeholder };
        const wide = d.wide || d.type === "textarea" || d.type === "radio" || d.type === "checkbox";

        if (d.type === "checkbox") {
          return (
            <div key={d.name} className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 text-charcoal">
                <input {...describe(id, err)} type="checkbox" name={d.name} checked={values[d.name] === "yes"} onChange={(e) => set(d.name, e.target.checked ? "yes" : "")} className="mt-1 h-5 w-5 shrink-0 accent-sage-ink" />
                <span>{d.label}</span>
              </label>
              {err && <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm font-medium text-clay"><Icon name="alert" className="h-4 w-4 shrink-0" />{err}</p>}
            </div>
          );
        }

        if (d.type === "radio") {
          return (
            <fieldset key={d.name} className="flex flex-col gap-2 sm:col-span-2">
              <legend className="mb-1.5 text-sm font-semibold">{d.label}</legend>
              <div className="flex flex-wrap gap-3">
                {d.options!.map((o) => (
                  <label key={o.value} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-pill border border-deep-sage bg-white px-5 has-checked:border-2 has-checked:border-charcoal has-checked:bg-sage-mist has-checked:font-semibold">
                    <input type="radio" name={d.name} value={o.value} checked={values[d.name] === o.value} onChange={(e) => set(d.name, e.target.value)} className="h-4 w-4 accent-sage-ink" />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        }

        return (
          <Field key={d.name} id={id} label={d.label} error={err} hint={d.hint} optional={d.optional ? f.optional : undefined} className={wide ? "sm:col-span-2" : ""}>
            {d.type === "textarea" ? (
              <Textarea {...common} onChange={(e) => set(d.name, e.target.value)} />
            ) : d.type === "select" ? (
              <Select {...common} onChange={(e) => set(d.name, e.target.value)}>
                {d.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </Select>
            ) : (
              <Input {...common} type={d.type ?? "text"} onFocus={d.type === "date" ? (e) => { e.currentTarget.min = today(); } : undefined} dir={d.type === "email" || d.type === "tel" ? "ltr" : undefined} onChange={(e) => set(d.name, e.target.value)} />
            )}
          </Field>
        );
      })}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-end">
        <Button type="submit" disabled={state === "sending"} className="sm:min-w-48">
          {state === "sending" ? f.sending : submitLabel}
          {state !== "sending" && <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />}
        </Button>
      </div>
    </form>
  );
}
