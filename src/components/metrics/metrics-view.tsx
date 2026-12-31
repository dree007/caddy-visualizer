"use client";

import { ChartLine, CircleAlert, RotateCw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { LoadingBar } from "@/components/loading/loading-bar";
import { Button } from "@/components/ui/button";
import type { Design } from "@/design";
import { useI18n } from "@/i18n/client";
import { createLatestRequestGate } from "@/lib/latest-request";
import { cn } from "@/lib/utils";
import { normalizeHost } from "@/modules/access-log/parser";
import { RANGES, type Range } from "@/modules/access-log/queries";

import { HostsTable as ClassicHostsTable } from "@/components/classic/metrics/hosts-table";
import { MetricsFilters as ClassicMetricsFilters } from "@/components/classic/metrics/metrics-filters";
import { RequestsChart as ClassicRequestsChart } from "@/components/classic/metrics/requests-chart";
import { SourceIps as ClassicSourceIps } from "@/components/classic/metrics/source-ips";
import { StatTiles as ClassicStatTiles } from "@/components/classic/metrics/stat-tiles";
import { StatusCodes as ClassicStatusCodes } from "@/components/classic/metrics/status-codes";
import { UpstreamDistribution as ClassicUpstreamDistribution } from "@/components/classic/metrics/upstream-distribution";
import { HostsTable as SchematicHostsTable } from "@/components/metrics/hosts-table";
import {
  MetricsFilters as SchematicMetricsFilters,
  type MetricsSelection,
} from "@/components/metrics/metrics-filters";
import { RequestsChart as SchematicRequestsChart } from "@/components/metrics/requests-chart";
import { SourceIps } from "@/components/metrics/source-ips";
import { StatTiles as SchematicStatTiles } from "@/components/metrics/stat-tiles";
import { StatusCodes as SchematicStatusCodes } from "@/components/metrics/status-codes";
import { UpstreamDistribution as SchematicUpstreamDistribution } from "@/components/metrics/upstream-distribution";
import type { MetricsViewData } from "@/components/metrics/view-data";

type Selection = { range: Range; host: string | null };

/**
 * Metrics for one range and host. The server renders the initial data; a
 * range or host change fetches `/api/metrics` without leaving the page, keeps
 * the previous data visible but dimmed, and aborts a superseded request so a
 * slow answer can never overwrite a newer one.
 */
export function MetricsView({
  design,
  initial,
}: {
  design: Design;
  initial: MetricsViewData;
}) {
  const { t } = useI18n();
  const [data, setData] = useState(initial);
  const [selection, setSelection] = useState<Selection>({
    range: initial.range,
    host: initial.host,
  });
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const selectionRef = useRef<Selection>({
    range: initial.range,
    host: initial.host,
  });
  const [gate] = useState(createLatestRequestGate);

  const load = useCallback(
    async (next: Selection, pushUrl: boolean) => {
      const request = gate.start();

      setPending(true);
      setFailed(false);

      const params = new URLSearchParams();
      params.set("range", next.range);
      if (next.host) params.set("host", next.host);
      if (pushUrl) {
        window.history.pushState(null, "", `/metrics?${params.toString()}`);
      }

      try {
        const response = await fetch(`/api/metrics?${params.toString()}`, {
          signal: request.signal,
          cache: "no-store",
          headers: { Accept: "application/json" },
        });
        if (!response.ok)
          throw new Error(`metrics request failed: ${response.status}`);
        const payload = (await response.json()) as MetricsViewData;
        // A newer request started while this one was in flight: drop the answer.
        if (!request.isCurrent()) return;
        setData(payload);
        setPending(false);
      } catch {
        // Aborted by a newer selection: that request owns the state now.
        if (!request.isCurrent()) return;
        setPending(false);
        setFailed(true);
      }
    },
    [gate],
  );

  const navigate = useCallback(
    (partial: MetricsSelection) => {
      const current = selectionRef.current;
      const next: Selection = {
        range: partial.range ?? current.range,
        host: partial.host === undefined ? current.host : partial.host,
      };
      selectionRef.current = next;
      setSelection(next);
      void load(next, true);
    },
    [load],
  );

  // Back/forward between range or host switches: the URL is the source of truth.
  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const range: Range =
        RANGES.find((r) => r === params.get("range")) ?? "24h";
      const hostParam = params.get("host");
      const host = hostParam ? normalizeHost(hostParam) : null;
      const next: Selection = { range, host };
      selectionRef.current = next;
      setSelection(next);
      void load(next, false);
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      gate.cancel();
    };
  }, [gate, load]);

  const classic = design === "classic";
  const content = () => {
    if (data.hosts.length === 0) {
      return (
        <EmptyState
          icon={ChartLine}
          title={t.metrics.emptyTitle}
          description={t.metrics.emptyText}
        />
      );
    }
    const chartTitle =
      data.range === "24h"
        ? t.metrics.requestsPerHour
        : t.metrics.requestsPerDay;
    const labels = data.buckets.map((bucket) => bucket.label);

    if (classic) {
      return (
        <>
          <ClassicStatTiles metrics={data.metrics}>
            {/* What the figures add up: the selection the data belongs to. */}
            <h2
              className={cn(
                "heading [overflow-wrap:anywhere]",
                data.host && "mono",
              )}
            >
              {data.host ?? t.metrics.allHosts}
            </h2>
            <p className="text-[0.8125rem] text-muted-foreground">
              {t.metrics.ranges[data.range]}
            </p>
          </ClassicStatTiles>
          <ClassicRequestsChart title={chartTitle} buckets={data.buckets} />
          {data.distribution ? (
            <ClassicUpstreamDistribution distribution={data.distribution} />
          ) : null}
          <ClassicStatusCodes metrics={data.metrics} labels={labels} />
          <ClassicHostsTable
            hosts={data.metrics.hosts}
            previous={data.metrics.previous.hosts}
            range={data.range}
          />
          {data.sourceIps ? (
            <ClassicSourceIps metrics={data.sourceIps} maxHosts={10} />
          ) : null}
        </>
      );
    }
    return (
      <>
        <SchematicStatTiles metrics={data.metrics} />
        <SchematicRequestsChart title={chartTitle} buckets={data.buckets} />
        {data.distribution ? (
          <SchematicUpstreamDistribution distribution={data.distribution} />
        ) : null}
        <SchematicStatusCodes metrics={data.metrics} labels={labels} />
        <SchematicHostsTable
          hosts={data.metrics.hosts}
          previous={data.metrics.previous.hosts}
          range={data.range}
        />
        {data.sourceIps ? (
          <SourceIps metrics={data.sourceIps} maxHosts={10} />
        ) : null}
      </>
    );
  };

  const Filters = classic ? ClassicMetricsFilters : SchematicMetricsFilters;

  return (
    <div className={cn("flex flex-col", classic ? "gap-6" : "gap-5 md:gap-7")}>
      <Filters
        range={selection.range}
        host={selection.host}
        hosts={data.hosts}
        onNavigate={navigate}
      />
      <div
        aria-busy={pending || undefined}
        className={cn(
          "relative flex flex-col transition-opacity duration-150 motion-reduce:transition-none",
          classic ? "gap-10" : "gap-5 md:gap-7",
          pending && "loading-dim",
        )}
      >
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute inset-x-0 -top-3 z-10"
        >
          {pending ? (
            <div className="loading-reveal">
              <span className="sr-only">{t.metrics.loading}</span>
              <LoadingBar />
            </div>
          ) : null}
        </div>
        {failed ? (
          <div role="alert">
            <EmptyState
              icon={CircleAlert}
              title={t.metrics.errorTitle}
              description={t.metrics.errorText}
            >
              <Button onClick={() => void load(selectionRef.current, false)}>
                <RotateCw aria-hidden data-icon="inline-start" />
                {t.common.retry}
              </Button>
            </EmptyState>
          </div>
        ) : (
          content()
        )}
      </div>
    </div>
  );
}
