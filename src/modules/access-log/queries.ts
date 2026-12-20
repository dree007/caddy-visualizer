import { and, desc, eq, gte, lt, sql, type SQL } from "drizzle-orm";

import { isIPv4, isIPv6 } from "@/modules/caddy/ip-address";
import type { Db } from "@/server/db/client";

import {
  accessLogEntries,
  ENTRY_RETENTION_MS,
  trafficHourly,
  trafficIpHourly,
  trafficUpstreamHourly,
} from "./schema";

export const RANGES = ["24h", "7d", "30d"] as const;
export type Range = (typeof RANGES)[number];

export const STATUS_CLASSES = ["2xx", "3xx", "4xx", "5xx"] as const;
export type StatusClass = (typeof STATUS_CLASSES)[number];

export interface MetricsTotals {
  requests: number;
  bytes: number;
  /** Mean over all requests; null without requests. */
  avgMs: number | null;
  maxMs: number | null;
  byClass: Record<StatusClass, number>;
}

export interface SeriesPoint {
  /** Start of the bucket (epoch ms). */
  start: number;
  /** Local hour ("14") or date ("2026-10-19") of the bucket. */
  label: string;
  requests: number;
  errors: number;
  byClass: Record<StatusClass, number>;
}

/** One status code: its total and one value per series bucket. */
export interface CodeRow {
  status: number;
  requests: number;
  series: number[];
}

export interface HostRow {
  host: string;
  requests: number;
  bytes: number;
  errors: number;
  avgMs: number | null;
  /** Requests per status class (2xx–5xx). */
  byClass: Record<StatusClass, number>;
}

export interface Metrics {
  range: Range;
  totals: MetricsTotals;
  /**
   * The period before, of the same length and up to the same point in time
   * (e.g. yesterday 00:00 to 12:30 against today 00:00 to 12:30), so a running
   * hour or day does not make the current numbers look smaller.
   */
  previous: { totals: MetricsTotals; hosts: HostRow[] };
  series: SeriesPoint[];
  /** Every status code in the range, most frequent first. */
  codes: CodeRow[];
  hosts: HostRow[];
}

const HOUR = 3600_000;
const DAY = 24 * HOUR;

/** Everything a metrics view shows, from the hourly rollups. */
export function loadMetrics(
  db: Db,
  {
    range,
    host,
    now = new Date(),
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
  }: { range: Range; host?: string; now?: Date; timeZone?: string },
): Metrics {
  const buckets = bucketsOf(range, now, timeZone);
  const from = buckets[0]!.start;
  const rowsBetween = (start: number, end?: number) =>
    db
      .select()
      .from(trafficHourly)
      .where(
        and(
          gte(trafficHourly.bucketStart, start),
          end === undefined ? undefined : lt(trafficHourly.bucketStart, end),
          host ? eq(trafficHourly.host, host) : undefined,
        ),
      )
      .all();
  const rows = rowsBetween(from);
  const span = SPANS[range];
  const previous = summarize(rowsBetween(from - span, now.getTime() - span));

  const { totals, hosts } = summarize(rows);
  const points: SeriesPoint[] = buckets.map((bucket) => ({
    ...bucket,
    requests: 0,
    errors: 0,
    byClass: { "2xx": 0, "3xx": 0, "4xx": 0, "5xx": 0 },
  }));
  const indexOf = bucketIndex(points, range);
  const codes = new Map<number, CodeRow>();

  for (const row of rows) {
    const statusClass = classOf(row.status);
    const errors = row.status >= 500 ? row.requests : 0;
    const index = indexOf(row.bucketStart);
    const point = points[index];
    if (point) {
      point.requests += row.requests;
      point.errors += errors;
      if (statusClass) point.byClass[statusClass] += row.requests;
    }
    let code = codes.get(row.status);
    if (!code) {
      code = {
        status: row.status,
        requests: 0,
        series: points.map(() => 0),
      };
      codes.set(row.status, code);
    }
    code.requests += row.requests;
    if (point) code.series[index]! += row.requests;
  }

  return {
    range,
    totals,
    previous,
    series: points,
    codes: [...codes.values()].sort(
      (a, b) => b.requests - a.requests || a.status - b.status,
    ),
    hosts,
  };
}

