import {
  ArrowRight,
  FilePenLine,
  Lock,
  LockOpen,
  type LucideIcon,
  Pencil,
  Plus,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { Messages } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { formatDateTime } from "@/lib/format";
import { sha256Of } from "@/lib/sha256";
import { listCaddyfileSites } from "@/modules/caddy/caddyfile-sites";
import { parseSiteHostname } from "@/modules/caddy/hostname";
import { definesAccessLogSnippet } from "@/modules/caddy/main-caddyfile";
import { loadSitesOverview } from "@/modules/caddy/overview";
import { listRevisions } from "@/modules/caddy/revisions";
import { loadSyncStatus } from "@/modules/caddy/sync-status";
import { requireAccess } from "@/server/auth/session";
import { loadRunningSites, type OverviewSite } from "@/server/caddy/admin";
import {
  instanceLockFailure,
  isApplyRunning,
  isCaddyConfigured,
  readMainCaddyfile,
} from "@/server/caddy/engine";
import type { ApplyOutcome } from "@/server/caddy/site-form";
import { getDb } from "@/server/db";

import { CaddyfileAccessLog } from "@/app/(app)/config/caddyfile-access-log";
import { ConfigPreview } from "./config-preview";
import { FlashNotice } from "@/app/(app)/config/flash-notice";
import { RevisionHistory } from "@/app/(app)/config/revision-history";
import { type SiteListItem, SiteList } from "./site-list";
import { applySentence, type Tone } from "@/app/(app)/config/sync-labels";
import { describe } from "@/app/(app)/dashboard/running-sites";
import { SyncStatusPanel } from "@/app/(app)/config/sync-status-panel";

const HISTORY_LENGTH = 10;

export default async function ConfigPage({
  searchParams,
}: PageProps<"/config">) {
  await requireAccess();
  const { locale, t } = await getI18n();
  const c = t.config;
  const db = getDb();
  const configured = isCaddyConfigured();
  const main = configured ? await readMainCaddyfile().catch(() => null) : null;
  const [{ sites, preview }, sync] = await Promise.all([
    loadSitesOverview(db, {
      accessLog: main !== null && definesAccessLogSnippet(main),
    }),
    loadSyncStatus(db, {
      configured,
      applying: isApplyRunning(),
      lockFailure: configured ? (instanceLockFailure()?.reason ?? null) : null,
      readMain: main === null ? undefined : async () => main,
    }),
  ]);
  const revisions = configured ? listRevisions(db, HISTORY_LENGTH) : [];
  const notice = noticeOf(t, await searchParams);

  const items: SiteListItem[] = sites.map((site) => ({
    id: site.id,
    hostname: site.hostname,
    target:
      site.kind === "redirect"
        ? {
            kind: "redirect",
            url: site.redirectTarget ?? "",
            code: site.redirectCode ?? 0,
          }
        : {
            kind: "proxy",
            url: site.upstream ?? "",
            skipTlsVerify: site.upstreamSkipTlsVerify,
            headers: site.upstreamHeaders.length,
            upstreams:
              site.loadBalancing?.backends.filter((b) => b.enabled).length ?? 0,
          },
    tls: site.tls,
    basicAuth: site.basicAuthHash !== null,
    enabled: site.enabled,
    updatedAt: site.updatedAt.toISOString(),
    updatedLabel: formatDateTime(site.updatedAt, locale),
  }));
  const enabledCount = sites.filter((site) => site.enabled).length;
  const caddyfileSites = main === null ? [] : listCaddyfileSites(main);
  const running = configured ? await loadRunningSites() : null;
  const manual =
    running?.state === "ok"
      ? running.sites.filter(
          (site) => site.source.kind === "manual" && site.hosts.length > 0,
        )
      : null;
  const lineOf = (host: string) =>
    caddyfileSites.find((block) => block.addresses.map(hostOf).includes(host))
      ?.line ?? null;
  // Without Caddy the file still names its sites, just not where they lead.
  const manualRows: Omit<Parameters<typeof CaddyfileRow>[0], "t">[] = manual
    ? manual.map((site) => ({
        hosts: site.hosts,
        site,
        line: lineOf(site.hosts[0]),
      }))
    : caddyfileSites.map((block) => ({
        hosts: block.addresses,
        site: null,
        line: block.line,
      }));

  return (
    <div className="flex flex-col gap-10">
      {notice ? <FlashNotice message={notice.text} tone={notice.tone} /> : null}

      <SyncStatusPanel status={sync} locale={locale} t={t} />

      <section
        aria-labelledby="sources-heading"
        className="flex flex-col gap-4 border-t border-foreground pt-3"
      >
        <div className="grid gap-y-1 md:grid-cols-(--axes)">
          <h2 id="sources-heading" className="heading">
            {c.classic.heading}
          </h2>
          <p className="text-[0.8125rem] leading-5 text-muted-foreground md:col-span-4 md:leading-6">
            {c.classic.intro}
          </p>
        </div>

        <div className="border-t">
          <SourceRow
            title={c.classic.formCard.title}
            description={c.classic.formCard.text}
            meta={
              sites.length === 0
                ? c.classic.formCard.none
                : c.classic.formCard.count(sites.length, enabledCount)
            }
            href="/config/new"
            action={c.classic.formCard.action}
            actionIcon={Plus}
            primary
          />
          {items.length > 0 ? <SiteList sites={items} /> : null}
        </div>

        <div className={items.length > 0 ? "mt-2" : "border-t"}>
          <SourceRow
            title={c.classic.caddyfileCard.title}
            description={c.classic.caddyfileCard.text}
            meta={manual === null ? null : c.classic.siteCount(manual.length)}
            href="/config/caddyfile"
            action={c.classic.caddyfileCard.action}
            actionIcon={FilePenLine}
            disabled={!configured}
          />
          {manualRows.length > 0 ? (
            <ol className="divide-y border-y border-t-line-control">
              {manualRows.map((row, index) => (
                <CaddyfileRow
                  key={`${row.hosts.join()}-${index}`}
                  {...row}
                  t={t}
                />
              ))}
            </ol>
          ) : null}
        </div>
      </section>

      {items.length > 0 ? (
        <ConfigPreview preview={preview} sync={sync} locale={locale} t={t} />
      ) : null}

      {main !== null && caddyfileSites.length > 0 ? (
        <CaddyfileAccessLog
          sites={caddyfileSites}
          baseSha256={sha256Of(main)}
          snippetDefined={definesAccessLogSnippet(main)}
        />
      ) : null}

      <RevisionHistory
        revisions={revisions}
        active={sync.lastApplied}
        canApply={configured}
        locale={locale}
        t={t}
      />
    </div>
  );
}

/** Host of a Caddyfile site address, e.g. `http://a.example.lan:8080`. */
const hostOf = (address: string) =>
  address.replace(/^[a-z]+:\/\//i, "").replace(/:\d+$/, "");

/** A site of the Caddyfile on the columns of the form sites; its place in the file replaces the switch. */
function CaddyfileRow({
  hosts,
  site,
  line,
  t,
}: {
  hosts: string[];
  /** What Caddy runs; null while it cannot be read. */
  site: OverviewSite | null;
  line: number | null;
  t: Messages;
}) {
  const { list, routes } = t.config;
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-3 text-sm lg:min-h-10 lg:grid-cols-(--axes) lg:gap-0 lg:py-0">
      <p className="mono min-w-0 pr-3 [overflow-wrap:anywhere] max-lg:col-span-2 max-md:text-[0.9375rem] max-md:font-semibold">
        {hosts.join(", ")}
      </p>
      <div className="min-w-0 text-muted-foreground max-lg:col-span-2 lg:col-span-2 lg:py-2 lg:pr-6">
        {site?.targets.map((target, index) => (
          <p
            key={index}
            className={`[overflow-wrap:anywhere] ${target.kind === "proxy" ? "mono" : "text-[0.8125rem]"}`}
          >
            {target.kind === "proxy" ? (
              <>
                <ArrowRight
                  aria-hidden
                  className="mr-1.5 inline size-3.5 align-[-0.125em] lg:hidden"
                />
                {target.upstreams.join(", ")}
              </>
            ) : (
              describe(target, t)
            )}
          </p>
        ))}
        {site?.targets.length === 0 ? t.runningSites.noTarget : null}
      </div>
      <p className="flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground">
        {site ? (
          <>
            {site.https ? (
              <Lock aria-hidden className="size-3.5" />
            ) : (
              <LockOpen aria-hidden className="size-3.5" />
            )}
            {site.https ? t.runningSites.https : t.runningSites.http}
          </>
        ) : null}
      </p>
      <div className="flex items-center justify-between gap-2 text-[0.8125rem] text-muted-foreground">
        <span>
          {line === null ? routes.sourceCaddyfile : routes.line(line)}
        </span>
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="max-lg:-mr-2.5 max-md:size-11 lg:-mr-2 lg:w-8"
        >
          <Link
            href="/config/caddyfile"
            aria-label={list.editLabel(hosts[0])}
            title={list.edit}
          >
            <Pencil aria-hidden />
          </Link>
        </Button>
      </div>
    </li>
  );
}

const APPLY_STATES = new Set<ApplyOutcome["state"]>([
  "applied",
  "failed",
  "pending",
  "recovery-required",
  "not-configured",
]);

/**
 * Message after a redirect from the form: what was saved and what Caddy did
 * with it. Only for valid hostnames, so a crafted link cannot show arbitrary text.
 */
function noticeOf(
  t: Messages,
  params: Record<string, string | string[] | undefined>,
): { text: string; tone: Tone } | null {
  const { notice, site, apply } = params;
  if (notice !== "created" && notice !== "updated") return null;
  if (typeof site !== "string") return null;
  const hostname = parseSiteHostname(site);
  if (!hostname.ok) return null;
  const saved = t.config.notices[notice](hostname.value);
  if (typeof apply !== "string" || !APPLY_STATES.has(apply as never)) {
    return { text: saved, tone: "success" };
  }
  const outcome = applySentence(t, { state: apply as ApplyOutcome["state"] });
  return { text: `${saved} ${outcome.text}`, tone: outcome.tone };
}

function SourceRow({
  title,
  description,
  meta,
  href,
  action,
  actionIcon: ActionIcon,
  disabled = false,
  primary = false,
}: {
  title: string;
  description: string;
  meta: string | null;
  href: "/config/caddyfile" | "/config/new";
  action: string;
  actionIcon: LucideIcon;
  disabled?: boolean;
  /** The page's main action; one per page. */
  primary?: boolean;
}) {
  return (
    <div className="grid items-center gap-y-1 py-3 text-sm lg:min-h-14 lg:grid-cols-(--axes) lg:py-2">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-[0.8125rem] text-muted-foreground lg:col-span-2 lg:pr-4">
        {description}
      </p>
      <p>{meta}</p>
      {disabled ? null : (
        <Button
          asChild
          variant={primary ? "default" : "outline"}
          className="w-fit max-lg:mt-2 max-md:h-11 max-sm:w-full lg:w-full lg:px-2"
        >
          <Link href={href}>
            <ActionIcon aria-hidden data-icon="inline-start" />
            {action}
          </Link>
        </Button>
      )}
    </div>
  );
}
