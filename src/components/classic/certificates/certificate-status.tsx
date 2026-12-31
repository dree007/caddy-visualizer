import {
  CircleDashed,
  CircleMinus,
  Clock,
  type LucideIcon,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  Unplug,
} from "lucide-react";

import type { Messages } from "@/i18n";
import type {
  CertificateStatus,
  CertificateView,
} from "@/modules/certificates/status";

const ICONS: Record<CertificateStatus, LucideIcon> = {
  valid: ShieldCheck,
  expiring: Clock,
  expired: ShieldX,
  invalid: ShieldAlert,
  unreachable: Unplug,
  "not-checked": CircleDashed,
  "not-applicable": CircleMinus,
};

/** Ink of a status: grey unless something deviates; icon and word carry it as well. */
export function statusInk(
  view: Pick<CertificateView, "status" | "critical">,
): string {
  if (
    view.critical ||
    view.status === "expired" ||
    view.status === "invalid" ||
    view.status === "unreachable"
  ) {
    return "text-critical-ink font-semibold";
  }
  return view.status === "expiring"
    ? "text-warning-ink font-semibold"
    : "text-muted-foreground";
}

/** Icon and word, no frame; only deviations get a color. */
export function CertificateStatusBadge({
  view,
  t,
}: {
  view: Pick<CertificateView, "status" | "critical">;
  t: Messages;
}) {
  const Icon = ICONS[view.status];
  return (
    <span
      data-status={view.status}
      className={`inline-flex items-center gap-1.5 text-[0.8125rem] ${statusInk(view)}`}
    >
      <Icon aria-hidden className="size-3.5 shrink-0" />
      {t.certificates.statuses[view.status]}
    </span>
  );
}