const SPANS: Record<Range, number> = {
  "24h": DAY,
  "7d": 7 * DAY,
  "30d": 30 * DAY,
};

/** Totals and per-host rows of rollup rows. */
function summarize(rows: (typeof trafficHourly.$inferSelect)[]): {
  totals: MetricsTotals;
  hosts: HostRow[];
} {
  const totals: MetricsTotals = {
    requests: 0,
    bytes: 0,
    avgMs: null,
    maxMs: null,
    byClass: { "2xx": 0, "3xx": 0, "4xx": 0, "5xx": 0 },
  };
  let durationSum = 0;
  const hosts = new Map<string, HostRow & { durationSum: number }>();
  for (const row of rows) {
    totals.requests += row.requests;
    totals.bytes += row.bytesOut;
    durationSum += row.durationMsSum;
    totals.maxMs = Math.max(totals.maxMs ?? 0, row.durationMsMax);
    const statusClass = classOf(row.status);
    if (statusClass) totals.byClass[statusClass] += row.requests;
    const entry = hosts.get(row.host) ?? {
      host: row.host,
      requests: 0,
      bytes: 0,
      errors: 0,
      avgMs: null,
      byClass: { "2xx": 0, "3xx": 0, "4xx": 0, "5xx": 0 },
      durationSum: 0,
    };
    if (statusClass) entry.byClass[statusClass] += row.requests;
    entry.requests += row.requests;
    entry.bytes += row.bytesOut;
    entry.errors += row.status >= 500 ? row.requests : 0;
    entry.durationSum += row.durationMsSum;
    hosts.set(row.host, entry);
  }
  if (totals.requests > 0) totals.avgMs = durationSum / totals.requests;
  return {
    totals,
    hosts: [...hosts.values()]
      .map(({ durationSum: sum, ...row }) => ({
        ...row,
        avgMs: row.requests > 0 ? sum / row.requests : null,
      }))
      .sort((a, b) => b.requests - a.requests || a.host.localeCompare(b.host)),
  };
}

/** Requests one upstream answered, measured from the access log. */
export interface UpstreamRow {
  /** `host:port`, as Caddy logged it. */
  upstream: string;
  requests: number;
  /** Responses ≥ 500. */
  errors: number;
  avgMs: number | null;
  /** One value per bucket of `UpstreamMetrics.labels`. */
  series: number[];
}

export interface UpstreamMetrics {
  /** The measured window (epoch ms): `from` up to `to` (now). */
  from: number;
  to: number;
  /** The window is shorter than the range: entries are kept 14 days. */
  clipped: boolean;
  /** Bucket labels (local hours or dates) of the series. */
  labels: string[];
  /** Upstreams with requests, most requests first. */
  upstreams: UpstreamRow[];
  /** Sum of `upstreams`: the base of the shares. */
  proxied: number;
  /** Logged with an empty upstream: no upstream answered (rejected before proxying, all down). */
  notProxied: number;
}

/**
 * Requests per upstream of one host, counted from stored access log entries
 * that carry the `upstream` field. Nothing is estimated: lines without the
 * field (before load balancing, other sites) are not counted at all.
 */
