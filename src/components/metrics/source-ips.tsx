"use client";

import Link from "next/link";

import { useI18n } from "@/i18n/client";
import { formatCount, formatDateTime, formatPercent } from "@/lib/format";
import type { SourceIpMetrics } from "@/modules/access-log/queries";

/**
 * The busiest source IPs per host, measured from the stored access log
 * entries. Each address links to its requests in the logs. Shared by both
 * designs; only the heading level differs.
 */
export function SourceIps({
  metrics,
  maxHosts,
  headingLevel = 2,
}: {
  metrics: SourceIpMetrics;
  /** Busiest hosts shown; the rest is left to the host filter. */
  maxHosts: number;
  headingLevel?: 2 | 3;
}) {
  const { locale, t } = useI18n();
  const s = t.metrics.sourceIps;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const hosts = metrics.hosts.slice(0, maxHosts);
  const hidden = metrics.hosts.length - hosts.length;

  return (
    <section
      aria-labelledby="source-ips-heading"
      className="surface flex flex-col gap-3 p-5 md:p-7"
    >
      <div className="flex flex-col gap-1">
        <Heading id="source-ips-heading" className="heading">
          {s.heading}
        </Heading>
        <p className="text-sm text-muted-foreground">{s.intro}</p>
        <p className="text-xs text-muted-foreground">
          {s.window(
            formatDateTime(metrics.from, locale),
            formatDateTime(metrics.to, locale),
          )}
          {metrics.clipped ? ` · ${s.clipped}` : ""}
        </p>
      </div>
      {hosts.length === 0 ? (
        <p className="text-sm text-muted-foreground">{s.empty}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm sm:min-w-[32rem]">
            <thead className="text-muted-foreground">
              <tr className="border-b border-line-control/60">
                <th className="py-2 pr-4 font-normal">{s.ip}</th>
                <th className="py-2 pr-4 text-right font-normal">
                  {s.requests}
                </th>
                <th className="py-2 text-right font-normal">{s.share}</th>
              </tr>
            </thead>
            {hosts.map((host) => (
              <tbody key={host.host} className="tabular-nums">
                <tr className="border-t border-border/70">
                  <th
                    scope="rowgroup"
                    colSpan={3}
                    className="mono pt-4 pb-1 font-medium [overflow-wrap:anywhere]"
                  >
                    {host.host}{" "}
                    <span className="font-normal text-muted-foreground">
                      · {s.hostRequests(formatCount(host.requests, locale))}
                    </span>
                  </th>
                </tr>
                {host.ips.map((row) => (
                  <tr key={row.ip}>
                    <td className="py-1.5 pr-4">
                      <Link
                        href={{
                          pathname: "/logs",
                          query: { host: host.host, ip: row.ip },
                        }}
                        className="mono [overflow-wrap:anywhere] underline-offset-4 hover:text-violet-ink hover:underline"
                        aria-label={s.showLogs(row.ip, host.host)}
                      >
                        {row.ip}
                      </Link>
                    </td>
                    <td className="py-1.5 pr-4 text-right">
                      {formatCount(row.requests, locale)}
                    </td>
                    <td className="py-1.5 text-right text-muted-foreground">
                      {formatPercent(row.requests, host.requests, locale)}
                    </td>
                  </tr>
                ))}
                {host.unknown > 0 ? (
                  <tr className="text-muted-foreground">
                    <td className="py-1.5 pr-4">{s.unknown}</td>
                    <td className="py-1.5 pr-4 text-right">
                      {formatCount(host.unknown, locale)}
                    </td>
                    <td className="py-1.5 text-right">
                      {formatPercent(host.unknown, host.requests, locale)}
                    </td>
                  </tr>
                ) : null}
              </tbody>
            ))}
          </table>
        </div>
      )}
      {hidden > 0 ? (
        <p className="text-xs text-muted-foreground">{s.moreHosts(hidden)}</p>
      ) : null}
    </section>
  );
}
