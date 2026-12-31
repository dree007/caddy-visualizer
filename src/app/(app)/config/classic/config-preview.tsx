import { ChevronDown, CircleAlert } from "lucide-react";

import { CaddyfileCode } from "@/components/caddyfile-code";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { type Locale, type Messages, translateCode } from "@/i18n";
import { formatDateTime } from "@/lib/format";
import type { SitesPreview } from "@/modules/caddy/overview";
import type { SyncStatus } from "@/modules/caddy/sync-status";

import { SYNC_TONES, TONE_CLASSES } from "@/app/(app)/config/sync-labels";

/**
 * Read-only view of `sites.caddy` exactly as the generator produces it, with
 * syntax highlighting (only colors; the text itself is never changed).
 */
export function ConfigPreview({
  preview,
  sync,
  locale,
  t,
}: {
  preview: SitesPreview;
  sync: SyncStatus;
  locale: Locale;
  t: Messages;
}) {
  const p = t.config.preview;
  const status = {
    title: t.config.sync[sync.state],
    tone: SYNC_TONES[sync.state],
  };
  return (
    // Open only when there is something to act on; otherwise reference material.
    <details className="group mt-6 border-y" open={!preview.ok}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 py-3 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
        <span className="grid min-w-0 flex-1 items-baseline md:-mr-7 md:grid-cols-(--axes)">
          <h2 className="heading">{p.heading}</h2>
          <span className="text-[0.8125rem] text-muted-foreground md:col-span-4 md:pr-10">
            {p.text}
          </span>
        </span>
        <ChevronDown
          aria-hidden
          className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="flex flex-col gap-3 pb-5">
        {preview.ok ? (
          <>
            <pre
              aria-label={p.ariaContent}
              tabIndex={0}
              className="code-well overflow-x-auto p-4 [tab-size:4] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:p-4 md:text-[0.8125rem]"
            >
              <code>
                <CaddyfileCode text={preview.generated.content} />
              </code>
            </pre>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span>{p.activeSites(preview.generated.hostnames.length)}</span>
              <span className="min-w-0 break-all">
                SHA-256{" "}
                <span className="font-mono">
                  {preview.generated.sha256.slice(0, 12)}
                </span>
              </span>
            </p>
            <dl className="grid gap-y-1 border-t pt-3 text-sm sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
              <dt className="text-muted-foreground">{p.currentStatus}</dt>
              <dd className={TONE_CLASSES[status.tone]}>{status.title}</dd>
              {sync.lastApplied ? (
                <>
                  <dt className="text-muted-foreground">{p.lastApplied}</dt>
                  <dd>
                    {p.revision(
                      sync.lastApplied.number,
                      sync.lastApplied.appliedAt
                        ? formatDateTime(sync.lastApplied.appliedAt, locale)
                        : null,
                    )}
                    {sync.lastApplied.configSha256 ===
                    preview.generated.sha256 ? (
                      p.matches
                    ) : (
                      <span className="text-muted-foreground">
                        {" "}
                        ({p.differs}, SHA-256{" "}
                        <span className="font-mono">
                          {sync.lastApplied.configSha256.slice(0, 12)}
                        </span>
                        )
                      </span>
                    )}
                  </dd>
                </>
              ) : null}
            </dl>
          </>
        ) : (
          <Alert variant="destructive">
            <CircleAlert aria-hidden />
            <AlertDescription>
              {translateCode(t, preview.message)}
            </AlertDescription>
          </Alert>
        )}
      </div>
    </details>
  );
}
