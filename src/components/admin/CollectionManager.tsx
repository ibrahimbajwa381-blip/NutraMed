"use client";

/* eslint-disable @next/next/no-img-element -- previews are local blob: URLs, not optimisable */
import { useMemo, useRef, useState, type DragEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea, describe } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { Artwork } from "@/components/ui/Artwork";
import { uploadFile, useAdmin } from "./store";
import { Card, EmptyState, SearchInput, useConfirm } from "./ui";

export type Item = { id: string; visible?: boolean; [k: string]: unknown };
export type FieldSpec = {
  path: string; // "caption.en" style
  label: string;
  type?: "text" | "textarea" | "image" | "select" | "url";
  required?: boolean;
  options?: { value: string; label: string }[];
  dir?: "rtl" | "ltr";
  hint?: string;
  accept?: string; // url fields: also offer a file picker for these types
  validate?: (v: string) => string | undefined;
};

export const get = (o: unknown, path: string): string => String(path.split(".").reduce<unknown>((a, k) => (a as Record<string, unknown>)?.[k], o) ?? "");
export function set<T extends Item>(o: T, path: string, v: string): T {
  const [head, ...rest] = path.split(".");
  if (!rest.length) return { ...o, [head]: v };
  return { ...o, [head]: set({ ...(o[head] as Item) }, rest.join("."), v) };
}

type Props<T extends Item> = {
  noun: string;
  items: T[];
  /** Saves the list; resolving to false means the save failed (and was reported). */
  onChange: (items: T[]) => unknown;
  fields: FieldSpec[];
  summary: (item: T) => { title: string; subtitle?: string; image?: string };
  newItem: () => T;
  filter?: { label: string; path: string; options: { value: string; label: string }[] };
  bulkUpload?: (urls: { url: string; name: string }[]) => T[];
  max?: number;
  /** "grid" shows photo cards (gallery-style); "list" shows rows. */
  layout?: "grid" | "list";
};

