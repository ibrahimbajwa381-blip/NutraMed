"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries/en";
import { check } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, describe } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";

type Profile = { name: string; phone: string; city: string; language: Locale };
type Account = { email: string | null; admin?: boolean; profile: Profile | null };
type A = Dict["account"];
type ErrCode = keyof A["errors"];

const json = async (res: Response | null) => ((await res?.json().catch(() => null)) ?? {}) as Record<string, unknown>;
const send = (url: string, method: string, body?: unknown) =>
  fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) }).catch(() => null);

/**
 * page="account" (/account): sign-in and sign-up; a signed-in visitor goes on to the dashboard.
 * page="dashboard" (/dashboard): the profile; a signed-out visitor goes back to /account.
 */
export function AccountView({ lang, a, f, page }: { lang: Locale; a: A; f: Dict["form"]; page: "account" | "dashboard" }) {
  const router = useRouter();
  const [account, setAccount] = useState<Account | "loading">("loading");
  const toDashboard = () => router.replace(localePath(lang, "/dashboard"));
  const toAccount = () => router.replace(localePath(lang, "/account"));
  const toAdmin = () => { localStorage.setItem("owner", "1"); router.replace("/admin"); }; // owner flag as on /admin/login
  useEffect(() => {
    send("/api/account", "GET").then(async (res) => setAccount(res?.ok ? ((await json(res)) as Account) : { email: null, profile: null }));
  }, []);
  const signedIn = account !== "loading" && !!account.email;
  useEffect(() => {
    if (account === "loading") return;
    if (page === "account" && signedIn) (account.admin ? toAdmin : toDashboard)();
    if (page === "dashboard" && !signedIn) toAccount();
  });

  if (account === "loading" || (page === "account") === signedIn) return <p role="status" className="text-center text-charcoal/80">{a.loading}</p>;
  if (page === "account") return <SignIn lang={lang} a={a} onSignedIn={(admin) => (admin ? toAdmin : toDashboard)()} />;
  return <ProfileForm a={a} f={f} lang={lang} account={account as Account & { email: string }} onSignedOut={toAccount} />;
}

function SignIn({ lang, a, onSignedIn }: { lang: Locale; a: A; onSignedIn: (admin: boolean) => void }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; repeat?: string; form?: string }>({});
  const [notice, setNotice] = useState("");
  const signup = mode === "signup";

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = {
      email: check(email, ["required", "email"]) ? a.errors.invalid : undefined,
      password: !password ? a.errors.invalid : signup && password.length < 8 ? a.errors.weak : undefined,
      repeat: signup && repeat !== password ? a.errors.mismatch : undefined,
    };
    if (errs.email || errs.password || errs.repeat) return setErrors(errs);
    setBusy(true); setErrors({}); setNotice("");
    const res = await send(signup ? "/api/account/signup" : "/api/account/session", "POST", { email: email.trim(), password, lang });
    if (res?.status === 202) { setBusy(false); setMode("signin"); setRepeat(""); return setNotice(a.adminConfirm); }
    if (res?.ok) return onSignedIn(!!(await json(res)).admin);
    setBusy(false);
    const code = (await json(res)).code as ErrCode | undefined;
    setErrors({ form: res ? a.errors[code && code in a.errors ? code : "failed"] : a.errors.network });
  }

  const switchMode = () => { setMode(signup ? "signin" : "signup"); setErrors({}); };

  return (
    <div className="rounded-card bg-white p-6 shadow-soft ring-1 ring-sage-line sm:p-10">
      <div className="mb-7 flex flex-col items-center gap-3 text-center">
        <span aria-hidden className="grid h-14 w-14 place-items-center rounded-full bg-sage text-charcoal"><Icon name="user" className="h-7 w-7" /></span>
        <h1 className="font-display text-3xl font-bold">{signup ? a.signUpTitle : a.signInTitle}</h1>
        <p className="text-sm text-charcoal/80">{a.intro}</p>
      </div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        {notice && <p role="status" className="flex items-start gap-2 rounded-xl bg-sage-mist p-3 text-sm font-medium"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />{notice}</p>}
        {errors.form && <p role="alert" className="flex items-start gap-2 rounded-xl bg-white p-3 text-sm font-medium text-clay ring-1 ring-clay"><Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />{errors.form}</p>}
        <Field id="acc-email" label={a.email} error={errors.email}>
          <Input {...describe("acc-email", errors.email)} type="email" dir="ltr" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field id="acc-password" label={a.password} error={errors.password} hint={signup ? a.passwordHint : undefined}>
          <div className="relative">
            <Input {...describe("acc-password", errors.password, signup ? a.passwordHint : undefined)} type={show ? "text" : "password"} dir="ltr" autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} className="pe-12" />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute end-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg hover:bg-sage-mist">
              <Icon name={show ? "eyeOff" : "eye"} className="h-5 w-5" label={show ? a.hidePassword : a.showPassword} />
            </button>
          </div>
        </Field>
        {signup && (
          <Field id="acc-repeat" label={a.repeat} error={errors.repeat}>
            <Input {...describe("acc-repeat", errors.repeat)} type={show ? "text" : "password"} dir="ltr" autoComplete="new-password" value={repeat} onChange={(e) => setRepeat(e.target.value)} />
          </Field>
        )}
        <Button type="submit" disabled={busy} className="w-full">{busy ? (signup ? a.creating : a.signingIn) : signup ? a.signUp : a.signIn}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-charcoal/80">
        {signup ? a.haveAccount : a.noAccount}{" "}
        <button type="button" onClick={switchMode} className="font-semibold text-sage-ink underline underline-offset-4">{signup ? a.signIn : a.signUp}</button>
      </p>
    </div>
  );
}

