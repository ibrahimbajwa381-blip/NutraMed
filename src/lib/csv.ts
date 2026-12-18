/** RFC 4180 CSV. Prefixes formula-looking cells so spreadsheets don't execute them. */
export function toCsv(rows: Record<string, string | number>[], columns: string[]) {
  const cell = (v: unknown) => {
    let s = String(v ?? "");
    if (/^[=+\-@]/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [columns.join(","), ...rows.map((r) => columns.map((c) => cell(r[c])).join(","))].join("\r\n");
}
