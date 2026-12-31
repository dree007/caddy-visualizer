"use client";

import {
  ArrowRight,
  CornerUpRight,
  CircleAlert,
  KeyRound,
  ListPlus,
  Network,
  Lock,
  LockOpen,
  type LucideIcon,
  Pencil,
  ShieldOff,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useOptimistic, useState, useTransition } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import type { TlsMode } from "@/modules/caddy/tls";
import {
  deleteSiteAction,
  setSiteEnabledAction,
} from "@/server/caddy/site-actions";
import type { SiteActionResult } from "@/server/caddy/site-form";
import { type Messages, translateCode } from "@/i18n";
import { useI18n } from "@/i18n/client";

import {
  applySentence,
  type Tone,
  TONE_BORDERS,
  TONE_CLASSES,
  TONE_ICONS,
} from "@/app/(app)/config/sync-labels";

/** View model of a site; only what the list renders. */
export interface SiteListItem {
  id: string;
  hostname: string;
  /** Upstream of a proxy, or target and status code of a redirect. */
  target:
    | {
        kind: "proxy";
        url: string;
        skipTlsVerify: boolean;
        headers: number;
        /** Enabled upstreams with load balancing; 0 = a single upstream. */
        upstreams: number;
      }
    | { kind: "redirect"; url: string; code: number };
  tls: TlsMode;
  /** Protected by basic auth (never the credentials themselves). */
  basicAuth: boolean;
  enabled: boolean;
  /** ISO timestamp, for `<time dateTime>`. */
  updatedAt: string;
  /** Formatted on the server. */
  updatedLabel: string;
}

export type Feedback = { tone: Tone; text: string };

/**
 * One markup for all sizes: stacked rows on phones, denser rows on tablets and
 * a table on the axes of the page grid on desktops. Same data and actions everywhere.
 */
