"use client";

import { CircleX, type LucideIcon, TriangleAlert } from "lucide-react";

import { useI18n } from "@/i18n/client";
import { formatCount, formatPercent } from "@/lib/format";
import { HTTP_STATUS_TEXT } from "@/lib/http-status";
import {
  classOf,
  type Metrics,
  STATUS_CLASSES,
  type StatusClass,
} from "@/modules/access-log/queries";

import { trendOf } from "@/modules/access-log/trends";

import { Fit, longestOf } from "@/components/classic/fit";
import { MiniColumns } from "./mini-columns";
import { TrendBadge } from "@/components/metrics/trend";

/** Answers as expected are grey; only errors have a colour and an icon. */
const STATUS: Record<
  StatusClass,
  { color: string; ink: string; icon: LucideIcon | null }
> = {
  "2xx": { color: "var(--viz-good)", ink: "", icon: null },
  "3xx": { color: "var(--viz-neutral)", ink: "", icon: null },
  "4xx": {
    color: "var(--viz-warning)",
    ink: "text-warning-ink",
    icon: TriangleAlert,
  },
  "5xx": {
    color: "var(--viz-critical)",
    ink: "text-critical-ink",
    icon: CircleX,
  },
};

/**
 * Status codes in three steps: the split of the whole range, each class over
 * time (small multiples, own scales), and every individual code.
 */
export function StatusCodes({
  metrics,
  labels,
}: {
  metrics: Metrics;
  /** Tooltip label per series bucket. */
  labels: string[];
}) {
  const { locale, t } = useI18n();
  const s = t.metrics.status;
  const count = (n: number) => formatCount(n, locale);
  const total = metrics.totals.requests;
  const share = (n: number) => formatPercent(n, total, locale);
  const peak = (values: number[]) => Math.max(0, ...values);
  const codes = [...metrics.codes].sort((a, b) => a.status - b.status);
  const longest = {
    requests: longestOf(codes.map((code) => count(code.requests))),
    share: longestOf(codes.map((code) => share(code.requests))),
    peak: longestOf(codes.map((code) => count(peak(code.series)))),
  };

  return (
    <section
      aria-labelledby="status-heading"
      className="flex flex-col gap-8 border-t border-foreground pt-3"
    >
      <div className="grid gap-y-4 md:grid-cols-(--axes)">
        <div className="flex flex-col gap-1 md:row-span-2 md:pr-6">
          <h2 id="status-heading" className="heading">
            {s.heading}
          </h2>
          <p className="text-[0.8125rem] text-muted-foreground">{s.intro}</p>
        </div>
        {total === 0 ? (
          <p className="text-sm text-muted-foreground md:col-span-4">
            {s.empty}
          </p>
        ) : (
          <>
            <div
              aria-hidden
              className="mt-1.5 flex h-3 gap-px md:col-span-4 md:mr-3"
            >
              {STATUS_CLASSES.filter((c) => metrics.totals.byClass[c] > 0).map(
                (c) => (
                  <span
                    key={c}
                    style={{
                      width: `${(metrics.totals.byClass[c] / total) * 100}%`,
                      minWidth: 4,
                      background: STATUS[c].color,
                    }}
                  />
                ),
              )}
            </div>
            <ul className="grid grid-cols-2 gap-y-6 md:col-span-4 md:grid-cols-4">
              {STATUS_CLASSES.map((c) => {
                const values = metrics.series.map((point) => point.byClass[c]);
                const requests = metrics.totals.byClass[c];
                const { color, icon: Icon } = STATUS[c];
                const ink = requests > 0 ? STATUS[c].ink : "";
                const name = `${c} · ${s[c]}`;
                return (
                  <li key={c} className="flex min-w-0 flex-col pr-3">
                    <span
                      className={`flex items-center gap-1.5 text-[0.8125rem] leading-6 ${ink || "text-muted-foreground"}`}
                    >
                      <span className="truncate">{name}</span>
                      {Icon && ink ? (
                        <Icon aria-hidden className="size-3.5 shrink-0" />
                      ) : null}
                    </span>
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <span className={`text-xl font-semibold ${ink}`}>
                        {count(requests)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {share(requests)}
                      </span>
                      <TrendBadge
                        trend={trendOf(
                          requests,
                          metrics.previous.totals.requests > 0
                            ? metrics.previous.totals.byClass[c]
                            : null,
                        )}
                        polarity={
                          c === "4xx" || c === "5xx"
                            ? "lower-is-better"
                            : "neutral"
                        }
                        range={metrics.range}
                        locale={locale}
                        t={t}
                      />
                    </p>
                    <MiniColumns
                      className="mt-3 h-12"
                      values={values}
                      labels={labels}
                      color={color}
                      label={s.seriesLabel(
                        name,
                        count(requests),
                        count(peak(values)),
                      )}
                    />
                    <span className="mt-1.5 text-xs text-muted-foreground">
                      {s.peak(count(peak(values)))}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-muted-foreground md:col-span-4 md:col-start-2">
              {s.classesHeading}. {s.classesNote}
            </p>
          </>
        )}
      </div>

      {total === 0 ? null : (
        <div className="flex flex-col gap-1">
          <h3 id="codes-heading" className="heading">
            {s.codesHeading}
          </h3>
          <table
            aria-labelledby="codes-heading"
            className="w-full table-fixed text-left text-sm max-md:block"
          >
            <thead className="text-[0.8125rem] text-muted-foreground max-md:block">
              <tr className="border-b border-line-control max-md:flex">
                <th className="w-1/2 py-1.5 font-normal md:w-1/4">{s.code}</th>
                <th className="w-1/4 py-1.5 font-normal md:w-3/16">
                  {s.requests}
                </th>
                <th className="w-1/4 py-1.5 font-normal md:w-3/16">
                  {s.shareColumn}
                </th>
                <th className="py-1.5 font-normal max-md:sr-only md:w-3/16">
                  {s.peakColumn}
                </th>
                <th className="py-1.5 font-normal max-md:sr-only md:w-3/16">
                  {t.metrics.upstreams.overTime}
                </th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {codes.map((code) => {
                const status = STATUS[classOf(code.status) ?? "3xx"];
                const meaning = HTTP_STATUS_TEXT[code.status] ?? "";
                return (
                  <tr
                    key={code.status}
                    className="border-b max-md:flex max-md:flex-wrap max-md:py-1"
                  >
                    <td className="py-2 pr-3 max-md:w-1/2">
                      <span className={`mono font-semibold ${status.ink}`}>
                        {code.status}
                      </span>{" "}
                      <span className="text-muted-foreground md:ml-2">
                        {meaning}
                      </span>
                    </td>
                    <td className="py-2 max-md:w-1/4">
                      <Fit
                        value={count(code.requests)}
                        longest={longest.requests}
                      />
                    </td>
                    <td className="py-2 text-muted-foreground max-md:w-1/4">
                      <Fit
                        value={share(code.requests)}
                        longest={longest.share}
                      />
                    </td>
                    <td className="py-2 text-muted-foreground max-md:sr-only">
                      <Fit
                        value={count(peak(code.series))}
                        longest={longest.peak}
                      />
                    </td>
                    <td className="py-1.5 pr-3 max-md:w-full max-md:pr-0">
                      <MiniColumns
                        values={code.series}
                        labels={labels}
                        color={status.color}
                        className="h-6"
                        label={s.seriesLabel(
                          `${code.status} ${meaning}`,
                          count(code.requests),
                          count(peak(code.series)),
                        )}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
