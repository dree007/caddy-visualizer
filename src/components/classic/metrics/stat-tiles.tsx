"use client";

import type { ReactNode } from "react";

import { useI18n } from "@/i18n/client";
import {
  formatBytes,
  formatCount,
  formatMs,
  formatPercent,
} from "@/lib/format";
import type { Metrics } from "@/modules/access-log/queries";
import { rateOf, type Trend, trendOf } from "@/modules/access-log/trends";

import { type Polarity, TrendBadge } from "@/components/metrics/trend";

/**
 * Headline numbers of the selected range, one per axis of the page grid; the
 * hosts table below continues the same four columns.
 */
export function StatTiles({
  metrics,
  children,
}: {
  metrics: Pick<Metrics, "range" | "totals" | "previous">;
  /** Lead column: what the numbers belong to. */
  children: ReactNode;
}) {
  const { locale, t } = useI18n();
  const m = t.metrics.tiles;
  const { totals, range } = metrics;
  const before = metrics.previous.totals;
  // Without traffic before (e.g. a new installation) there is nothing to compare.
  const versus = (current: number | null, previous: number | null): Trend =>
    before.requests > 0 ? trendOf(current, previous) : { kind: "none" };
  const tiles: {
    label: string;
    value: string;
    detail?: string;
    trend: Trend;
    polarity: Polarity;
    alert?: boolean;
  }[] = [
    {
      label: m.requests,
      value: formatCount(totals.requests, locale),
      trend: versus(totals.requests, before.requests),
      polarity: "neutral",
    },
    {
      label: m.traffic,
      value: formatBytes(totals.bytes, locale),
      trend: versus(totals.bytes, before.bytes),
      polarity: "neutral",
    },
    {
      label: m.serverErrors,
      value: formatPercent(totals.byClass["5xx"], totals.requests, locale),
      alert: totals.byClass["5xx"] > 0,
      detail: m.requestCount(formatCount(totals.byClass["5xx"], locale)),
      // Change of the error rate, so more traffic alone does not look worse.
      trend: versus(
        rateOf(totals.byClass["5xx"], totals.requests),
        rateOf(before.byClass["5xx"], before.requests),
      ),
      polarity: "lower-is-better",
    },
    {
      label: m.avgTime,
      value: formatMs(totals.avgMs, locale),
      detail:
        totals.maxMs === null
          ? undefined
          : m.max(formatMs(totals.maxMs, locale)),
      trend: versus(totals.avgMs, before.avgMs),
      polarity: "lower-is-better",
    },
  ];
  return (
    <div className="grid gap-y-4 border-t border-foreground pt-3 md:grid-cols-(--axes)">
      <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 md:block md:pr-4">
        {children}
      </div>
      <dl className="grid grid-cols-2 gap-y-5 md:col-span-4 md:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="flex min-w-0 flex-col pr-3">
            <dt className="label leading-6">{tile.label}</dt>
            <dd
              className={`mt-1 text-[1.75rem] leading-8 font-semibold tracking-[-0.01em] whitespace-nowrap ${tile.alert ? "text-critical-ink" : ""}`}
            >
              {tile.value}
            </dd>
            <dd className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
              <TrendBadge
                trend={tile.trend}
                polarity={tile.polarity}
                range={range}
                locale={locale}
                t={t}
              />
              {tile.detail ? <span>{tile.detail}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
