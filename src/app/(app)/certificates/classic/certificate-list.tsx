import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

import { colorOf } from "@/components/classic/certificates/certificate-charts";
import { CertificateStatusBadge } from "@/components/classic/certificates/certificate-status";
import { type Locale, type Messages, translateCode } from "@/i18n";
import { formatDate, formatDateTime } from "@/lib/format";
import {
  byExpiry,
  type CertificateView,
  DAY_MS,
  type DatedCertificateView,
  EXPIRY_CRITICAL_DAYS,
  EXPIRY_CRITICAL_PERCENT,
  EXPIRY_WARNING_DAYS,
  EXPIRY_WARNING_PERCENT,
} from "@/modules/certificates/status";

/**
 * One sheet: host, remaining time, expiry date and status on the axes of the
 * page grid, with the remaining validity as a bar on a shared day scale
 * (soonest expiry first, hosts without a date after them). A click (or Enter)
 * opens the details; native `<details>` works without JavaScript.
 */
export function CertificateList({
  views,
  locale,
  t,
}: {
  views: CertificateView[];
  locale: Locale;
  t: Messages;
}) {
  const c = t.certificates;
  const dated = byExpiry(views);
  const datedBy = new Map<CertificateView, DatedCertificateView>(
    dated.map((view) => [view, view]),
  );
  const rows = [...dated, ...views.filter((view) => !datedBy.has(view))];
  const scale = Math.max(DAY_MS, ...dated.map((view) => view.msLeft));
  const at = (ms: number) =>
    `${(Math.min(Math.max(ms, 0), scale) / scale) * 100}%`;
  const date = (value: Date | null | undefined) =>
    value ? formatDate(value, locale, { dateStyle: "medium" }) : "–";
  const dateTime = (value: Date | null | undefined) =>
    value ? formatDateTime(value, locale) : c.never;

  return (
    <section
      aria-labelledby="cert-expiry-heading"
      className="grid gap-y-3 border-t border-foreground pt-3 md:grid-cols-(--axes)"
    >
      <h2 id="cert-expiry-heading" className="heading">
        {c.charts.expiryTitle}
      </h2>
      <p className="text-xs text-muted-foreground md:col-span-4 md:leading-6">
        {c.charts.expiryNote(
          EXPIRY_CRITICAL_DAYS,
          EXPIRY_WARNING_DAYS,
          EXPIRY_CRITICAL_PERCENT,
          EXPIRY_WARNING_PERCENT,
        )}
      </p>
      {dated.length === 0 ? (
        <p className="text-sm text-muted-foreground md:col-span-4 md:col-start-2">
          {c.charts.expiryEmpty}
        </p>
      ) : null}
      <div className="md:col-span-5">
        <div
          aria-hidden
          className="label relative grid min-h-7 items-end border-b border-line-control pb-1.5 max-lg:border-b-0 lg:min-h-0 lg:grid-cols-(--axes) lg:py-1.5"
        >
          <span className="max-lg:hidden">{t.config.list.hostname}</span>
          <span className="max-lg:hidden">{c.fields.daysLeft}</span>
          <span className="max-lg:hidden">{c.fields.validTo}</span>
          <span className="max-lg:hidden">{t.config.list.status}</span>
          <span className="relative flex justify-between tabular-nums lg:mr-9">
            <span>{c.charts.today}</span>
            {dated.length > 0 ? (
              <span>{c.charts.days(Math.ceil(scale / DAY_MS))}</span>
            ) : null}
          </span>
        </div>
        <ul
          aria-label={c.listLabel}
          className="divide-y border-t border-b border-line-control lg:border-t-0"
        >
          {rows.map((view) => {
            const check = view.check;
            const datedView = datedBy.get(view);
            const problem = view.error ? translateCode(t, view.error) : null;
            const reason =
              view.reason && view.reason !== "blocked"
                ? c.reasons[view.reason]
                : null;
            const left = datedView
              ? c.timeLeft(datedView.msLeft, datedView.daysLeft)
              : null;
            // Three color maps on purpose: `leftInk` colors the remaining time of this
            // row, `statusInk` (certificate-status.tsx) the status word, and `INK`
            // (certificate-charts.tsx) the summary figure per status, so only
            // the first two depend on `critical`.
            const leftInk =
              view.critical || view.status === "expired"
                ? "text-critical-ink font-semibold"
                : view.status === "expiring"
                  ? "text-warning-ink font-semibold"
                  : "text-muted-foreground";
            return (
              <li key={view.hostname} id={`cert-${view.hostname}`}>
                <details className="group">
                  <summary
                    aria-label={c.details(view.hostname)}
                    className="grid min-h-11 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 py-1 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-10 lg:grid-cols-(--axes) lg:gap-x-0 lg:py-0 [&::-webkit-details-marker]:hidden"
                  >
                    <span className="mono min-w-0 pr-3 [overflow-wrap:anywhere] max-lg:col-start-1 max-lg:row-start-1 max-lg:pt-1">
                      {view.hostname}
                    </span>
                    <span className="flex min-w-0 flex-wrap gap-x-1.5 text-muted-foreground tabular-nums max-lg:col-start-1 max-lg:row-start-2 max-lg:text-[0.8125rem] lg:contents">
                      <span className={`lg:pr-3 ${leftInk}`}>{left}</span>
                      {datedView ? (
                        <span aria-hidden className="lg:hidden">
                          ·
                        </span>
                      ) : null}
                      <span className="lg:pr-3">
                        {datedView
                          ? formatDate(datedView.check.validTo, locale, {
                              dateStyle: "medium",
                            })
                          : null}
                      </span>
                    </span>
                    <span className="flex min-w-0 max-lg:col-start-2 max-lg:row-start-2 max-lg:justify-self-end lg:pr-3">
                      <CertificateStatusBadge view={view} t={t} />
                    </span>
                    <span className="contents lg:flex lg:items-center lg:gap-2">
                      {datedView ? (
                        <span
                          aria-hidden
                          className="relative h-1.5 bg-muted max-lg:col-span-2 max-lg:row-start-3 max-lg:mt-1 max-lg:mb-2 lg:h-2 lg:flex-1"
                          data-status={view.status}
                        >
                          <span
                            className="absolute inset-y-0 left-0"
                            style={{
                              width: at(datedView.msLeft),
                              minWidth: 4,
                              background: colorOf(view),
                            }}
                          />
                          {[view.criticalMs, view.warningMs].map((ms) => (
                            <span
                              key={ms}
                              className="absolute -inset-y-1 w-px bg-foreground/30"
                              style={{ left: at(ms) }}
                            />
                          ))}
                        </span>
                      ) : (
                        <span className="lg:flex-1" />
                      )}
                      <span className="-mr-3 grid size-11 shrink-0 place-items-center text-muted-foreground max-lg:col-start-2 max-lg:row-start-1 max-lg:justify-self-end lg:-mr-3 lg:size-10">
                        <ChevronDown
                          aria-hidden
                          className="size-4 transition-transform group-open:rotate-180"
                        />
                      </span>
                    </span>
                  </summary>
                  <div className="grid gap-y-3 pt-1 pb-5 text-sm md:grid-cols-(--axes)">
                    {reason || problem ? (
                      <p
                        className={`md:col-span-4 md:col-start-2 ${
                          view.status === "not-applicable"
                            ? "text-muted-foreground"
                            : "text-critical-ink"
                        }`}
                      >
                        {[reason, problem].filter(Boolean).join(" ")}
                      </p>
                    ) : null}
                    {view.reason === "blocked" ? (
                      <p className="text-muted-foreground md:col-span-4 md:col-start-2">
                        {c.privateHelp}
                      </p>
                    ) : null}
                    {view.status === "not-applicable" &&
                    view.reason !== "blocked" ? null : (
                      <dl className="grid gap-x-4 gap-y-1 min-[30rem]:grid-cols-[auto_1fr] md:col-span-4 md:col-start-2">
                        <Field label={c.fields.issuer}>
                          {check?.issuer ?? "–"}
                        </Field>
                        <Field label={c.fields.subject}>
                          {check?.subject ?? "–"}
                        </Field>
                        <Field label={c.fields.validFrom}>
                          {date(check?.validFrom)}
                        </Field>
                        <Field label={c.fields.validTo}>
                          {date(check?.validTo)}
                        </Field>
                        <Field label={c.fields.daysLeft}>
                          {view.daysLeft === null || view.msLeft === null
                            ? "–"
                            : c.timeLeft(view.msLeft, view.daysLeft)}
                        </Field>
                        <Field label={c.fields.sans}>
                          {check?.sans?.length ? (
                            <span className="mono">
                              {check.sans.join(", ")}
                            </span>
                          ) : (
                            "–"
                          )}
                        </Field>
                        <Field label={c.fields.address}>
                          <span className="mono">{check?.address ?? "–"}</span>
                        </Field>
                        <Field label={c.fields.lastSuccess}>
                          {dateTime(check?.lastSuccessAt)}
                        </Field>
                        <Field label={c.fields.lastAttempt}>
                          {dateTime(check?.checkedAt)}
                        </Field>
                        {check?.fingerprint256 ? (
                          <Field label={c.fields.fingerprint}>
                            <span className="mono">{check.fingerprint256}</span>
                          </Field>
                        ) : null}
                      </dl>
                    )}
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="label max-[30rem]:mt-1.5">{label}</dt>
      <dd className="min-w-0 [overflow-wrap:anywhere]">{children}</dd>
    </>
  );
}
