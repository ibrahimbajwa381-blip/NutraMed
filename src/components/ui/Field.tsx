import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./Icon";

// Control borders use deep-sage (≥3:1 against white, WCAG 1.4.11).
export const controlClass =
  "w-full rounded-xl border border-deep-sage bg-white px-4 py-3 text-charcoal placeholder:text-charcoal/60 transition-shadow focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sage-ink/70 aria-invalid:border-2 aria-invalid:border-clay";

type FieldProps = { id: string; label: string; error?: string; hint?: string; optional?: string; children: ReactNode; className?: string };

export function Field({ id, label, error, hint, optional, children, className = "" }: FieldProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold text-charcoal">
        {label}
        {optional && <span className="ms-1 font-normal text-charcoal/75">({optional})</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-xs text-charcoal/75">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm font-medium text-clay">
          <Icon name="alert" className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/** aria wiring for an input inside <Field>. */
export const describe = (id: string, error?: string, hint?: string) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={`${controlClass} ${props.className ?? ""}`} />;
}
export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea rows={5} {...props} className={`${controlClass} ${props.className ?? ""}`} />;
}
export function Select(props: ComponentProps<"select">) {
  return <select {...props} className={`${controlClass} ${props.className ?? ""}`} />;
}