export function loadUpstreamMetrics(
  db: Db,
  {
    range,
    host,
    now = new Date(),
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
  }: { range: Range; host: string; now?: Date; timeZone?: string },
): UpstreamMetrics {
  const all = bucketsOf(range, now, timeZone);
  const cutoff = now.getTime() - ENTRY_RETENTION_MS;
  // Buckets that end within the retention.
  const buckets = all.filter(
    (_, i) => (all[i + 1]?.start ?? Infinity) > cutoff,
  );
  const from = Math.max(all[0]!.start, cutoff);
  const rows = db
    .select({
      upstream: trafficUpstreamHourly.upstream,
      hour: trafficUpstreamHourly.bucketStart,
      requests: trafficUpstreamHourly.requests,
      errors: trafficUpstreamHourly.errors,
      duration: trafficUpstreamHourly.durationMsSum,
    })
    .from(trafficUpstreamHourly)
    .where(
      and(
        eq(trafficUpstreamHourly.host, host),
        gte(trafficUpstreamHourly.bucketStart, hourOf(from)),
      ),
    )
    .all();

  const indexOf = bucketIndex(buckets, range);
  const upstreams = new Map<string, UpstreamRow & { duration: number }>();
  let notProxied = 0;
  for (const row of rows) {
    if (row.upstream === "") {
      notProxied += row.requests;
      continue;
    }
    let entry = upstreams.get(row.upstream);
    if (!entry) {
      entry = {
        upstream: row.upstream,
        requests: 0,
        errors: 0,
        avgMs: null,
        series: buckets.map(() => 0),
        duration: 0,
      };
      upstreams.set(row.upstream, entry);
    }
    entry.requests += row.requests;
    entry.errors += row.errors;
    entry.duration += row.duration;
    // The first hour may start before `from`; it belongs to the first bucket.
    const index = Math.max(0, indexOf(row.hour));
    if (index < buckets.length) entry.series[index]! += row.requests;
  }
  const list = [...upstreams.values()]
    .map(({ duration, ...row }) => ({
      ...row,
      avgMs: row.requests > 0 ? duration / row.requests : null,
    }))
    .sort(
      (a, b) => b.requests - a.requests || (a.upstream < b.upstream ? -1 : 1),
    );
  return {
    from,
    to: now.getTime(),
    clipped: from > all[0]!.start,
    labels: buckets.map((bucket) => bucket.label),
    upstreams: list,
    proxied: list.reduce((sum, row) => sum + row.requests, 0),
    notProxied,
  };
}

/** Requests one host sent to one upstream, measured from the access log. */
export interface HostUpstreamFlow {
  host: string;
  /** `host:port`, as Caddy logged it. */
  upstream: string;
  requests: number;
  /** Responses ≥ 500. */
  errors: number;
  avgMs: number | null;
}

/**
 * Requests per host and upstream of the range, from stored access log
 * entries that carry the `upstream` field (same rules and retention as
 * `loadUpstreamMetrics`). Entries without an answering upstream are skipped.
 */
export function loadHostUpstreamFlows(
  db: Db,
  {
    range,
    now = new Date(),
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
  }: { range: Range; now?: Date; timeZone?: string },
): HostUpstreamFlow[] {
  const from = Math.max(
    bucketsOf(range, now, timeZone)[0]!.start,
    now.getTime() - ENTRY_RETENTION_MS,
  );
  const requests = sql<number>`sum(${trafficUpstreamHourly.requests})`;
  const errors = sql<number>`sum(${trafficUpstreamHourly.errors})`;
  const duration = sql<number>`sum(${trafficUpstreamHourly.durationMsSum})`;
  return db
    .select({
      host: trafficUpstreamHourly.host,
      upstream: trafficUpstreamHourly.upstream,
      requests,
      errors,
      duration,
    })
    .from(trafficUpstreamHourly)
    .where(
      and(
        gte(trafficUpstreamHourly.bucketStart, hourOf(from)),
        sql`${trafficUpstreamHourly.upstream} != ''`,
      ),
    )
    .groupBy(trafficUpstreamHourly.host, trafficUpstreamHourly.upstream)
    .all()
    .map((row) => ({
      host: row.host,
      upstream: row.upstream,
      requests: row.requests,
      errors: row.errors,
      avgMs: row.requests > 0 ? row.duration / row.requests : null,
    }));
}

/** Host names with traffic in the last 30 days, for the filter. */
export function knownHosts(db: Db, now: Date = new Date()): string[] {
  return db
    .selectDistinct({ host: trafficHourly.host })
    .from(trafficHourly)
    .where(gte(trafficHourly.bucketStart, now.getTime() - 31 * DAY))
    .orderBy(trafficHourly.host)
    .all()
    .map((row) => row.host);
}

