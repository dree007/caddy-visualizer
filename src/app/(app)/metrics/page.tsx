import type { Metadata } from "next";

import { MetricsView } from "@/components/metrics/metrics-view";
import { getI18n } from "@/i18n/server";
import { normalizeHost } from "@/modules/access-log/parser";
import { RANGES } from "@/modules/access-log/queries";
import { loadMetricsViewData } from "@/server/access-log/metrics-view";
import { getDesign } from "@/server/design";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getI18n()).t.metrics.title };
}

/** "Klassisch" is the page as on main; "Schaltplan" is the redesign. */
export default async function MetricsPage({
  searchParams,
}: PageProps<"/metrics">) {
  const params = await searchParams;
  const range = RANGES.find((r) => r === params.range) ?? "24h";
  const host =
    typeof params.host === "string" ? normalizeHost(params.host) : null;
  const [initial, design] = await Promise.all([
    loadMetricsViewData(range, host),
    getDesign(),
  ]);
  return (
    <MetricsView
      key={`${initial.locale}:${initial.range}:${initial.host ?? ""}`}
      design={design}
      initial={initial}
    />
  );
}
