"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

import { useI18n } from "@/i18n/client";
import { RANGES, type Range } from "@/modules/access-log/queries";

export interface MetricsSelection {
  range?: Range;
  host?: string | null;
}

/** One row above everything it scopes: time range first, then host. */
export function MetricsFilters({
  range,
  host,
  hosts,
  onNavigate,
}: {
  range: Range;
  host: string | null;
  hosts: string[];
  /** Applies the selection without a full page navigation. */
  onNavigate: (next: MetricsSelection) => void;
}) {
  const { t } = useI18n();
  const href = (next: MetricsSelection) => {
    const params = new URLSearchParams();
    params.set("range", next.range ?? range);
    const h = next.host === undefined ? host : next.host;
    if (h) params.set("host", h);
    return `/metrics?${params.toString()}`;
  };
  // Modified clicks (new tab, copy link) stay native links.
  const selectRange = (event: MouseEvent<HTMLAnchorElement>, next: Range) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate({ range: next });
  };
  return (
    <div className="grid items-center gap-y-3 md:grid-cols-(--axes)">
      <nav aria-label={t.metrics.range} className="flex gap-5">
        {RANGES.map((r) => (
          <Link
            key={r}
            href={href({ range: r })}
            prefetch={false}
            onClick={(event) => selectRange(event, r)}
            aria-current={r === range ? "page" : undefined}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border-y-2 border-transparent text-sm whitespace-nowrap text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:border-b-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground md:min-h-9"
          >
            {t.metrics.ranges[r]}
          </Link>
        ))}
      </nav>
      <label className="sr-only" htmlFor="metrics-host">
        {t.metrics.host}
      </label>
      <select
        id="metrics-host"
        value={host ?? ""}
        onChange={(event) => onNavigate({ host: event.target.value || null })}
        className="field h-11 min-w-0 px-2.5 text-sm md:col-span-2 md:mr-3 md:h-9"
      >
        <option value="">{t.metrics.allHosts}</option>
        {host && !hosts.includes(host) ? (
          <option value={host}>{host}</option>
        ) : null}
        {hosts.map((h) => (
          <option key={h} value={h}>
            {h}
          </option>
        ))}
      </select>
    </div>
  );
}