function ProfileForm({ a, f, lang, account, onSignedOut }: { a: A; f: Dict["form"]; lang: Locale; account: Account & { email: string }; onSignedOut: () => void }) {
  const [p, setP] = useState<Profile>(account.profile ?? { name: "", phone: "", city: "", language: lang });
  const [errors, setErrors] = useState<Partial<Record<keyof Profile | "form", string>>>({});
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const set = (k: keyof Profile, v: string) => { setP((x) => ({ ...x, [k]: v })); setState("idle"); };

  async function save(e: FormEvent) {
    e.preventDefault();
    setState("saving"); setErrors({});
    const res = await send("/api/account", "PUT", p);
    if (res?.ok) return setState("saved");
    setState("idle");
    const fields = (await json(res)).fields as Record<string, keyof Dict["form"]["errors"]> | undefined;
    setErrors(fields ? Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, f.errors[v]])) : { form: res ? a.errors.failed : a.errors.network });
  }

  async function signOut() {
    await send("/api/account/session", "DELETE");
    onSignedOut();
  }

  return (
    <div className="rounded-card bg-white p-6 shadow-soft ring-1 ring-sage-line sm:p-10">
      <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sage text-charcoal"><Icon name="user" className="h-6 w-6" /></span>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-bold">{account.profile?.name ? a.welcome.replace("{name}", account.profile.name) : a.dashboardTitle}</h1>
            <p className="truncate text-sm text-charcoal/80">{a.signedInAs} <span dir="ltr" className="font-semibold">{account.email}</span></p>
          </div>
        </div>
        <Button variant="secondary" onClick={signOut} className="min-h-10! px-4!"><Icon name="logout" className="h-4 w-4" /> {a.signOut}</Button>
      </div>
      <h2 className="font-display text-xl font-bold">{a.profileTitle}</h2>
      <p className="mb-6 text-sm text-charcoal/80">{a.profileIntro}</p>
      <form onSubmit={save} noValidate className="grid gap-5 sm:grid-cols-2">
        {errors.form && <p role="alert" className="rounded-xl p-3 text-sm font-medium text-clay ring-1 ring-clay sm:col-span-2">{errors.form}</p>}
        <Field id="pf-name" label={f.name} error={errors.name} className="sm:col-span-2">
          <Input {...describe("pf-name", errors.name)} autoComplete="name" value={p.name} onChange={(e) => set("name", e.target.value)} />
        </Field>
        <Field id="pf-phone" label={f.phone} error={errors.phone} optional={f.optional}>
          <Input {...describe("pf-phone", errors.phone)} type="tel" dir="ltr" autoComplete="tel" value={p.phone} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        <Field id="pf-city" label={f.city} error={errors.city} optional={f.optional}>
          <Input {...describe("pf-city", errors.city)} autoComplete="address-level2" value={p.city} onChange={(e) => set("city", e.target.value)} />
        </Field>
        <Field id="pf-language" label={a.language} className="sm:col-span-2">
          <Select id="pf-language" value={p.language} onChange={(e) => set("language", e.target.value)}>
            <option value="en">English</option>
            <option value="ur" lang="ur">اردو</option>
          </Select>
        </Field>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <Button type="submit" disabled={state === "saving"}>{state === "saving" ? a.saving : a.save}</Button>
          {state === "saved" && <p role="status" className="flex items-center gap-2 text-sm font-semibold text-sage-ink"><Icon name="check" className="h-4 w-4" />{a.saved}</p>}
        </div>
      </form>
    </div>
  );
}
