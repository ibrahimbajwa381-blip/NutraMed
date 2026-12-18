import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/*
 * primary:   charcoal teal on lime (sage), the alhadid.org-style accent CTA
 * secondary: deep teal on mint
 * light:     charcoal on sage-white, for dark/sage panels
 * ghost:     sage-ink text link style
 */
export type Variant = "primary" | "secondary" | "light" | "ghost" | "dark";
const variants: Record<Variant, string> = {
  primary: "bg-sage-bright text-charcoal hover:brightness-95 shadow-soft",
  dark: "bg-charcoal text-sage-white hover:bg-sage-ink",
  secondary: "bg-white text-charcoal ring-1 ring-inset ring-sage-line hover:bg-sage-mist",
  light: "bg-white text-charcoal hover:bg-sage-mist shadow-soft",
  ghost: "text-sage-ink underline-offset-4 hover:underline px-0!",
};
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill px-6 py-2.5 text-[0.95rem] font-semibold transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60";

export const buttonClass = (v: Variant = "primary", extra = "") => `${base} ${variants[v]} ${extra}`;

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function ButtonLink({ variant, className, href, external, ...rest }: Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href">) {
  const cls = buttonClass(variant, className);
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest} />;
  }
  return <Link href={href} className={cls} {...rest} />;
}

export function Button({ variant, className, type = "button", ...rest }: Common & ComponentProps<"button">) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />;
}