export interface LogQuery {
  host?: string;
  statusClass?: StatusClass;
  /** Exact HTTP status code (100–599). */
  status?: number;
  /** Substring of the path. */
  path?: string;
  /**
   * Source IP: a complete address matches exactly, anything else as a
   * substring (e.g. `192.168.` or `2001:db8:`). See `sourceIpFilter`.
   */
  ip?: string;
  /** Only entries older than this id (paging). */
  beforeId?: number;
  limit?: number;
}

/** Exact status code from a raw query value; null outside 100–599 or invalid. */
export function parseStatusCode(value: unknown): number | null {
  if (typeof value !== "string" || !/^[1-5]\d{2}$/.test(value)) return null;
  return Number(value);
}

/** Newest first. */
export function recentEntries(db: Db, query: LogQuery = {}) {
  const conditions: (SQL | undefined)[] = [
    query.host ? eq(accessLogEntries.host, query.host) : undefined,
    query.beforeId ? lt(accessLogEntries.id, query.beforeId) : undefined,
    query.path
      ? sql`${accessLogEntries.path} like ${`%${escapeLike(query.path)}%`} escape '\\'`
      : undefined,
    sourceIpCondition(query.ip),
  ];
  if (query.statusClass) {
    const base = Number(query.statusClass[0]) * 100;
    conditions.push(
      gte(accessLogEntries.status, base),
      lt(accessLogEntries.status, base + 100),
    );
  }
  if (query.status !== undefined) {
    conditions.push(eq(accessLogEntries.status, query.status));
  }
  return db
    .select()
    .from(accessLogEntries)
    .where(and(...conditions))
    .orderBy(desc(accessLogEntries.id))
    .limit(query.limit ?? 100)
    .all();
}

/**
 * The source IP search as typed: lower case, trimmed, brackets dropped.
 * `null` when it is empty or contains anything an IP address cannot.
 */
export function sourceIpFilter(
  value: string | undefined,
): { ip: string; exact: boolean } | null {
  if (!value) return null;
  let ip = value.trim().toLowerCase();
  if (ip.startsWith("[") && ip.endsWith("]")) ip = ip.slice(1, -1);
  if (!/^[0-9a-f:.]{1,45}$/.test(ip)) return null;
  return { ip, exact: isIPv4(ip) || isIPv6(ip) };
}

function sourceIpCondition(value: string | undefined): SQL | undefined {
  const filter = sourceIpFilter(value);
  if (!filter) return undefined;
  return filter.exact
    ? eq(accessLogEntries.clientIp, filter.ip)
    : sql`${accessLogEntries.clientIp} like ${`%${filter.ip}%`}`;
}

/** Requests of one source IP to a host. */
export interface SourceIpRow {
  ip: string;
  requests: number;
}

/** The busiest source IPs of one host. */
export interface HostSourceIps {
  host: string;
  /** Requests of the host in the measured window, with or without IP. */
  requests: number;
  /** Most requests first, at most `limit`. */
  ips: SourceIpRow[];
  /** Requests logged without a source IP (e.g. stored before it was read). */
  unknown: number;
}

export interface SourceIpMetrics {
  /** The measured window (epoch ms): `from` up to `to` (now). */
  from: number;
  to: number;
  /** The window is shorter than the range: entries are kept 14 days. */
  clipped: boolean;
  /** Hosts with requests, most requests first. */
  hosts: HostSourceIps[];
}

/**
 * Top source IPs per host of the range, counted from stored access log
 * entries (kept 14 days, like `loadUpstreamMetrics`).
 */
