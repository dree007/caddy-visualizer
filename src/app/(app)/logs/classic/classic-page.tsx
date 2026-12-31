import { CircleX, ScrollText, TriangleAlert } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { Fit, longestOf } from "@/components/classic/fit";
import { Button } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";
import { formatBytes, formatLogTime, formatMs } from "@/lib/format";
import { normalizeHost } from "@/modules/access-log/parser";
import {
  parseStatusCode,
  STATUS_CLASSES,
  type StatusClass,
} from "@/modules/access-log/queries";
import { loadLogEntries } from "@/server/access-log/queries";

const PAGE_SIZE = 100;

/** Only 4xx and 5xx carry colour (and an icon); the rest is graphite or grey. */
const STATUS_TONE: Record<StatusClass, string> = {
  "2xx": "",
  "3xx": "text-muted-foreground",
  "4xx": "font-semibold text-warning-ink",
  "5xx": "font-semibold text-critical-ink",
};

const LABEL = "text-[0.8125rem] leading-4 text-muted-foreground";
const FIELD = "field h-11 w-full px-3 lg:h-10";

export default async function LogsPage({ searchParams }: PageProps<"/logs">) {
  const params = await searchParams;
  const { locale, t } = await getI18n();
  const l = t.logs;
  const host =
    typeof params.host === "string" ? normalizeHost(params.host) : null;
  const statusClass = STATUS_CLASSES.find((c) => c === params.status);
  const code = parseStatusCode(params.code);
  const path = typeof params.path === "string" ? params.path.slice(0, 200) : "";
  const ipParam =
    typeof params.ip === "string" ? params.ip.trim().slice(0, 64) : "";
  const before = Number(params.before);
  const { entries, hosts, storeClientIp } = await loadLogEntries({
    host: host ?? undefined,
    statusClass,
    status: code ?? undefined,
    path: path || undefined,
    ip: ipParam || undefined,
    beforeId: Number.isInteger(before) && before > 0 ? before : undefined,
    limit: PAGE_SIZE,
  });
  // STORE_CLIENT_IP=false: no IP column or field; an `ip` URL param is ignored.
  const showIp = storeClientIp !== false;
  const ip = showIp ? ipParam : "";

  const filtered = Boolean(host || statusClass || code !== null || path || ip);
  const older =
    entries.length === PAGE_SIZE
      ? {
          ...(host ? { host } : {}),
          ...(statusClass ? { status: statusClass } : {}),
          ...(code !== null ? { code: String(code) } : {}),
          ...(path ? { path } : {}),
          ...(ip ? { ip } : {}),
          before: String(entries.at(-1)!.id),
        }
      : null;

  const sizes = {
    duration: longestOf(entries.map((e) => formatMs(e.durationMs, locale))),
    bytes: longestOf(entries.map((e) => formatBytes(e.bytes, locale))),
  };
  // One request per row: host on the first axis, the path from the first grid
  // line on, the figures share what is left. Widths in rem keep the figures
  // together; the path takes the rest.
  const figures: [string, string][] = [
    [l.status, "w-[4.25rem]"],
    [l.time, "w-32"],
    ...(showIp ? ([[l.sourceIp, "w-34"]] as [string, string][]) : []),
    [l.duration, "w-[4.25rem]"],
    [l.size, "w-[4.25rem]"],
  ];

  return (
    <div className="flex flex-col gap-1 lg:gap-10">
      <form
        method="get"
        className="grid grid-cols-6 gap-x-3 gap-y-1 border-t border-foreground pt-2 lg:grid-cols-(--axes) lg:items-end lg:gap-x-0 lg:gap-y-3 lg:pt-3"
        aria-label={l.filter}
      >
        <label className="col-span-3 flex min-w-0 flex-col gap-px lg:col-span-1 lg:pr-3">
          <span className={LABEL}>{l.host}</span>
          <select name="host" defaultValue={host ?? ""} className={FIELD}>
            <option value="">{l.all}</option>
            {hosts.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </label>
        <label className="col-span-3 flex min-w-0 flex-col gap-px lg:col-span-1 lg:pr-3">
          <span className={LABEL}>{l.status}</span>
          <select
            name="status"
            defaultValue={statusClass ?? ""}
            className={FIELD}
          >
            <option value="">{l.all}</option>
            {STATUS_CLASSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="col-span-2 flex min-w-0 flex-col gap-px lg:col-span-1 lg:pr-3">
          <span className={LABEL}>{l.code}</span>
          <input
            type="number"
            name="code"
            inputMode="numeric"
            min={100}
            max={599}
            step={1}
            placeholder={l.codePlaceholder}
            defaultValue={code ?? ""}
            className={FIELD}
          />
        </label>
        <label
          className={`col-span-4 flex min-w-0 flex-col gap-px ${showIp ? "lg:col-span-1 lg:pr-3" : "lg:col-span-2"}`}
        >
          <span className={LABEL}>{l.pathContains}</span>
          <input
            name="path"
            defaultValue={path}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className={FIELD}
          />
        </label>
        {showIp ? (
          <label className="col-span-4 flex min-w-0 flex-col gap-px lg:col-span-1">
            <span className={LABEL}>{l.sourceIp}</span>
            <input
              name="ip"
              defaultValue={ip}
              placeholder={l.sourceIpPlaceholder}
              title={l.sourceIpHint}
              inputMode="text"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              className={`${FIELD} mono`}
            />
          </label>
        ) : null}
        <div
          className={`flex items-center gap-1 self-end ${showIp && !filtered ? "col-span-2" : "col-span-6"} lg:col-span-4 lg:col-start-2`}
        >
          <Button
            type="submit"
            variant="outline"
            className={`h-11 lg:h-10 lg:w-auto ${filtered ? "px-5" : "w-full"}`}
          >
            {l.apply}
          </Button>
          {filtered ? (
            <Link
              href="/logs"
              className="inline-flex h-11 shrink-0 items-center rounded-sm px-2 text-sm whitespace-nowrap text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:h-10"
            >
              {l.reset}
            </Link>
          ) : null}
        </div>
      </form>

      {entries.length === 0 ? (
        <EmptyState
          icon={ScrollText}
          title={filtered ? l.noMatchTitle : l.emptyTitle}
          description={filtered ? l.noMatchText : l.emptyText}
        />
      ) : (
        <div className="flex flex-col gap-3 border-t border-foreground pt-1 lg:pt-3">
          <table className="w-full text-left text-sm max-lg:block lg:table-fixed">
            <colgroup className="max-lg:hidden">
              <col className="w-1/4" />
              <col />
              {figures.map(([h, w]) => (
                <col key={h} className={w} />
              ))}
            </colgroup>
            <thead className="text-[0.8125rem] text-muted-foreground max-lg:sr-only">
              <tr className="border-b border-line-control">
                <th className="py-1.5 pr-3 font-normal">{l.host}</th>
                <th className="py-1.5 pr-3 font-normal">{l.request}</th>
                {figures.map(([h]) => (
                  <th key={h} className="py-1.5 pr-3 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="tabular-nums max-lg:block max-lg:[&_.fit]:block max-lg:[&_.fit]:before:hidden">
              {entries.map((entry) => {
                const statusClass =
                  `${Math.floor(entry.status / 100)}xx` as StatusClass;
                const cell = "py-1.5 pr-3 align-top max-lg:p-0 max-lg:text-xs";
                return (
                  <tr
                    key={entry.id}
                    className="border-b max-lg:flex max-lg:flex-wrap max-lg:items-baseline max-lg:gap-x-3 max-lg:gap-y-1 max-lg:py-3"
                  >
                    <td
                      className={`${cell} mono [overflow-wrap:anywhere] max-lg:order-2 max-lg:min-w-0 max-lg:flex-1`}
                    >
                      {entry.host}
                    </td>
                    <td
                      className={`${cell} mono [overflow-wrap:anywhere] max-lg:order-3 max-lg:basis-full`}
                    >
                      <span className="text-muted-foreground">
                        {entry.method}
                      </span>{" "}
                      {entry.path}
                    </td>
                    <td
                      className={`py-1.5 pr-3 align-top max-lg:order-1 max-lg:min-w-14 max-lg:p-0 ${STATUS_TONE[statusClass] ?? ""}`}
                    >
                      <span className="flex h-5 items-baseline gap-1.5">
                        {statusClass === "5xx" ? (
                          <CircleX
                            aria-hidden
                            className="size-3.5 self-center"
                          />
                        ) : statusClass === "4xx" ? (
                          <TriangleAlert
                            aria-hidden
                            className="size-3.5 self-center"
                          />
                        ) : null}
                        {entry.status}
                      </span>
                    </td>
                    <td
                      className={`${cell} whitespace-nowrap text-muted-foreground max-lg:order-4`}
                    >
                      <time dateTime={new Date(entry.ts).toISOString()}>
                        {formatLogTime(entry.ts, locale)}
                      </time>
                    </td>
                    {showIp ? (
                      <td
                        className={`${cell} mono [overflow-wrap:anywhere] text-muted-foreground max-lg:order-5`}
                      >
                        {entry.clientIp ?? l.sourceIpUnknown}
                      </td>
                    ) : null}
                    <td className={`${cell} max-lg:order-6`}>
                      <Fit
                        value={formatMs(entry.durationMs, locale)}
                        longest={sizes.duration}
                      />
                    </td>
                    <td
                      className={`${cell} text-muted-foreground max-lg:order-7`}
                    >
                      <Fit
                        value={formatBytes(entry.bytes, locale)}
                        longest={sizes.bytes}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {older ? (
            <Link
              href={{ pathname: "/logs", query: older }}
              className="inline-flex min-h-11 w-fit items-center rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:min-h-9"
            >
              {l.older}
            </Link>
          ) : null}
        </div>
      )}
    </div>
  );
}
