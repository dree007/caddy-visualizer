import { type NextRequest, NextResponse } from "next/server";

import { normalizeHost } from "@/modules/access-log/parser";
import { RANGES } from "@/modules/access-log/queries";
import { loadMetricsViewData } from "@/server/access-log/metrics-view";
import { authDisabled } from "@/server/auth/mode";
import { getCurrentSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

function jsonError(status: number, error: string) {
  return NextResponse.json({ error }, { status, headers: NO_STORE });
}

/**
 * Metrics for one range and host. Used when the user switches the range or
 * host filter without leaving the page; the client aborts superseded requests.
 */
export async function GET(request: NextRequest) {
  if (!authDisabled() && !(await getCurrentSession())) {
    return jsonError(401, "unauthorized");
  }

  const params = request.nextUrl.searchParams;
  const rangeParam = params.get("range");
  const range =
    rangeParam === null ? "24h" : RANGES.find((r) => r === rangeParam);
  if (!range) return jsonError(400, "invalid_range");
  const hostParam = params.get("host");
  const host = hostParam ? normalizeHost(hostParam) : null;
  if (hostParam && !host) return jsonError(400, "invalid_host");

  try {
    const data = await loadMetricsViewData(range, host);
    return NextResponse.json(data, { headers: NO_STORE });
  } catch (error) {
    console.error("[metrics] loading failed", error);
    return jsonError(500, "metrics_unavailable");
  }
}