export function SiteList({ sites }: { sites: SiteListItem[] }) {
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const { t } = useI18n();
  const l = t.config.list;

  return (
    <div className="flex flex-col gap-3">
      <div aria-live="polite" aria-atomic>
        {feedback ? <FeedbackAlert feedback={feedback} /> : null}
      </div>

      <div className="border-b">
        <div
          aria-hidden
          className="label hidden border-b border-line-control py-1.5 lg:grid lg:grid-cols-(--axes)"
        >
          <span>{l.hostname}</span>
          <span className="flex justify-between pr-6 lg:col-span-2">
            <span>{l.target}</span>
            <span>{l.changed}</span>
          </span>
          <span>{l.tls}</span>
          <span>{l.status}</span>
        </div>
        <ul className="flex flex-col divide-y max-lg:border-t">
          {sites.map((site) => (
            <SiteRow key={site.id} site={site} onFeedback={setFeedback} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function SiteRow({
  site,
  onFeedback,
}: {
  site: SiteListItem;
  onFeedback: (feedback: Feedback) => void;
}) {
  const [enabled, setOptimisticEnabled] = useOptimistic(site.enabled);
  const [pending, startTransition] = useTransition();
  const switchId = `site-enabled-${site.id}`;
  const { t } = useI18n();
  const l = t.config.list;

  function toggle(next: boolean) {
    startTransition(async () => {
      setOptimisticEnabled(next);
      const result = await setSiteEnabledAction(site.id, next);
      onFeedback(feedbackFor(t, result, l.enabledNotice(site.hostname, next)));
    });
  }

  const notes: { icon?: LucideIcon; text: string }[] = [];
  if (site.target.kind === "redirect") {
    notes.push({ text: l.redirect(site.target.code) });
  } else {
    const { skipTlsVerify, upstreams, headers } = site.target;
    if (skipTlsVerify) notes.push({ icon: ShieldOff, text: l.skipTlsVerify });
    if (upstreams > 0) {
      notes.push({ icon: Network, text: l.loadBalanced(upstreams) });
    }
    if (headers > 0) notes.push({ icon: ListPlus, text: l.headers(headers) });
  }
  if (site.basicAuth) notes.push({ icon: KeyRound, text: l.basicAuth });

  const TlsIcon = site.tls === "off" ? LockOpen : Lock;

  return (
    <li
      data-enabled={enabled}
      aria-busy={pending || undefined}
      className={[
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-3 text-sm",
        "[grid-template-areas:'host_host'_'target_target'_'tls_tls'_'toggle_actions']",
        "md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-x-6 md:[grid-template-areas:'host_tls_toggle'_'target_target_actions']",
        "lg:grid-cols-(--axes) lg:gap-0 lg:py-0 lg:[grid-template-areas:'host_target_target_tls_toggle']",
      ].join(" ")}
    >
      <p
        className={`mono min-w-0 pr-3 [overflow-wrap:anywhere] [grid-area:host] max-md:text-[0.9375rem] max-md:font-semibold ${enabled ? "" : "text-muted-foreground"}`}
      >
        {site.hostname}
      </p>

      <div className="flex min-w-0 flex-col gap-x-4 gap-y-1 [grid-area:target] md:flex-row md:items-center md:justify-between lg:py-2 lg:pr-6">
        <div className="min-w-0">
          <p className="mono flex min-w-0 items-center gap-1.5 text-muted-foreground">
            {site.target.kind === "redirect" ? (
              <CornerUpRight aria-hidden className="size-3.5 shrink-0" />
            ) : (
              <ArrowRight aria-hidden className="size-3.5 shrink-0 lg:hidden" />
            )}
            <span className="sr-only">
              {site.target.kind === "redirect" ? l.redirectTo : l.upstream}
              :{" "}
            </span>
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {site.target.url}
            </span>
          </p>
          {notes.length > 0 ? (
            <ul className="flex flex-wrap gap-x-4 text-[0.8125rem] text-muted-foreground">
              {notes.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-1.5">
                  {Icon ? <Icon aria-hidden className="size-3.5" /> : null}
                  {text}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <p className="shrink-0 text-xs text-muted-foreground">
          <span className="lg:sr-only">{l.changed} </span>
          <time dateTime={site.updatedAt}>{site.updatedLabel}</time>
        </p>
      </div>

      <p className="flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground [grid-area:tls]">
        <TlsIcon aria-hidden className="size-3.5 shrink-0" />
        {t.config.tls[site.tls].short}
      </p>

      <div className="contents lg:flex lg:items-center lg:justify-between lg:[grid-area:toggle]">
        {/* The label makes the whole status area a ≥44px touch target. */}
        <label
          htmlFor={switchId}
          className="flex min-h-11 w-fit cursor-pointer items-center gap-2.5 text-[0.8125rem] [grid-area:toggle] lg:min-h-10"
        >
          <Switch
            id={switchId}
            checked={enabled}
            onCheckedChange={toggle}
            disabled={pending}
            aria-label={l.activeLabel(site.hostname)}
          />
          <span className="flex items-center gap-1.5">
            {pending ? <Spinner aria-hidden className="size-3" /> : null}
            <span className={enabled ? "" : "text-muted-foreground"}>
              {enabled ? l.active : l.inactive}
            </span>
          </span>
        </label>

        <div className="flex items-center justify-end max-lg:gap-1 max-lg:[grid-area:actions] lg:-mr-2">
          <Button asChild variant="outline" className="max-md:h-11 lg:hidden">
            <Link href={`/config/${site.id}/edit`}>
              <Pencil aria-hidden data-icon="inline-start" />
              {l.edit}
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="hidden lg:inline-flex lg:w-8"
          >
            <Link
              href={`/config/${site.id}/edit`}
              aria-label={l.editLabel(site.hostname)}
              title={l.edit}
            >
              <Pencil aria-hidden />
            </Link>
          </Button>
          <DeleteSiteDialog site={site} onFeedback={onFeedback} />
        </div>
      </div>
    </li>
  );
}

function DeleteSiteDialog({
  site,
  onFeedback,
}: {
  site: SiteListItem;
  onFeedback: (feedback: Feedback) => void;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const { t } = useI18n();
  const l = t.config.list;

  function confirmDelete() {
    setError(null);
    startTransition(async () => {
      const result = await deleteSiteAction(site.id);
      if (result.ok) {
        setOpen(false);
        onFeedback(feedbackFor(t, result, l.deletedNotice(site.hostname)));
      } else {
        setError(result.message);
      }
    });
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (pending) return;
        setOpen(next);
        setError(null);
      }}
    >
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-destructive max-lg:-mr-2.5 max-md:size-11 lg:w-8"
          aria-label={l.deleteLabel(site.hostname)}
          title={t.common.delete}
        >
          <Trash2 aria-hidden />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{l.deleteTitle}</AlertDialogTitle>
          <AlertDialogDescription>
            <span className="font-medium break-all text-foreground">
              {site.hostname}
            </span>{" "}
            {l.deleteText}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error ? (
          <Alert variant="destructive">
            <CircleAlert aria-hidden />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>
            {t.common.cancel}
          </AlertDialogCancel>
          {/* A plain button: the dialog must stay open while deleting. */}
          <Button
            className="border-destructive bg-destructive text-white hover:bg-destructive/90 dark:text-background"
            disabled={pending}
            onClick={confirmDelete}
          >
            {pending ? (
              <>
                <Spinner aria-hidden /> {t.common.deleting}
              </>
            ) : (
              t.common.delete
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/** What was saved, plus what Caddy did with it. */
export function feedbackFor(
  t: Messages,
  result: SiteActionResult,
  saved: string,
): Feedback {
  if (!result.ok) return { tone: "error", text: result.message };
  const apply = applySentence(t, result.apply);
  const detail =
    result.apply.state === "failed" && result.apply.message
      ? ` ${translateCode(t, result.apply.message)}`
      : "";
  return { tone: apply.tone, text: `${saved} ${apply.text}${detail}` };
}

export function FeedbackAlert({ feedback }: { feedback: Feedback }) {
  const Icon = TONE_ICONS[feedback.tone];
  return (
    <Alert
      role={feedback.tone === "error" ? "alert" : "status"}
      className={TONE_BORDERS[feedback.tone]}
    >
      <Icon aria-hidden className={TONE_CLASSES[feedback.tone]} />
      <AlertDescription className="text-foreground">
        {feedback.text}
      </AlertDescription>
    </Alert>
  );
}