export function loadSourceIpMetrics(
  db: Db,
  {
    range,
    host,
    limit = 5,
    now = new Date(),
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
  }: {
    range: Range;
    host?: string;
    /** IPs per host. */
    limit?: number;
    now?: Date;
    timeZone?: string;
  },
): SourceIpMetrics {
  const start = bucketsOf(range, now, timeZone)[0]!.start;
  const from = Math.max(start, now.getTime() - ENTRY_RETENTION_MS);
  const hostCondition = host
    ? sql` and ${trafficIpHourly.host} = ${host}`
    : sql``;
  const since = hourOf(from);
  const rows = db.all<{ host: string; ip: string; requests: number }>(
    sql`select host, ip, requests from (select ${trafficIpHourly.host} as host, ${trafficIpHourly.clientIp} as ip, sum(${trafficIpHourly.requests}) as requests, row_number() over (partition by ${trafficIpHourly.host}, ${trafficIpHourly.clientIp} = '' order by sum(${trafficIpHourly.requests}) desc, ${trafficIpHourly.clientIp}) as rank from ${trafficIpHourly} where ${trafficIpHourly.bucketStart} >= ${since}${hostCondition} group by ${trafficIpHourly.host}, ${trafficIpHourly.clientIp}) where ip = '' or rank <= ${limit}`,
  );
  const totals = db.all<{ host: string; requests: number }>(
    sql`select ${trafficIpHourly.host} as host, sum(${trafficIpHourly.requests}) as requests from ${trafficIpHourly} where ${trafficIpHourly.bucketStart} >= ${since}${hostCondition} group by ${trafficIpHourly.host}`,
  );
  const hosts = new Map<string, HostSourceIps>(
    totals.map((row) => [
      row.host,
      { host: row.host, requests: row.requests, ips: [], unknown: 0 },
    ]),
  );
  for (const row of rows) {
    const entry = hosts.get(row.host);
    if (!entry) continue;
    if (row.ip === "") entry.unknown += row.requests;
    else entry.ips.push({ ip: row.ip, requests: row.requests });
  }
  for (const entry of hosts.values()) {
    entry.ips.sort((a, b) => b.requests - a.requests || (a.ip < b.ip ? -1 : 1));
  }
  return {
    from,
    to: now.getTime(),
    clipped: from > start,
    hosts: [...hosts.values()].sort(
      (a, b) => b.requests - a.requests || a.host.localeCompare(b.host),
    ),
  };
}

/** Start of the UTC hour containing `ts`: the rollup bucket it falls into. */
function hourOf(ts: number): number {
  return Math.floor(ts / HOUR) * HOUR;
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

export function classOf(status: number): StatusClass | null {
  const digit = Math.floor(status / 100);
  return digit >= 2 && digit <= 5 ? (`${digit}xx` as StatusClass) : null;
}

/**
 * 24 h: the last 24 hours (current one included). 7/30 d: that many calendar
 * days in `timeZone`, today included; each day starts at its local midnight.
 */
function bucketsOf(
  range: Range,
  now: Date,
  timeZone: string,
): { start: number; label: string }[] {
  if (range === "24h") {
    const current = Math.floor(now.getTime() / HOUR) * HOUR;
    const hour = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      hourCycle: "h23",
    });
    return Array.from({ length: 24 }, (_, i) => {
      const start = current - (23 - i) * HOUR;
      return { start, label: hour.format(start) };
    });
  }
  const days = range === "7d" ? 7 : 30;
  const dateKey = new Intl.DateTimeFormat("en-CA", { timeZone });
  const buckets: { start: number; label: string }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const label = dateKey.format(now.getTime() - i * DAY);
    if (buckets.at(-1)?.label !== label) {
      buckets.push({ start: localMidnight(label, timeZone), label });
    }
  }
  return buckets;
}

/** Epoch ms of 00:00 of `date` (YYYY-MM-DD) in `timeZone`. */
function localMidnight(date: string, timeZone: string): number {
  const utc = Date.parse(`${date}T00:00:00Z`);
  // Offset of the zone at that moment, e.g. +2 h for Europe/Berlin in summer.
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(utc);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);
  const local = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
  );
  return utc - (local - utc);
}

function bucketIndex(
  points: { start: number }[],
  range: Range,
): (bucketStart: number) => number {
  if (range === "24h") {
    const first = points[0]!.start;
    return (start) => Math.floor((start - first) / HOUR);
  }
  return (start) => {
    for (let i = points.length - 1; i >= 0; i--) {
      if (start >= points[i]!.start) return i;
    }
    return -1;
  };
}
