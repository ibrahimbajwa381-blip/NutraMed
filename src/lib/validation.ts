// Pure validators returning an error key (translated by the caller) or undefined.
// shortcut: client-side only. The backend must repeat these checks (NFR-03).
export type ErrorKey = "required" | "email" | "phone" | "min";
export type Rule = "required" | "email" | "phone" | "min10" | "optional-email";

export function check(value: string, rules: Rule[]): ErrorKey | undefined {
  const v = value.trim();
  for (const r of rules) {
    if (r === "required" && !v) return "required";
    if (r === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "email";
    if (r === "optional-email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "email";
    // Pakistani and international numbers: 10–15 digits, optional +, spaces or dashes.
    if (r === "phone" && v && !/^\+?[\d\s-]{10,18}$/.test(v)) return "phone";
    if (r === "phone" && v && (v.replace(/\D/g, "").length < 10 || v.replace(/\D/g, "").length > 15)) return "phone";
    if (r === "min10" && v && v.length < 10) return "min";
  }
}

export function validate<T extends string>(values: Record<T, string>, schema: Partial<Record<T, Rule[]>>) {
  const errors: Partial<Record<T, ErrorKey>> = {};
  for (const key in schema) {
    const e = check(values[key] ?? "", schema[key]!);
    if (e) errors[key] = e;
  }
  return errors;
}
