"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { check } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { Field, Input, describe } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";

// FR-24: sign in (/api/admin/session) or create an account (/api/admin/signup, only for emails on the admin list).
// The server rate-limits attempts and sets an httpOnly session cookie.
export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirm?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [confirm, setConfirm] = useState("");
  const signup = mode === "signup";
  const [notice, setNotice] = useState("");
  // Back from the confirmation email (?confirmed=1). Read after hydration so server and browser HTML match.
  const confirmed = useSyncExternalStore(() => () => {}, () => location.search.includes("confirmed=1"), () => false);
  const shownNotice = notice || (confirmed && !signup && !errors.form ? "Email confirmed. You can sign in now." : "");
  const switchMode = () => { setMode(signup ? "signin" : "signup"); setErrors({}); setNotice(""); };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = {
      email: check(email, ["required", "email"]) && (email ? "Enter a valid email address." : "Email is required."),
      password: check(password, ["required"]) ? "Password is required." : signup && password.length < 10 ? "Use at least 10 characters." : undefined,
      confirm: signup && confirm !== password ? "The passwords do not match." : undefined,
    };
    if (errs.email || errs.password || errs.confirm) return setErrors(errs);
    setBusy(true);
    setNotice("");
    const res = await fetch(signup ? "/api/admin/signup" : "/api/admin/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim(), password }) }).catch(() => null);
    if (res?.status === 202) {
      setBusy(false); setErrors({}); setMode("signin"); setConfirm("");
      return setNotice(`Account created. We sent a confirmation link to ${email.trim()}: open it, then sign in.`);
    }
    if (res?.ok) {
      localStorage.setItem("owner", "1"); // this browser's site visits are the owner's (FR-22)
      return router.replace("/admin");
    }
    setBusy(false);
    const msg = ((await res?.json().catch(() => null)) as { error?: string } | null)?.error;
    setErrors({ form: msg ?? "Could not reach the server. Check your connection and try again." });
  }

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-sage-mist p-4">
      <div aria-hidden className="absolute -end-32 -top-32 h-96 w-96 rounded-full bg-sage/50" />
      <div aria-hidden className="absolute -bottom-40 -start-20 h-80 w-80 rounded-full bg-sage/30" />
      <div className="relative w-full max-w-md rounded-card bg-sage-white p-7 shadow-lift sm:p-10">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <span aria-hidden className="grid h-14 w-14 place-items-center rounded-full bg-sage text-charcoal"><Icon name="leaf" className="h-7 w-7" /></span>
          <h1 className="font-display text-3xl font-semibold">{signup ? "Create admin account" : "Admin sign in"}</h1>
          <p className="text-sm text-charcoal/80">Dr. Aymen · website management</p>
        </div>

        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          {shownNotice && (
            <p role="status" className="flex items-start gap-2 rounded-xl bg-white p-3 text-sm font-medium text-sage-ink ring-1 ring-deep-sage">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
              {shownNotice}
            </p>
          )}
          {errors.form && (
            <p role="alert" className="flex items-start gap-2 rounded-xl bg-white p-3 text-sm font-medium text-clay ring-1 ring-clay">
              <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
              {errors.form}
            </p>
          )}
          <Field id="email" label="Email" error={errors.email}>
            <Input {...describe("email", errors.email)} type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Field id="password" label="Password" error={errors.password}>
            <div className="relative">
              <Input {...describe("password", errors.password)} type={show ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} className="pe-12" />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute end-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg text-charcoal hover:bg-sage-mist">
                <Icon name={show ? "eyeOff" : "eye"} className="h-5 w-5" label={show ? "Hide password" : "Show password"} />
              </button>
            </div>
          </Field>
          {signup && (
            <Field id="confirm" label="Repeat password" error={errors.confirm} hint="Only emails on the admin list can create an account.">
              <Input {...describe("confirm", errors.confirm, "Only emails on the admin list can create an account.")} type={show ? "text" : "password"} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </Field>
          )}
          <Button type="submit" disabled={busy} className="w-full">{busy ? (signup ? "Creating account…" : "Signing in…") : signup ? "Create account" : "Sign in"}</Button>
        </form>

        <p className="mt-6 text-center text-sm text-charcoal/80">
          {signup ? "Already have an account? " : "First time here? "}
          <button type="button" onClick={switchMode} className="font-semibold text-sage-ink underline underline-offset-4">{signup ? "Sign in" : "Create an account"}</button>
        </p>
        {!signup && <p className="mt-2 text-center text-sm text-charcoal/80">Forgot your password? Ask TechCognify support to reset it.</p>}
      </div>
    </main>
  );
}
