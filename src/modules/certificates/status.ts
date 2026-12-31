import type { Candidate, NotApplicableReason } from "./candidates";
import type { CertificateCheck } from "./store";

/*
 * Display status of a host name, derived at read time from its last check:
 * a certificate valid at check time may be expiring or expired by now.
 */

export const CERTIFICATE_STATUSES = [
  "valid",
  "expiring",
  "expired",
  "invalid",
  "unreachable",
  "not-checked",
  "not-applicable",
] as const;

export type CertificateStatus = (typeof CERTIFICATE_STATUSES)[number];

/** Upper bounds of the windows; short-lived certificates get smaller ones. */
export const EXPIRY_WARNING_DAYS = 30;
export const EXPIRY_CRITICAL_DAYS = 7;
/** Share of the certificate's lifetime that caps each window. */
export const EXPIRY_WARNING_PERCENT = 25;
export const EXPIRY_CRITICAL_PERCENT = 10;

export const DAY_MS = 86_400_000;

/**
 * Warning and critical window of a certificate:
 * `min(fixed days, percent of its lifetime)`. Without a usable validity
 * period the fixed days apply.
 */
export function expiryWindows(
  validFrom: Date | null,
  validTo: Date | null,
): { warningMs: number; criticalMs: number } {
  const warningMs = EXPIRY_WARNING_DAYS * DAY_MS;
  const criticalMs = EXPIRY_CRITICAL_DAYS * DAY_MS;
  if (!validFrom || !validTo) return { warningMs, criticalMs };
  const lifetimeMs = validTo.getTime() - validFrom.getTime();
  if (!(lifetimeMs > 0)) return { warningMs, criticalMs };
  return {
    warningMs: Math.min(warningMs, (lifetimeMs * EXPIRY_WARNING_PERCENT) / 100),
    criticalMs: Math.min(
      criticalMs,
      (lifetimeMs * EXPIRY_CRITICAL_PERCENT) / 100,
    ),
  };
}

export interface CertificateView {
  hostname: string;
  status: CertificateStatus;
  /** Expiring within `criticalMs`. */
  critical: boolean;
  /** Whole days until `validTo`, negative once expired. */
  daysLeft: number | null;
  /** Milliseconds until `validTo`, negative once expired. */
  msLeft: number | null;
  /** Remaining time at which the status becomes "expiring". */
  warningMs: number;
  /** Remaining time at which the certificate becomes critical. */
  criticalMs: number;
  reason: NotApplicableReason | "blocked" | null;
  /** Message code of the last check. */
  error: string | null;
  check: CertificateCheck | null;
}

export function certificateView(
  candidate: Candidate,
  check: CertificateCheck | null,
  now: Date,
): CertificateView {
  const base = {
    hostname: candidate.hostname,
    critical: false,
    daysLeft: null,
    msLeft: null,
    ...expiryWindows(null, null),
    reason: null,
    error: null,
    check: null,
  } satisfies Partial<CertificateView>;
  if (!candidate.checkable) {
    return { ...base, status: "not-applicable", reason: candidate.reason };
  }
  if (!check) return { ...base, status: "not-checked" };

  const msLeft = check.validTo ? check.validTo.getTime() - now.getTime() : null;
  const daysLeft = msLeft === null ? null : Math.floor(msLeft / DAY_MS);
  const view = {
    ...base,
    ...expiryWindows(check.validFrom, check.validTo),
    daysLeft,
    msLeft,
    error: check.error,
    check,
  };
  switch (check.outcome) {
    case "blocked":
      return { ...view, status: "not-applicable", reason: "blocked" };
    case "unreachable":
      return { ...view, status: "unreachable" };
    case "expired":
      return { ...view, status: "expired" };
    case "invalid":
      return { ...view, status: "invalid" };
  }
  // Valid at check time: only the date can have changed since.
  if (!check.validTo || check.validTo <= now) {
    return { ...view, status: "expired" };
  }
  if (msLeft !== null && msLeft <= view.warningMs) {
    return {
      ...view,
      status: "expiring",
      critical: msLeft <= view.criticalMs,
    };
  }
  return { ...view, status: "valid" };
}

export interface CertificateSummary {
  valid: number;
  expiring: number;
  /** Expired, invalid or unreachable. */
  problems: number;
}

export function summarize(
  views: readonly CertificateView[],
): CertificateSummary {
  const summary: CertificateSummary = { valid: 0, expiring: 0, problems: 0 };
  for (const view of views) {
    if (view.status === "valid") summary.valid++;
    else if (view.status === "expiring") summary.expiring++;
    else if (
      view.status === "expired" ||
      view.status === "invalid" ||
      view.status === "unreachable"
    )
      summary.problems++;
  }
  return summary;
}

/** Host names per status, for the status distribution. */
export function countByStatus(
  views: readonly CertificateView[],
): Record<CertificateStatus, number> {
  const counts = Object.fromEntries(
    CERTIFICATE_STATUSES.map((status) => [status, 0]),
  ) as Record<CertificateStatus, number>;
  for (const view of views) counts[view.status]++;
  return counts;
}

export type DatedCertificateView = CertificateView & {
  daysLeft: number;
  msLeft: number;
  check: CertificateCheck & { validTo: Date };
};

/** Certificates with a known end date, soonest expiry first. */
export function byExpiry(
  views: readonly CertificateView[],
): DatedCertificateView[] {
  return views
    .filter(
      (view): view is DatedCertificateView =>
        view.msLeft !== null && view.check?.validTo != null,
    )
    .sort(
      (a, b) => a.msLeft - b.msLeft || a.hostname.localeCompare(b.hostname),
    );
}
