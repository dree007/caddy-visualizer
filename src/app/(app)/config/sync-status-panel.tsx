import type { ReactNode } from "react";

import { type Locale, type Messages, translateCode } from "@/i18n";
import { formatDateTime } from "@/lib/format";
import type { SyncStatus } from "@/modules/caddy/sync-status";

import { SyncActions } from "./sync-actions";
import {
  SYNC_TONES,
  type Tone,
  TONE_BORDERS,
  TONE_CLASSES,
  TONE_ICONS,
} from "./sync-labels";

const TINT =
  "classic:before:absolute classic:before:-inset-y-px classic:before:-inset-x-3 classic:before:-z-10 classic:before:border-y classic:border-transparent";

/** A deviation colours the whole band, a synchronized Caddy keeps graphite rules. */
const CLASSIC_BANDS: Record<Tone, string> = {
  success: "classic:border-foreground",
  progress: "classic:border-foreground",
  neutral: "classic:border-foreground",
  warning: `classic:before:border-warning-ink classic:before:bg-warning-ink/10 ${TINT}`,
  error: `classic:before:border-destructive classic:before:bg-destructive/10 ${TINT}`,
};

/**
 * Desired state (stored configuration) vs. applied state (what Caddy was last
 * verified to run). Rendered from the database; it never contacts Caddy itself.
 */
export function SyncStatusPanel({
  status,
  locale,
  t,
}: {
  status: SyncStatus;
  locale: Locale;
  t: Messages;
}) {
  const d = t.config.syncDetail;
  const { state, latest, lastApplied } = status;
  const title = t.config.sync[state];
  const tone = SYNC_TONES[state];
  const Icon = TONE_ICONS[tone];
  const stored = (fallback: string) =>
    latest?.errorMessage ? translateCode(t, latest.errorMessage) : fallback;

  const appliedLine = lastApplied
    ? d.appliedLine(
        lastApplied.number,
        lastApplied.appliedAt
          ? formatDateTime(lastApplied.appliedAt, locale)
          : null,
      )
    : d.noneApplied;

  let detail: string;
  let actions: ReactNode = null;
  switch (state) {
    case "synced":
      detail = appliedLine;
      break;
    case "applying":
      detail = d.applying;
      break;
    case "checking":
      detail = d.checking(latest?.number ?? "?");
      actions = <SyncActions recheck />;
      break;
    case "recovery-required":
      detail = `${stored(d.unclear)} ${appliedLine}`;
      actions = <SyncActions recheck retry retryLabel={d.applyAgain} />;
      break;
    case "failed":
      detail = `${stored(d.notTaken)} ${appliedLine}`;
      actions = <SyncActions retry />;
      break;
    case "out-of-sync":
      detail = `${d.outOfSync} ${appliedLine}`;
      actions = <SyncActions retry retryLabel={d.applyNow} />;
      break;
    case "idle":
      detail = d.idle;
      break;
    case "other-instance":
      detail = d.otherInstance;
      break;
    case "lock-unavailable":
      detail = d.lockUnavailable;
      break;
    case "not-configured":
      detail = d.notConfigured;
      break;
  }

  // Only a deviation colours its title; "Schaltplan" colours just the icon.
  const ink =
    tone === "error" || tone === "warning"
      ? `${TONE_CLASSES[tone]} schematic:text-foreground`
      : "";

  return (
    <section
      aria-labelledby="sync-heading"
      aria-busy={tone === "progress" || undefined}
      className={`surface relative flex flex-col gap-1 py-3 schematic:gap-3 schematic:p-5 classic:isolate classic:border-y classic:py-4 ${TONE_BORDERS[tone]} ${CLASSIC_BANDS[tone]}`}
    >
      <div className="flex items-start schematic:gap-3">
        <Icon
          aria-hidden
          className={`absolute top-4.5 left-0 size-5 shrink-0 schematic:static schematic:mt-0.5 schematic:size-5 ${TONE_CLASSES[tone]} ${state === "applying" ? "animate-spin" : ""}`}
        />
        <div className="grid min-w-0 flex-1 gap-y-1 max-md:pl-7 md:grid-cols-(--axes) schematic:flex schematic:flex-initial schematic:flex-col schematic:max-md:pl-0">
          <h2
            id="sync-heading"
            className={`font-semibold md:pl-7 schematic:pl-0 schematic:text-base schematic:font-medium ${ink}`}
          >
            {title}
          </h2>
          <p className="text-sm text-muted-foreground md:col-span-4 classic:leading-6">
            {detail}
          </p>
        </div>
      </div>
      {actions ? (
        <div className="mt-2 max-md:pl-7 md:pl-[25%] schematic:mt-0 schematic:pl-0 schematic:sm:pl-8">
          {actions}
        </div>
      ) : null}
    </section>
  );
}
