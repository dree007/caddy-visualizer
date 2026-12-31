"use client";

import Link from "next/link";

import { Fit, longestOf } from "@/components/classic/fit";
import { useI18n } from "@/i18n/client";
import { formatCount, formatDateTime, formatPercent } from "@/lib/format";
import type { SourceIpMetrics } from "@/modules/access-log/queries";

/**
 * The busiest source IPs per host, measured from the stored access log
 * entries. Each address links to its requests in the logs. The host
 * starts a block of two axes, so two of them share a row.
 */
export function SourceIps({
  metrics,
  maxHosts,
}: {
  metrics: SourceIpMetrics;
  /** Busiest hosts shown; the rest is left to the host filter. */
  maxHosts: number;
}) {
  const { locale, t } = useI18n();
  const s = t.metrics.sourceIps;
  const hosts = metrics.hosts.slice(0, maxHosts);
  const hidden = metrics.hosts.length - hosts.length;

  const count = (n: number) => formatCount(n, locale);
  // Over all hosts, so the numbers of every block share one edge.
  const longest = {
    requests: longestOf(
      hosts.flatMap((host) =>
        [...host.ips.map((row) => row.requests), host.unknown].map(count),
      ),
    ),
    share: longestOf(
      hosts.flatMap((host) =>
        host.ips.map((row) =>
          formatPercent(row.requests, host.requests, locale),
        ),
      ),
    ),
  };
  const head = [s.ip, s.requests, s.share];

  const columns = "grid grid-cols-[2fr_1fr_1fr] lg:grid-cols-[5fr_2fr_3fr]";
  const headRow = (className: string) => (
    <div
      aria-hidden
      className={`${columns} border-b border-line-control py-1.5 text-[0.8125rem] text-muted-foreground ${className}`}
    >
      {head.map((name) => (
        <span key={name}>{name}</span>
      ))}
    </div>
  );

  return (
    <section
      aria-labelledby="source-ips-heading"
      className="grid gap-y-4 border-t border-foreground pt-3 md:grid-cols-(--axes)"
    >
      <div className="flex flex-col gap-1 text-[0.8125rem] leading-5 text-muted-foreground md:pr-8">
        <h2 id="source-ips-heading" className="heading text-foreground">
          {s.heading}
        </h2>
        <p>{s.intro}</p>
        <p>
          {s.window(
            formatDateTime(metrics.from, locale),
            formatDateTime(metrics.to, locale),
          )}
          {metrics.clipped ? ` · ${s.clipped}` : ""}
        </p>
      </div>
      {hosts.length === 0 ? (
        <p className="text-sm text-muted-foreground md:col-span-4">{s.empty}</p>
      ) : (
        // Two hosts side by side, each on two axes.
        <div className="grid text-sm md:col-span-4 lg:grid-cols-2">
          {headRow("")}
          {hosts.length > 1 ? headRow("max-lg:hidden") : null}
          {hosts.map((host) => {
            const id = `source-ips-${host.host}`;
            const cells = (requests: number) => (
              <>
                <td className="py-1">
                  <Fit value={count(requests)} longest={longest.requests} />
                </td>
                <td className="py-1 text-muted-foreground">
                  <Fit
                    value={formatPercent(requests, host.requests, locale)}
                    longest={longest.share}
                  />
                </td>
              </>
            );
            return (
              <div key={host.host} className="border-b py-2">
                <h3
                  id={id}
                  className="flex flex-wrap items-baseline gap-x-3 pr-3 pb-1 leading-6"
                >
                  <span className="mono font-semibold [overflow-wrap:anywhere]">
                    {host.host}
                  </span>
                  <span className="text-[0.8125rem] text-muted-foreground">
                    {s.hostRequests(count(host.requests))}
                  </span>
                </h3>
                <table
                  aria-labelledby={id}
                  className="w-full table-fixed text-left"
                >
                  <colgroup>
                    <col className="w-1/2" />
                    <col className="w-1/4 lg:w-1/5" />
                  </colgroup>
                  <thead className="sr-only">
                    <tr>
                      {head.map((name) => (
                        <th key={name}>{name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {host.ips.map((row) => (
                      <tr key={row.ip}>
                        <td className="py-1 pr-3 max-md:py-0">
                          <Link
                            href={{
                              pathname: "/logs",
                              query: { host: host.host, ip: row.ip },
                            }}
                            className="mono inline-flex min-h-6 items-center [overflow-wrap:anywhere] underline-offset-4 hover:underline max-md:min-h-11"
                            aria-label={s.showLogs(row.ip, host.host)}
                          >
                            {row.ip}
                          </Link>
                        </td>
                        {cells(row.requests)}
                      </tr>
                    ))}
                    {host.unknown > 0 ? (
                      <tr className="text-muted-foreground">
                        <td className="py-1 pr-3">{s.unknown}</td>
                        {cells(host.unknown)}
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      )}
      {hidden > 0 ? (
        <p className="text-xs text-muted-foreground md:col-span-4 md:col-start-2">
          {s.moreHosts(hidden)}
        </p>
      ) : null}
    </section>
  );
}
