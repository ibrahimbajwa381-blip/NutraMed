"use client";

import { Icon } from "@/components/ui/Icon";
import { whatsappLink } from "@/lib/site";

type Labels = { title: string; hint: string; datePlaceholder: string; namePlaceholder: string; service: string; any: string; date: string; name: string; submit: string; message: string };

/** Booking strip under the hero: picks a service, date and name, then opens WhatsApp with them filled in. Nothing is stored. */
export function BookingBar({ labels, services, whatsapp }: { labels: Labels; services: string[]; whatsapp: string }) {
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const line = (label: string, key: string) => (String(f.get(key) ?? "").trim() ? `\n${label}: ${String(f.get(key)).trim()}` : "");
    const text = labels.message + line(labels.service, "service") + line(labels.date, "date") + line(labels.name, "name");
    window.open(whatsappLink(text, whatsapp), "_blank", "noopener,noreferrer");
  }

  const field = "flex min-w-0 flex-col gap-1 px-5 py-3 md:py-2";
  const label = "text-xs font-semibold text-body";
  const control = "w-full min-h-9 bg-transparent font-semibold text-charcoal outline-none placeholder:font-normal placeholder:text-body/70 focus-visible:underline decoration-deep-sage decoration-2 underline-offset-4";

  return (
    <section aria-labelledby="book-title" className="rounded-[1.75rem] bg-white p-3 shadow-lift ring-1 ring-sage-line md:rounded-[2rem] md:p-4">
    <div className="flex flex-col gap-1 px-5 pb-3 pt-3 md:pt-2">
      <h2 id="book-title" className="font-display text-xl font-bold text-charcoal md:text-2xl">{labels.title}</h2>
      <p className="text-sm leading-relaxed text-body">{labels.hint}</p>
    </div>
    <form onSubmit={submit} className="grid items-center gap-1 divide-y divide-sage-line md:grid-cols-[1fr_1fr_1fr_auto] md:divide-x md:divide-y-0 md:rounded-pill md:p-1.5 md:ring-1 md:ring-sage-line rtl:md:divide-x-reverse">
      <label className={field}>
        <span className={label}>{labels.service}</span>
        <select name="service" defaultValue="" className={`${control} cursor-pointer`}>
          <option value="">{labels.any}</option>
          {services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className={field}>
        <span className={label}>{labels.date}</span>
        {/* date inputs ignore placeholder: stay text until focused, then open the native picker */}
        <input
          type="text"
          name="date"
          placeholder={labels.datePlaceholder}
          onFocus={(e) => { const el = e.currentTarget; el.type = "date"; el.min = new Date().toLocaleDateString("en-CA"); try { el.showPicker(); } catch {} }}
          onBlur={(e) => { if (!e.currentTarget.value) e.currentTarget.type = "text"; }}
          className={control}
        />
      </label>
      <label className={field}>
        <span className={label}>{labels.name}</span>
        <input type="text" name="name" autoComplete="name" maxLength={60} placeholder={labels.namePlaceholder} className={control} />
      </label>
      <div className="p-1 md:border-0! md:ps-3">
        <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill border-2 border-sage-ink px-6 font-semibold text-sage-ink transition-colors hover:bg-sage-ink hover:text-white md:w-auto">
          <Icon name="whatsapp" className="h-5 w-5" />
          {labels.submit}
        </button>
      </div>
    </form>
    </section>
  );
}