export function CollectionManager<T extends Item>({ noun, items, onChange, fields, summary, newItem, filter, bulkUpload, max, layout = "list" }: Props<T>) {
  const { toast } = useAdmin();
  const { confirm, dialog } = useConfirm();
  const [q, setQ] = useState("");
  const [f, setF] = useState("");
  const [editing, setEditing] = useState<{ item: T; isNew: boolean } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dropActive, setDropActive] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const picked = useRef(new Map<string, File>()); // blob: preview URL → file to upload on save

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((it) => (!f || get(it, filter!.path) === f) && (!needle || fields.some((fd) => fd.type !== "image" && get(it, fd.path).toLowerCase().includes(needle))));
  }, [items, q, f, fields, filter]);
  const canReorder = !q && !f;
  const full = max !== undefined && items.length >= max;

  const move = (id: string, to: number) => {
    const from = items.findIndex((i) => i.id === id);
    if (from < 0 || to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    next.splice(to, 0, next.splice(from, 1)[0]);
    onChange(next);
  };

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const errs: Record<string, string> = {};
    for (const fd of fields) {
      const v = get(editing.item, fd.path).trim();
      if (fd.required && !v) errs[fd.path] = fd.type === "image" ? "Please choose a photo." : "This field is required.";
      else if (v && fd.validate) {
        const m = fd.validate(v);
        if (m) errs[fd.path] = m;
      }
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSaving(true);
    let item = editing.item;
    try {
      for (const fd of fields) {
        const file = picked.current.get(get(item, fd.path));
        if (file) item = set(item, fd.path, await uploadFile(file));
      }
    } catch (err) {
      setSaving(false);
      return toast(`Upload failed: ${(err as Error).message}`, "error");
    }
    const ok = await onChange(editing.isNew ? [...items, item] : items.map((i) => (i.id === item.id ? item : i)));
    setSaving(false);
    if (ok === false) return;
    toast(editing.isNew ? `${noun} added` : `${noun} updated`);
    setEditing(null);
  }

  async function addFiles(files: FileList | null) {
    if (!files?.length || !bulkUpload) return;
    const imgs = [...files].filter((x) => x.type.startsWith("image/"));
    if (!imgs.length) return toast("Only image files can be uploaded.", "error");
    toast(`Uploading ${imgs.length} photo${imgs.length > 1 ? "s" : ""}…`);
    let urls;
    try {
      urls = await Promise.all(imgs.map(async (x) => ({ url: await uploadFile(x), name: x.name.replace(/\.[^.]+$/, "") })));
    } catch (err) {
      return toast(`Upload failed: ${(err as Error).message}`, "error");
    }
    if ((await onChange([...items, ...bulkUpload(urls)])) === false) return;
    toast(`${imgs.length} photo${imgs.length > 1 ? "s" : ""} added. Add captions in both languages.`);
  }

  const onDropFiles = (e: DragEvent) => {
    e.preventDefault();
    setDropActive(false);
    addFiles(e.dataTransfer.files);
  };

  const iconBtn = "grid h-9 w-9 place-items-center rounded-full text-charcoal hover:bg-sage disabled:opacity-30";
  const hasVisible = items.some((i) => "visible" in i);
  const imageField = fields.find((fd) => fd.type === "image");
  const stats = [
    { label: `Total ${noun.toLowerCase()}s`, value: max ? `${items.length} / ${max}` : String(items.length), icon: "leaf" as const },
    ...(hasVisible ? [
      { label: "Shown on website", value: String(items.filter((i) => i.visible).length), icon: "eye" as const },
      { label: "Hidden", value: String(items.filter((i) => !i.visible).length), icon: "eyeOff" as const },
    ] : []),
    ...(imageField ? [{ label: "Without a photo", value: String(items.filter((i) => !get(i, imageField.path)).length), icon: "image" as const }] : []),
  ];
  const openNew = () => { setErrors({}); setEditing({ item: newItem(), isNew: true }); };

  const actions = (it: T, index: number, title: string) => (
    <div className="flex shrink-0 items-center gap-0.5">
      {canReorder && (
        <>
          <button type="button" className={iconBtn} disabled={index === 0} onClick={() => move(it.id, index - 1)}><Icon name={layout === "grid" ? "back" : "up"} className="h-4 w-4 rtl:rotate-180" label="Move earlier" /></button>
          <button type="button" className={iconBtn} disabled={index === items.length - 1} onClick={() => move(it.id, index + 1)}><Icon name={layout === "grid" ? "arrow" : "down"} className="h-4 w-4 rtl:rotate-180" label="Move later" /></button>
        </>
      )}
      {"visible" in it && (
        <button type="button" className={iconBtn} onClick={async () => { if ((await onChange(items.map((i) => (i.id === it.id ? { ...i, visible: !i.visible } : i)))) !== false) toast(it.visible ? "Hidden from the website" : "Shown on the website"); }}>
          <Icon name={it.visible ? "eyeOff" : "eye"} className="h-4 w-4" label={it.visible ? "Hide" : "Show"} />
        </button>
      )}
      <button type="button" className={iconBtn} onClick={() => { setErrors({}); setEditing({ item: structuredClone(it), isNew: false }); }}><Icon name="edit" className="h-4 w-4" label={`Edit ${title}`} /></button>
      <button
        type="button"
        className={`${iconBtn} text-clay`}
        onClick={() => confirm(`Delete this ${noun.toLowerCase()}?`, `“${title || "Untitled"}” will be removed from the website. This cannot be undone.`, async () => { if ((await onChange(items.filter((i) => i.id !== it.id))) !== false) toast(`${noun} deleted`); })}
      >
        <Icon name="trash" className="h-4 w-4" label={`Delete ${title}`} />
      </button>
    </div>
  );
  const visBadge = (it: T) =>
    "visible" in it && (
      <span className={`inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-xs font-semibold ${it.visible ? "bg-charcoal text-sage-white" : "bg-white text-charcoal ring-1 ring-deep-sage"}`}>
        <Icon name={it.visible ? "eye" : "eyeOff"} className="h-3.5 w-3.5" />
        {it.visible ? "Shown" : "Hidden"}
      </span>
    );
  const dragProps = (it: T, index: number) => ({
    draggable: canReorder,
    onDragStart: () => setDragId(it.id),
    onDragOver: (e: DragEvent) => canReorder && e.preventDefault(),
    onDrop: () => { if (dragId) move(dragId, index); setDragId(null); },
    onDragEnd: () => setDragId(null),
  });

  return (
    <div className="flex flex-col gap-5">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {stats.map((st) => (
          <div key={st.label} className="flex flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-sage-line/70 sm:p-6">
            <p className="flex items-center gap-2 text-sm text-charcoal/80">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-sage-mist"><Icon name={st.icon} className="h-4 w-4 text-sage-ink" /></span>
              {st.label}
            </p>
            <p className="font-sans text-3xl font-bold tracking-tight lining-nums tabular-nums">{st.value}</p>
          </div>
        ))}
      </div>

      {bulkUpload && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDropActive(true); }}
          onDragLeave={() => setDropActive(false)}
          onDrop={onDropFiles}
          className={`flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed p-8 text-center transition-colors sm:flex-row sm:text-start ${dropActive ? "border-charcoal bg-sage" : "border-deep-sage/60 bg-white"}`}
        >
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sage-mist text-sage-ink"><Icon name="upload" /></span>
          <span className="flex-1">
            <span className="block font-semibold">Drag photos here, or choose from your phone or computer</span>
            <span className="mt-1 block text-sm text-charcoal/80">Several at once is fine. On the live site each photo is converted to WebP under 200 KB before it is stored.</span>
          </span>
          <input ref={fileRef} type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} id="bulk-upload" />
          <Button onClick={() => fileRef.current?.click()}><Icon name="upload" className="h-4 w-4" /> Choose photos</Button>
        </div>
      )}

      <Card>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput value={q} onChange={setQ} label={`Search ${noun.toLowerCase()}s`} />
          {filter && (
            <label className="sm:w-52">
              <span className="sr-only">{filter.label}</span>
              <Select value={f} onChange={(e) => setF(e.target.value)} className="min-h-11 rounded-pill py-2 text-sm">
                <option value="">All {filter.label.toLowerCase()}</option>
                {filter.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </Select>
            </label>
          )}
          <span className="text-xs text-charcoal/75 sm:ms-auto">{filtered.length} result{filtered.length === 1 ? "" : "s"}</span>
          <button type="button" disabled={full} onClick={openNew} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-pill bg-charcoal px-5 text-sm font-semibold text-sage-white hover:bg-sage-ink disabled:opacity-50">
            <Icon name="plus" className="h-4 w-4" /> Add {noun.toLowerCase()}
          </button>
        </div>
        {full && <p className="mb-4 rounded-xl bg-sage-mist p-3 text-sm">Maximum of {max} reached. Remove one to add another.</p>}
        <p className="sr-only" aria-live="polite">{filtered.length} results</p>

        {filtered.length === 0 ? (
          <EmptyState
            title={items.length ? "No matches" : `No ${noun.toLowerCase()}s yet`}
            text={items.length ? "Try a different search or filter." : `Add the first ${noun.toLowerCase()} to show it on the website.`}
            action={!items.length && !full ? <Button onClick={openNew}><Icon name="plus" className="h-4 w-4" /> Add {noun.toLowerCase()}</Button> : undefined}
          />
        ) : layout === "grid" ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {filtered.map((it) => {
              const s = summary(it);
              const index = items.indexOf(it);
              return (
                <li key={it.id} {...dragProps(it, index)} className={`group flex flex-col overflow-hidden rounded-2xl bg-sage-mist/50 transition-shadow hover:shadow-lift ${dragId === it.id ? "opacity-50" : ""}`}>
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    {s.image ? <img src={s.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <Artwork alt="" tone={index} className="h-full w-full" />}
                    <span className="absolute start-3 top-3 rounded-pill bg-white/90 px-2.5 py-1 text-xs font-semibold tabular-nums">#{index + 1}</span>
                    <span className="absolute end-3 top-3">{visBadge(it)}</span>
                    {canReorder && <Icon name="grip" className="absolute bottom-3 start-3 h-5 w-5 cursor-grab text-white drop-shadow" />}
                  </span>
                  <span className="flex flex-1 flex-col gap-1 p-4">
                    <span className="truncate font-semibold">{s.title || <span className="text-clay">Untitled — add a title</span>}</span>
                    {s.subtitle && <span className="truncate text-sm text-charcoal/75">{s.subtitle}</span>}
                  </span>
                  <span className="flex justify-end border-t border-sage-line/70 px-2 py-1.5">{actions(it, index, s.title)}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {filtered.map((it) => {
              const s = summary(it);
              const index = items.indexOf(it);
              return (
                <li key={it.id} {...dragProps(it, index)} className={`flex flex-wrap items-center gap-3 rounded-2xl bg-sage-mist/50 p-3 transition-colors hover:bg-sage-mist sm:flex-nowrap ${dragId === it.id ? "opacity-50" : ""}`}>
                  {canReorder && <Icon name="grip" className="hidden h-5 w-5 shrink-0 cursor-grab text-charcoal/50 sm:block" />}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-xs font-semibold tabular-nums">{index + 1}</span>
                  {s.image !== undefined && (
                    <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                      {s.image ? <img src={s.image} alt="" className="h-full w-full object-cover" /> : <Artwork alt="" tone={index} className="h-full w-full" />}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{s.title || <span className="text-clay">Untitled — add a title</span>}</p>
                    {s.subtitle && <p className="truncate text-sm text-charcoal/75">{s.subtitle}</p>}
                  </div>
                  {visBadge(it)}
                  {actions(it, index, s.title)}
                </li>
              );
            })}
          </ul>
        )}
        {canReorder && filtered.length > 1 && <p className="mt-4 text-xs text-charcoal/75">Drag {layout === "grid" ? "cards" : "rows"} or use the arrows to change the order shown on the website.</p>}
      </Card>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={`${editing?.isNew ? "Add" : "Edit"} ${noun.toLowerCase()}`} size="lg">
        {editing && (
          <form onSubmit={save} noValidate className="grid gap-5 sm:grid-cols-2">
            {fields.map((fd) => {
              const id = `cm-${fd.path}`;
              const v = get(editing.item, fd.path);
              const err = errors[fd.path];
              const change = (val: string) => setEditing((e) => e && { ...e, item: set(e.item, fd.path, val) });
              const wide = fd.type === "textarea" || fd.type === "image" || fd.type === "url";
              return (
                <Field key={fd.path} id={id} label={fd.label} error={err} hint={fd.hint} optional={fd.required ? undefined : "optional"} className={wide ? "sm:col-span-2" : ""}>
                  {fd.type === "image" ? (
                    <div className="flex items-center gap-4">
                      <span className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                        {v ? <img src={v} alt="Selected" className="h-full w-full object-cover" /> : <Artwork alt="No photo selected" className="h-full w-full" />}
                      </span>
                      <input
                        {...describe(id, err, fd.hint)}
                        type="file"
                        accept="image/*"
                        onChange={(e) => { const file = e.target.files?.[0]; if (file) { const url = URL.createObjectURL(file); picked.current.set(url, file); change(url); } }}
                        className="text-sm file:me-3 file:min-h-11 file:cursor-pointer file:rounded-pill file:border-0 file:bg-sage-ink file:px-4 file:font-semibold file:text-white"
                      />
                    </div>
                  ) : fd.type === "textarea" ? (
                    <Textarea {...describe(id, err, fd.hint)} rows={4} dir={fd.dir} lang={fd.dir === "rtl" ? "ur" : undefined} value={v} onChange={(e) => change(e.target.value)} />
                  ) : fd.type === "select" ? (
                    <Select {...describe(id, err, fd.hint)} value={v} onChange={(e) => change(e.target.value)}>
                      {fd.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </Select>
                  ) : (
                    <>
                      <Input {...describe(id, err, fd.hint)} type={fd.type === "url" ? "url" : "text"} dir={fd.dir} lang={fd.dir === "rtl" ? "ur" : undefined} value={v.startsWith("blob:") ? "" : v} placeholder={v.startsWith("blob:") ? "Video file selected" : undefined} onChange={(e) => change(e.target.value)} />
                      {fd.accept && (
                        <label className="mt-2 flex flex-wrap items-center gap-3 text-sm text-sage-ink">
                          or upload a file:
                          <input
                            type="file"
                            accept={fd.accept}
                            onChange={(e) => { const file = e.target.files?.[0]; if (file) { const url = URL.createObjectURL(file); picked.current.set(url, file); change(url); } }}
                            className="text-sm file:me-3 file:min-h-11 file:cursor-pointer file:rounded-pill file:border-0 file:bg-sage-ink file:px-4 file:font-semibold file:text-white"
                          />
                        </label>
                      )}
                      {fd.accept && v.startsWith("blob:") && <video src={v} controls className="mt-2 max-h-48 w-full rounded-xl bg-black" />}
                    </>
                  )}
                </Field>
              );
            })}
            {"visible" in editing.item && (
              <label className="flex min-h-11 items-center gap-3 sm:col-span-2">
                <input type="checkbox" checked={!!editing.item.visible} onChange={(e) => setEditing((s) => s && { ...s, item: { ...s.item, visible: e.target.checked } })} className="h-5 w-5 accent-sage-ink" />
                Show on the website
              </label>
            )}
            <div className="flex justify-end gap-2 sm:col-span-2">
              <Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button>
              <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
            </div>
          </form>
        )}
      </Modal>
      {dialog}
    </div>
  );
}
