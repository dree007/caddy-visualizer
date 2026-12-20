"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

import { useNavigationPending } from "@/components/loading/navigation-pending";
import { useI18n } from "@/i18n/client";
import { RANGES, type Range } from "@/modules/access-log/queries";

/**
 * Range switch of the dashboard. The selected pill moves at once to the
 * clicked range; the server page commits the new data inside the surrounding
 * `<NavigationPending>`.
 */
export function DashboardRangeTabs({ range }: { range: Range }) {
  const { t } = useI18n();
  const { navigate, pendingHref } = useNavigationPending();
  const pendingRange = pendingHref
    ? new URLSearchParams(pendingHref.split("?")[1]).get("range")
    : null;
  const selected = (pendingRange as Range | null) ?? range;

  const onClick = (event: MouseEvent<HTMLAnchorElement>, next: Range) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(`/dashboard?range=${next}`);
  };

  return (
    <nav
      aria-label={t.metrics.range}
      className="surface-pressed flex gap-1 p-1"
    >
      {RANGES.map((r) => (
        <Link
          key={r}
          href={`/dashboard?range=${r}`}
          prefetch={false}
          onClick={(event) => onClick(event, r)}
          aria-current={r === selected ? "page" : undefined}
          className="inline-flex min-h-10 items-center rounded-md px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-card aria-[current=page]:font-semibold aria-[current=page]:text-foreground md:min-h-8"
        >
          {t.metrics.ranges[r]}
        </Link>
      ))}
    </nav>
  );
}
