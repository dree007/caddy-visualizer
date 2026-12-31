import { SheetSection } from "@/components/preferences/settings-section";
import { translateCode } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { formatCount, formatDateTime } from "@/lib/format";
import { loadIngestionStatus } from "@/server/access-log/queries";

export async function IngestionCard() {
  const [{ path, managedDir, storeClientIp, runtime, cursor }, { locale, t }] =
    await Promise.all([loadIngestionStatus(), getI18n()]);
  const g = t.settings.ingestion;
  const state = runtime?.state ?? "idle";
  return (
    <SheetSection
      id="ingestion"
      title={g.heading}
      description={
        <p className="font-mono text-xs [overflow-wrap:anywhere]">{path}</p>
      }
    >
      <div className="flex flex-col gap-3">
        <dl className="grid grid-cols-[fit-content(40%)_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-x-0">
          <dt className="text-muted-foreground">{g.status}</dt>
          <dd
            className={
              state === "error" ||
              state === "missing" ||
              state === "unreadable" ||
              state === "lock-unavailable"
                ? "[overflow-wrap:anywhere] text-destructive"
                : "[overflow-wrap:anywhere]"
            }
          >
            {g.states[state]}
            {runtime?.message ? ` · ${translateCode(t, runtime.message)}` : ""}
          </dd>
          {runtime?.lastRunAt ? (
            <>
              <dt className="text-muted-foreground">{g.lastRun}</dt>
              <dd className="[overflow-wrap:anywhere]">
                {formatDateTime(runtime.lastRunAt, locale)}
              </dd>
            </>
          ) : null}
          {cursor ? (
            <>
              <dt className="text-muted-foreground">{g.skipped}</dt>
              <dd className="[overflow-wrap:anywhere] tabular-nums">
                {formatCount(cursor.linesSkipped, locale)}
              </dd>
              <dt className="text-muted-foreground">{g.gaps}</dt>
              <dd className="[overflow-wrap:anywhere] tabular-nums">
                {formatCount(cursor.gaps, locale)}
              </dd>
            </>
          ) : null}
          {storeClientIp ? null : (
            <>
              <dt className="text-muted-foreground">{g.clientIp}</dt>
              <dd className="[overflow-wrap:anywhere]">{g.clientIpDisabled}</dd>
            </>
          )}
        </dl>
        {storeClientIp ? null : (
          <p className="text-sm text-muted-foreground">
            {g.clientIpDisabledHelp}
          </p>
        )}
        {state === "missing" ? (
          <p className="text-sm text-muted-foreground">{g.missingHelp}</p>
        ) : null}
        {state === "unreadable" ? (
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <p>{g.unreadableHelp}</p>
            <code className="code-well block px-4 py-3 [overflow-wrap:anywhere] text-foreground select-all">
              docker exec caddy chmod 644 {path}
            </code>
          </div>
        ) : null}
        {state === "lock-unavailable" ? (
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <p>{g.lockUnavailableHelp}</p>
            <code className="code-well block px-4 py-3 [overflow-wrap:anywhere] text-foreground select-all">
              {`docker exec caddy sh -c "mkdir -p ${managedDir} && chown -R 1000:1000 ${managedDir}"`}
            </code>
          </div>
        ) : null}
      </div>
    </SheetSection>
  );
}
