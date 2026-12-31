"use client";

import { type KeyboardEvent, useState } from "react";

import { useI18n } from "@/i18n/client";
import { Fit, longestOf } from "@/components/classic/fit";
import { niceMax } from "@/components/metrics/buckets";
import type { ChartBucket } from "@/components/metrics/requests-chart";
import { formatCount } from "@/lib/format";

/**
 * Requests per bucket in graphite, the share with a 5xx answer in red on
 * top. The plot spans the four axes, so a day falls into quarters of six
 * hours. Each column is its own hover/focus target; the table view holds
 * every value.
 */
export function RequestsChart({
  title,
  buckets,
}: {
  title: string;
  buckets: ChartBucket[];
}) {
  const [active, setActive] = useState<number | null>(null);
  const { locale, t } = useI18n();
  const c = t.metrics.chart;
  const count = (n: number) => formatCount(n, locale);
  const max = niceMax(Math.max(0, ...buckets.map((b) => b.requests)));
  const ticks = [max, max / 2, 0];
  const current = active === null ? null : buckets[active];
  // One tab stop for the whole chart; the arrow keys move through the columns.
  const [stop, setStop] = useState(buckets.length - 1);
  const tabStop = Math.min(stop, buckets.length - 1);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = buckets.length - 1;
    const next = {
      ArrowLeft: Math.max(0, tabStop - 1),
      ArrowRight: Math.min(last, tabStop + 1),
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    (event.currentTarget.children[next] as HTMLElement).focus();
  };

  const longestRequests = longestOf(buckets.map((b) => count(b.requests)));
  const longestErrors = longestOf(buckets.map((b) => count(b.errors)));
  const quarters = buckets.some((bucket) => bucket.quarter);

  return (
    <section
      aria-labelledby="requests-heading"
      className="grid gap-y-4 border-t border-border pt-3 md:grid-cols-(--axes)"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 md:flex-col md:justify-start md:pr-10">
        <h2 id="requests-heading" className="heading">
          {title}
        </h2>
        <ul className="flex gap-x-4 gap-y-1 text-[0.8125rem] text-muted-foreground md:flex-col">
          {[
            [c.requestsColumn, "var(--viz-series)"],
            [c.errorsColumn, "var(--viz-critical)"],
          ].map(([name, color]) => (
            <li key={name} className="flex items-center gap-2">
              <span
                aria-hidden
                className="size-2.5"
                style={{ background: color }}
              />
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 md:col-span-4">
        <div className="relative mt-1.5 max-md:ml-9">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 flex h-48 flex-col justify-between"
          >
            {ticks.map((tick) => (
              <span
                key={tick}
                className={`relative block h-px ${tick === 0 ? "bg-foreground" : "bg-(--viz-grid)"}`}
              >
                <span className="absolute right-full -translate-y-1/2 bg-background pr-2 text-xs leading-none text-muted-foreground">
                  {count(tick)}
                </span>
              </span>
            ))}
          </div>
          {quarters ? (
            <div aria-hidden className="absolute inset-x-0 top-0 flex h-54">
              {[0, 1, 2, 3].map((quarter) => (
                <span
                  key={quarter}
                  className="flex-1 border-l border-(--viz-grid)"
                />
              ))}
            </div>
          ) : null}
          <div
            className="relative flex h-48 items-end"
            role="group"
            aria-labelledby="requests-heading"
            onKeyDown={onKeyDown}
            onPointerLeave={() => setActive(null)}
          >
            {buckets.map((bucket, index) => (
              <button
                key={bucket.key}
                type="button"
                tabIndex={index === tabStop ? 0 : -1}
                aria-label={c.bar(
                  bucket.label,
                  count(bucket.requests),
                  count(bucket.errors),
                )}
                onPointerEnter={() => setActive(index)}
                onFocus={() => {
                  setStop(index);
                  setActive(index);
                }}
                onBlur={() => setActive(null)}
                className="flex h-full min-w-0 flex-1 cursor-default items-end pr-[2px] outline-none focus-visible:ring-2 focus-visible:ring-ring sm:pr-1"
              >
                <span
                  className="relative block w-full transition-opacity"
                  style={{
                    height: max > 0 ? `${(bucket.requests / max) * 100}%` : 0,
                    background: "var(--viz-series)",
                    opacity: active === null || active === index ? 1 : 0.55,
                  }}
                >
                  {bucket.errors > 0 ? (
                    <span
                      className="absolute inset-x-0 top-0"
                      style={{
                        // At least 4px, so a single failure is still seen.
                        height: `max(4px, ${(bucket.errors / bucket.requests) * 100}%)`,
                        background: "var(--viz-critical)",
                      }}
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>
          {current ? (
            <div
              role="status"
              className="pointer-events-none absolute top-0 z-10 flex -translate-x-1/2 flex-col rounded-sm bg-popover px-3 py-2 text-xs whitespace-nowrap shadow-soft-lg"
              style={{
                left: `clamp(4rem, ${((active! + 0.5) / buckets.length) * 100}%, calc(100% - 4rem))`,
              }}
            >
              <span className="text-sm font-semibold">
                {c.requests(count(current.requests))}
              </span>
              <span className="text-muted-foreground">{current.label}</span>
              {current.errors > 0 ? (
                <span className="text-critical-ink">
                  {c.errors(count(current.errors))}
                </span>
              ) : null}
            </div>
          ) : null}
          <div
            aria-hidden
            className="mt-1.5 flex text-xs text-muted-foreground"
          >
            {buckets.map((bucket, index) => {
              const text = quarters ? bucket.quarter : bucket.tick;
              return (
                <span key={bucket.key} className="relative h-4 min-w-0 flex-1">
                  {text ? (
                    <span
                      className={`absolute whitespace-nowrap ${
                        quarters
                          ? "left-1.5"
                          : index === buckets.length - 1
                            ? "right-0"
                            : index === 0
                              ? "left-0"
                              : "left-1/2 -translate-x-1/2"
                      }`}
                    >
                      {text}
                    </span>
                  ) : null}
                </span>
              );
            })}
          </div>
        </div>
        <details className="mt-3 text-sm">
          <summary className="min-h-11 w-fit cursor-pointer py-2 text-muted-foreground hover:text-foreground md:min-h-0">
            {c.asTable}
          </summary>
          <div className="max-h-72 overflow-auto">
            <table className="w-full table-fixed text-left">
              <thead className="text-[0.8125rem] text-muted-foreground">
                <tr className="border-b border-line-control">
                  <th className="w-1/2 py-1.5 font-normal">{c.period}</th>
                  <th className="py-1.5 font-normal">{c.requestsColumn}</th>
                  <th className="py-1.5 font-normal">{c.errorsColumn}</th>
                </tr>
              </thead>
              <tbody>
                {buckets.map((bucket) => (
                  <tr key={bucket.key} className="border-b">
                    <td className="py-1.5">{bucket.label}</td>
                    <td className="py-1.5">
                      <Fit
                        value={count(bucket.requests)}
                        longest={longestRequests}
                      />
                    </td>
                    <td
                      className={`py-1.5 ${bucket.errors > 0 ? "text-critical-ink" : "text-muted-foreground"}`}
                    >
                      <Fit
                        value={count(bucket.errors)}
                        longest={longestErrors}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
