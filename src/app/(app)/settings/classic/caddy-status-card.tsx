import { CircleAlert, CircleCheck, CircleDashed } from "lucide-react";

import { SheetSection } from "@/components/preferences/settings-section";
import { translateCode } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { formatDateTime } from "@/lib/format";
import { lastAppliedRevision } from "@/modules/caddy/revisions";
import { checkCaddyRuntime } from "@/server/caddy/admin";
import { getDb } from "@/server/db";

/**
 * Live status of the Caddy connection (one read-only `GET /config/` on the
 * server). The Caddy version is not shown: the admin API has no endpoint for
 * it, and the image tag is no reliable source.
 */
export async function CaddyStatusCard() {
  const [runtime, { locale, t }] = await Promise.all([
    checkCaddyRuntime(),
    getI18n(),
  ]);
  const c = t.settings.caddy;
  const applied = lastAppliedRevision(getDb());

  const connection =
    runtime.state === "connected"
      ? {
          icon: CircleCheck,
          tone: "text-good-ink",
          text: c.connected,
        }
      : runtime.state === "unreachable"
        ? {
            icon: CircleAlert,
            tone: "text-destructive",
            text: translateCode(t, runtime.message),
          }
        : {
            icon: CircleDashed,
            tone: "text-muted-foreground",
            text: c.notConfigured,
          };
  const Icon = connection.icon;

  let running: string | null = null;
  if (runtime.state === "connected" && runtime.matchesLastApplied !== null) {
    const number = runtime.lastApplied?.number ?? 0;
    running = runtime.matchesLastApplied
      ? c.matches(number)
      : c.differs(number);
  }

  return (
    <SheetSection id="caddy-status" title={c.heading}>
      <dl className="grid grid-cols-[fit-content(40%)_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-x-0">
        <dt className="text-muted-foreground">{c.connection}</dt>
        <dd
          className={`flex items-start gap-1.5 [overflow-wrap:anywhere] ${connection.tone}`}
        >
          <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
          {connection.text}
        </dd>
        <dt className="text-muted-foreground">{c.lastSync}</dt>
        <dd className="[overflow-wrap:anywhere]">
          {applied?.appliedAt
            ? formatDateTime(applied.appliedAt, locale)
            : t.common.none}
        </dd>
        <dt className="text-muted-foreground">{c.lastRevision}</dt>
        <dd className="[overflow-wrap:anywhere]">
          {applied ? `#${applied.number}` : "–"}
        </dd>
        {running ? (
          <>
            <dt className="text-muted-foreground">{c.running}</dt>
            <dd className="[overflow-wrap:anywhere]">{running}</dd>
          </>
        ) : null}
      </dl>
    </SheetSection>
  );
}
