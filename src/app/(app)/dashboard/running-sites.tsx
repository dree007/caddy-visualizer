import { ExternalLink, KeyRound, Lock, LockOpen, Pencil } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { SiteTarget } from "@/modules/caddy/site-inventory";
import type { Messages } from "@/i18n";
import { getI18n } from "@/i18n/server";
import type { OverviewSite } from "@/server/caddy/admin";

/** Sites Caddy runs right now, one row each: host, where it goes, source, edit. */
export async function RunningSites({ sites }: { sites: OverviewSite[] }) {
  const { t } = await getI18n();
  const r = t.runningSites;
  return (
    <ul className="surface divide-y">
      {sites.map((site, index) => (
        <li
          key={`${site.listen.join()}-${site.hosts.join()}-${index}`}
          className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-2.5 pr-2 pl-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(6rem,auto)_auto] md:py-1.5 md:pr-3 md:pl-5"
        >
          <div className="flex min-w-0 items-start gap-2.5">
            <span
              className="flex h-11 shrink-0 items-center text-muted-foreground md:h-9"
              title={site.https ? r.https : r.http}
            >
              {site.https ? (
                <Lock aria-label={r.https} className="size-4" />
              ) : (
                <LockOpen aria-label={r.http} className="size-4" />
              )}
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              {site.hosts.length === 0 ? (
                <span className="mono flex min-h-11 items-center font-medium md:min-h-9">
                  {site.listen.join(", ")}
                </span>
              ) : (
                site.hosts.map((host) => (
                  <HostLink key={host} host={host} https={site.https} />
                ))
              )}
            </div>
          </div>

          <ul className="flex min-w-0 flex-col gap-0.5 pl-6.5 text-sm text-muted-foreground max-md:row-start-2 md:pl-0">
            {site.targets.length === 0 ? (
              <li>{r.noTarget}</li>
            ) : (
              site.targets.map((target, i) => (
                <li key={i} className="min-w-0 [overflow-wrap:anywhere]">
                  {/* Addresses move to the next line whole, not at a hyphen. */}
                  {describe(target, t)
                    .split(/(?<= )/)
                    .map((word, w) => (
                      <span
                        key={w}
                        className="inline-block max-w-full whitespace-pre-wrap"
                      >
                        {word}
                      </span>
                    ))}
                </li>
              ))
            )}
          </ul>

          <div className="flex flex-wrap justify-end gap-1.5 self-start max-md:row-start-2 max-md:pr-2 md:self-center">
            <Badge variant="outline">
              {site.source.kind === "form" ? r.form : r.manual}
            </Badge>
            {site.auth ? (
              <Badge variant="secondary">
                <KeyRound aria-hidden data-icon="inline-start" />
                {r.login}
              </Badge>
            ) : null}
          </div>
          <EditLink site={site} label={r.edit(site.hosts[0] ?? "Site")} />
        </li>
      ))}
    </ul>
  );
}

function HostLink({ host, https }: { host: string; https: boolean }) {
  if (host.includes("*")) {
    return (
      <span className="mono flex min-h-11 items-center font-medium [overflow-wrap:anywhere] md:min-h-9">
        {host}
      </span>
    );
  }
  return (
    <a
      href={`${https ? "https" : "http"}://${host}`}
      target="_blank"
      rel="noreferrer"
      className="mono inline-flex min-h-11 w-fit items-center gap-1.5 font-medium [overflow-wrap:anywhere] underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none md:min-h-9"
    >
      {host}
      <ExternalLink
        aria-hidden
        className="size-3 shrink-0 text-muted-foreground"
      />
    </a>
  );
}

function EditLink({ site, label }: { site: OverviewSite; label: string }) {
  const href =
    site.source.kind === "form"
      ? (`/config/${site.source.siteId}/edit` as const)
      : ("/config/caddyfile" as const);
  return (
    <Link
      href={href}
      aria-label={label}
      className="grid size-11 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none max-md:col-start-2 max-md:row-start-1 md:size-9"
    >
      <Pencil aria-hidden className="size-4" />
    </Link>
  );
}

export function describe(target: SiteTarget, t: Messages): string {
  const r = t.runningSites;
  switch (target.kind) {
    case "proxy":
      return r.proxy(target.upstreams.join(", "));
    case "files":
      return r.files(target.root);
    case "redirect":
      return r.redirect(target.status, target.location);
    case "respond":
      return r.respond(target.status);
  }
}
