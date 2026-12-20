import type { Locale } from "@/i18n";
import type {
  Metrics,
  Range,
  SourceIpMetrics,
} from "@/modules/access-log/queries";
import type { UpstreamDistribution } from "@/server/access-log/queries";

import type { ChartBucket } from "./requests-chart";

/** Everything the metrics view renders for one range and host. */
export interface MetricsViewData {
  locale: Locale;
  range: Range;
  host: string | null;
  /** All known hosts, for the host filter. */
  hosts: string[];
  metrics: Metrics;
  /** Only for a selected host: shares across hosts mean nothing. */
  distribution: UpstreamDistribution | null;
  sourceIps: SourceIpMetrics | null;
  /** Chart buckets, with labels formatted in the server's time zone. */
  buckets: ChartBucket[];
}
