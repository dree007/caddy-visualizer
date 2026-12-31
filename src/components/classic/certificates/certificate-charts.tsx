import type { Locale, Messages } from "@/i18n";
import { formatCount, formatPercent } from "@/lib/format";
import {
  CERTIFICATE_STATUSES,
  type CertificateStatus,
  type CertificateView,
  countByStatus,
} from "@/modules/certificates/status";

/** Bar color per status; the status is always named in text as well. */
const COLORS: Record<CertificateStatus, string> = {
  valid: "var(--viz-good)",
  expiring: "var(--viz-warning)",
  expired: "var(--viz-critical)",
  invalid: "var(--viz-critical)",
  unreachable: "var(--viz-critical)",
  "not-checked": "var(--viz-neutral)",
  "not-applicable": "var(--viz-grid)",
};

export const colorOf = (view: Pick<CertificateView, "status" | "critical">) =>
  view.critical ? "var(--viz-critical)" : COLORS[view.status];

/** Only deviations get a color, and only when there are any. */
const INK: Partial<Record<CertificateStatus, string>> = {
  expiring: "text-warning-ink",
  expired: "text-critical-ink",
  invalid: "text-critical-ink",
  unreachable: "text-critical-ink",
};

/** Host names per status as figures on the axes of the page grid. */
export function CertificateStatusSummary({
  views,
  locale,
  t,
}: {
  views: readonly CertificateView[];
  locale: Locale;
  t: Messages;
}) {
  const c = t.certificates;
  const counts = countByStatus(views);
  const present = CERTIFICATE_STATUSES.filter((status) => counts[status] > 0);
  return (
    <section
      aria-labelledby="cert-status-heading"
      className="grid gap-y-3 border-t border-foreground pt-3 md:grid-cols-(--axes)"
    >
      <h2 id="cert-status-heading" className="heading">
        {c.charts.statusTitle}
      </h2>
      <dl className="grid grid-cols-2 gap-y-4 md:col-span-4 md:grid-cols-4">
        {present.map((status) => (
          <div
            key={status}
            className={`flex min-w-0 flex-col pr-3 ${INK[status] ?? ""}`}
          >
            <dt className={`label ${INK[status] ? "text-inherit" : ""}`}>
              {c.statuses[status]}
            </dt>
            <dd className="mt-1 flex items-baseline gap-2">
              <span className="text-[1.75rem] leading-none font-semibold tabular-nums">
                {formatCount(counts[status], locale)}
              </span>
              <span className="text-sm text-muted-foreground tabular-nums">
                · {formatPercent(counts[status], views.length, locale)}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
