import {
  ChevronRight,
  CircleAlert,
  LayoutDashboard,
  Waypoints,
} from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { chartBuckets } from "@/components/metrics/buckets";
import { RequestsChart } from "@/components/classic/metrics/requests-chart";
import { StatTiles } from "@/components/classic/metrics/stat-tiles";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { translateCode } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { formatCount } from "@/lib/format";
import { loadTrafficMetrics } from "@/server/access-log/queries";
import { summarize } from "@/modules/certificates/status";
import { loadRunningSites } from "@/server/caddy/admin";
import { loadCertificateOverview } from "@/server/certificates/checks";

import { RunningSites } from "./running-sites";

export default async function DashboardPage() {
  const [running, traffic, { locale, t }] = await Promise.all([
    loadRunningSites(),
    loadTrafficMetrics("24h"),
    getI18n(),
  ]);
  const d = t.dashboard;
  // Stored results for the sites just read; no handshake on page view.
  const certificates =
    running.state === "ok" && running.sites.length > 0
      ? await loadCertificateOverview(running.sites)
      : null;

  const summary = certificates ? summarize(certificates.views) : null;
  const s = t.certificates.summary;
  // Valid certificates are the normal case and stay grey.
  const counts = summary
    ? ([
        [s.valid, summary.valid, ""],
        [s.expiring, summary.expiring, "text-warning-ink"],
        [s.problems, summary.problems, "text-critical-ink"],
      ] as const)
    : [];

  return (
    <div className="flex flex-col gap-10">
      {traffic.hosts.length === 0 ? (
        <section aria-labelledby="traffic-heading">
          <h2 id="traffic-heading" className="heading mb-3">
            {d.last24h}
          </h2>
          <EmptyState
            icon={LayoutDashboard}
            title={d.noTrafficTitle}
            description={d.noTrafficText}
          />
        </section>
      ) : (
        <section
          aria-labelledby="traffic-heading"
          className="flex flex-col gap-8"
        >
          <StatTiles metrics={traffic.metrics}>
            <h2 id="traffic-heading" className="heading">
              {d.last24h}
            </h2>
            <MoreLink href="/metrics">{d.allMetrics}</MoreLink>
          </StatTiles>
          <RequestsChart
            title={d.requestsPerHour}
            buckets={chartBuckets(traffic.metrics, locale, t)}
          />
        </section>
      )}

      {certificates && certificates.views.length > 0 ? (
        <section
          aria-labelledby="certificates-heading"
          className="grid gap-y-3 border-t border-foreground pt-3 md:grid-cols-(--axes)"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 md:block">
            <h2 id="certificates-heading" className="heading">
              {d.certificatesHeading}
            </h2>
            <MoreLink href="/certificates">{d.allCertificates}</MoreLink>
          </div>
          <dl className="grid grid-cols-3 md:col-span-4 md:grid-cols-4">
            {counts.map(([label, value, ink]) => (
              <div
                key={label}
                className={`flex min-w-0 flex-col justify-between pr-3 ${value > 0 ? ink : ""}`}
              >
                <dt
                  className={`text-[0.8125rem] leading-5 md:leading-6 ${value > 0 && ink ? "" : "text-muted-foreground"}`}
                >
                  {label}
                </dt>
                <dd className="mt-1 text-xl font-semibold">
                  {formatCount(value, locale)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section
        aria-labelledby="running-heading"
        className="flex flex-col gap-3 border-t border-foreground pt-3"
      >
        <div className="grid gap-y-1 md:grid-cols-(--axes)">
          <h2 id="running-heading" className="heading">
            {d.sitesHeading}
          </h2>
          <p className="text-[0.8125rem] leading-5 text-muted-foreground md:col-span-4 md:leading-6">
            {running.state === "ok"
              ? d.sitesCount(running.sites.length)
              : d.sitesLive}
          </p>
        </div>
        {running.state === "ok" ? (
          running.sites.length === 0 ? (
            <EmptyState
              icon={Waypoints}
              title={d.noSitesTitle}
              description={d.noSitesText}
            />
          ) : (
            <RunningSites
              sites={running.sites}
              traffic={traffic.metrics.hosts}
              certificates={certificates?.views ?? []}
            />
          )
        ) : (
          <Alert
            variant={
              running.state === "unreachable" ? "destructive" : "default"
            }
          >
            <CircleAlert aria-hidden />
            <AlertDescription>
              {running.state === "unreachable"
                ? translateCode(t, running.message)
                : t.common.notConfigured}
            </AlertDescription>
          </Alert>
        )}
      </section>
    </div>
  );
}

function MoreLink({
  href,
  children,
}: {
  href: "/metrics" | "/certificates";
  children: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-1 text-[0.8125rem] text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring md:min-h-6"
    >
      {children}
      <ChevronRight aria-hidden className="size-3.5" />
    </Link>
  );
}
