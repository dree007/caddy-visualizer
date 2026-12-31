"use client";

import Link from "next/link";

import { useI18n } from "@/i18n/client";
import { formatBytes, formatCount, formatMs } from "@/lib/format";
import type { HostRow, Range } from "@/modules/access-log/queries";
import { trendOf } from "@/modules/access-log/trends";

import { Fit, longestOf } from "@/components/classic/fit";
import { TrendBadge } from "@/components/metrics/trend";

export function HostsTable({
  hosts,
  previous,
  range,
}: {
  hosts: HostRow[];
  /** The same hosts in the previous period, for the trends. */
  previous: HostRow[];
  range: Range;
}) {
  const { locale, t } = useI18n();
  const h = t.metrics.hosts;
  const before = new Map(previous.map((row) => [row.host, row]));
  // A host without traffic before is "new", unless there was no traffic at all.
  const missing = previous.length > 0 ? 0 : null;
  const columns = {
    requests: longestOf(hosts.map((row) => formatCount(row.requests, locale))),
    traffic: longestOf(hosts.map((row) => formatBytes(row.bytes, locale))),
    errors: longestOf(hosts.map((row) => formatCount(row.errors, locale))),
    avgTime: longestOf(hosts.map((row) => formatMs(row.avgMs, locale))),
  };
  const cell = "py-2 pr-3 max-md:py-1";
  const pair =
    "flex flex-wrap items-center gap-x-2 max-md:flex-col max-md:items-start";
  return (
    <section
      aria-labelledby="hosts-heading"
      className="flex flex-col gap-1 border-t border-foreground pt-3"
    >
      <h2 id="hosts-heading" className="heading">
        {h.heading}
      </h2>
      {hosts.length === 0 ? (
        <p className="text-sm text-muted-foreground">{h.empty}</p>
      ) : (
        // The four columns are the axes of the figures at the top of the page.
        <table className="w-full table-fixed text-left text-sm max-md:block">
          <thead className="text-[0.8125rem] text-muted-foreground max-md:block">
            <tr className="border-b border-line-control max-md:grid max-md:grid-cols-4">
              <th className="py-1.5 font-normal max-md:sr-only md:w-1/4">
                {h.host}
              </th>
              <th className="py-1.5 font-normal">{h.requests}</th>
              <th className="py-1.5 font-normal">{h.traffic}</th>
              <th className="py-1.5 font-normal">{h.errors}</th>
              <th className="py-1.5 font-normal">{h.avgTime}</th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {hosts.map((host) => {
              const earlier = before.get(host.host);
              return (
                <tr
                  key={host.host}
                  className="border-b max-md:grid max-md:grid-cols-4 max-md:pb-2"
                >
                  <td className={`${cell} max-md:col-span-4`}>
                    <Link
                      href={{
                        pathname: "/metrics",
                        query: { range, host: host.host },
                      }}
                      className="mono inline-flex min-h-6 items-center [overflow-wrap:anywhere] underline-offset-4 hover:underline max-md:min-h-11"
                    >
                      {host.host}
                    </Link>
                  </td>
                  <td className={cell}>
                    <span className={pair}>
                      <Fit
                        value={formatCount(host.requests, locale)}
                        longest={columns.requests}
                      />
                      <TrendBadge
                        trend={trendOf(
                          host.requests,
                          earlier?.requests ?? missing,
                        )}
                        polarity="neutral"
                        range={range}
                        locale={locale}
                        t={t}
                      />
                    </span>
                  </td>
                  <td className={cell}>
                    <Fit
                      value={formatBytes(host.bytes, locale)}
                      longest={columns.traffic}
                    />
                  </td>
                  <td className={cell}>
                    <span
                      className={`${pair} ${host.errors > 0 ? "font-semibold text-critical-ink" : "text-muted-foreground"}`}
                    >
                      <Fit
                        value={formatCount(host.errors, locale)}
                        longest={columns.errors}
                      />
                      {host.errors > 0 || (earlier?.errors ?? 0) > 0 ? (
                        <TrendBadge
                          trend={trendOf(
                            host.errors,
                            earlier?.errors ?? missing,
                          )}
                          polarity="lower-is-better"
                          range={range}
                          locale={locale}
                          t={t}
                        />
                      ) : null}
                    </span>
                  </td>
                  <td className={cell}>
                    <Fit
                      value={formatMs(host.avgMs, locale)}
                      longest={columns.avgTime}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
