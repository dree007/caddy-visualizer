import "server-only";

import { chartBuckets } from "@/components/metrics/buckets";
import type { MetricsViewData } from "@/components/metrics/view-data";
import { getI18n } from "@/i18n/server";
import type { Range } from "@/modules/access-log/queries";

import {
  loadSourceIps,
  loadTrafficMetrics,
  loadUpstreamDistribution,
} from "./queries";

/**
 * Data of the metrics view: the initial server render and the range/host
 * switches in the client both go through here, so they stay identical.
 */
export async function loadMetricsViewData(
  range: Range,
  host: string | null,
): Promise<MetricsViewData> {
  const [{ metrics, hosts }, { locale, t }, distribution, sourceIps] =
    await Promise.all([
      loadTrafficMetrics(range, host ?? undefined),
      getI18n(),
      // Per upstream only for one host: shares across hosts mean nothing.
      host ? loadUpstreamDistribution(range, host) : null,
      loadSourceIps(range, host ?? undefined),
    ]);

  return {
    locale,
    range,
    host,
    hosts,
    metrics,
    distribution,
    sourceIps,
    buckets: chartBuckets(metrics, locale, t),
  };
}
