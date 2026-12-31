import {
  CircleX,
  Clock,
  ExternalLink,
  KeyRound,
  Lock,
  LockOpen,
  Pencil,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";

import type { Locale, Messages } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { formatCount } from "@/lib/format";
import type { HostRow } from "@/modules/access-log/queries";
import type { CertificateView } from "@/modules/certificates/status";
import type { OverviewSite } from "@/server/caddy/admin";

import { describe } from "@/app/(app)/dashboard/running-sites";

/**
 * Sites Caddy runs right now: host in the lead column, where it goes, what is
 * wrong with it (on the axis of the server errors above) and its source.
 */
export async function RunningSites({
  sites,
  traffic,
  certificates,
}: {
  sites: OverviewSite[];
  /** Last 24 hours per host. */
  traffic: HostRow[];
  certificates: CertificateView[];
}) {
  const { locale, t } = await getI18n();
  const r = t.runningSites;
  return (
    <ul className="divide-y border-y border-t-line-control text-sm">
      {sites.map((site, index) => (
        <li
          key={`${site.listen.join()}-${site.hosts.join()}-${index}`}
          className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center max-lg:py-1 lg:grid-cols-(--axes)"
        >
          <div className="flex min-w-0 items-start gap-2.5 pr-3">
            <span
              className="flex h-11 shrink-0 items-center text-muted-foreground lg:h-10"
              title={site.https ? r.https : r.http}
            >
              {site.https ? (
                <Lock aria-label={r.https} className="size-3.5" />
              ) : (
                <LockOpen aria-label={r.http} className="size-3.5" />
              )}
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              {site.hosts.length === 0 ? (
                <span className="mono flex min-h-11 items-center lg:min-h-10">
                  {site.listen.join(", ")}
                </span>
              ) : (
                site.hosts.map((host) => (
                  <HostLink key={host} host={host} https={site.https} />
                ))
              )}
            </div>
          </div>

          <ul className="flex min-w-0 flex-col gap-0.5 text-muted-foreground max-lg:col-span-2 max-lg:pb-1 max-lg:pl-6 lg:col-span-2 lg:py-2 lg:pr-3">
            {site.targets.length === 0 ? (
              <li>{r.noTarget}</li>
            ) : (
              site.targets.map((target, i) => (
                <li key={i} className="min-w-0 [overflow-wrap:anywhere]">
                  {/* Addresses move to the next line whole, not at a hyphen. */}
                  {describe(target, t)
                    .split(/(?<= )/)
                    .map((word, w) => (
                      <span
                        key={w}
                        className={`inline-block max-w-full whitespace-pre-wrap ${/[.:/]/.test(word) ? "mono text-foreground" : ""}`}
                      >
                        {word}
                      </span>
                    ))}
                </li>
              ))
            )}
          </ul>

          <Deviations
            errors={traffic
              .filter((row) => site.hosts.includes(row.host))
              .reduce((sum, row) => sum + row.byClass["5xx"], 0)}
            views={certificates.filter((view) =>
              site.hosts.includes(view.hostname),
            )}
            locale={locale}
            t={t}
          />

          <div className="contents lg:flex lg:items-center lg:justify-between">
            <p className="flex flex-wrap gap-x-2 text-xs text-muted-foreground max-lg:col-span-2 max-lg:pb-2 max-lg:pl-6">
              {site.source.kind === "form" ? r.form : r.manual}
              {site.auth ? (
                <span className="flex items-center gap-1">
                  <KeyRound aria-hidden className="size-3.5" />
                  {r.login}
                </span>
              ) : null}
            </p>
            <EditLink site={site} label={r.edit(site.hosts[0] ?? "Site")} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Only what deviates; a site without problems has nothing to say here. */
function Deviations({
  errors,
  views,
  locale,
  t,
}: {
  errors: number;
  views: CertificateView[];
  locale: Locale;
  t: Messages;
}) {
  const alarming = views.filter(({ status }) =>
    ["expiring", "expired", "invalid", "unreachable"].includes(status),
  );
  if (errors === 0 && alarming.length === 0) {
    return <span aria-hidden className="max-lg:hidden" />;
  }
  return (
    <ul className="flex min-w-0 flex-col gap-0.5 text-[0.8125rem] font-semibold max-lg:col-span-2 max-lg:pb-1 max-lg:pl-6 lg:py-2 lg:pr-2">
      {errors > 0 ? (
        <li className="flex items-center gap-1.5 text-critical-ink">
          <CircleX aria-hidden className="size-3.5 shrink-0" />
          {t.dashboard.schematic.errors(formatCount(errors, locale))}
        </li>
      ) : null}
      {alarming.map((view) => {
        const soon = view.status === "expiring" && !view.critical;
        const Icon = view.status === "expiring" ? Clock : ShieldAlert;
        return (
          <li
            key={view.hostname}
            className={`flex items-start gap-1.5 ${soon ? "text-warning-ink" : "text-critical-ink"}`}
          >
            <Icon aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            <span>
              {t.certificates.statuses[view.status]}
              {view.daysLeft !== null &&
              view.msLeft !== null &&
              view.status !== "unreachable" ? (
                <>
                  {" · "}
                  <span className="inline-block">
                    {t.certificates.timeLeft(view.msLeft, view.daysLeft)}
                  </span>
                </>
              ) : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function HostLink({ host, https }: { host: string; https: boolean }) {
  if (host.includes("*")) {
    return (
      <span className="mono flex min-h-11 items-center [overflow-wrap:anywhere] lg:min-h-10">
        {host}
      </span>
    );
  }
  return (
    <a
      href={`${https ? "https" : "http"}://${host}`}
      target="_blank"
      rel="noreferrer"
      className="mono inline-flex min-h-11 w-fit items-center gap-1.5 [overflow-wrap:anywhere] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:min-h-10"
    >
      {host}
      <ExternalLink
        aria-hidden
        className="size-3 shrink-0 text-muted-foreground"
      />
    </a>
  );
}

function EditLink({ site, label }: { site: OverviewSite; label: string }) {
  const href =
    site.source.kind === "form"
      ? (`/config/${site.source.siteId}/edit` as const)
      : ("/config/caddyfile" as const);
  return (
    <Link
      href={href}
      aria-label={label}
      className="-mr-3 grid size-11 shrink-0 place-items-center rounded-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none max-lg:col-start-2 max-lg:row-start-1 max-lg:justify-self-end lg:-mr-2.5 lg:size-9"
    >
      <Pencil aria-hidden className="size-4" />
    </Link>
  );
}
