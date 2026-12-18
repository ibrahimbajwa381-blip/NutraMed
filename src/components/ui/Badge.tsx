import { Icon, type IconName } from "./Icon";

// Status is always icon + text, never colour alone (DR-03 / WCAG 1.4.1).
const tones = {
  available: "bg-charcoal text-sage-white",
  soon: "bg-sage-white text-charcoal ring-1 ring-deep-sage",
  neutral: "bg-sage-mist text-charcoal",
  accent: "bg-sage text-charcoal",
  warn: "bg-white text-clay ring-1 ring-clay",
} as const;

export function Badge({ tone = "neutral", icon, children }: { tone?: keyof typeof tones; icon?: IconName; children: React.ReactNode }) {
  return (
    <span className={`inline-flex w-fit items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {icon && <Icon name={icon} className="h-3.5 w-3.5" />}
      {children}
    </span>
  );
}

export function StatusBadge({ status, labels }: { status: "available" | "soon"; labels: { available: string; soon: string } }) {
  return status === "available" ? (
    <Badge tone="available" icon="check">{labels.available}</Badge>
  ) : (
    <Badge tone="soon" icon="clock">{labels.soon}</Badge>
  );
}

/** Clinical department status (brief, Part 7 page 4): icon + text, so it never relies on colour. */
export function DeptBadge({ status, labels }: { status: "operational" | "soon" | "planned"; labels: { operational: string; launching: string; planned: string } }) {
  if (status === "operational") return <Badge tone="available" icon="check">{labels.operational}</Badge>;
  return status === "soon" ? <Badge tone="soon" icon="clock">{labels.launching}</Badge> : <Badge tone="neutral" icon="flag">{labels.planned}</Badge>;
}
