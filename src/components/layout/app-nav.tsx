"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  isNavItemActive,
  navItems,
  primaryNavItems,
} from "@/config/navigation";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

/**
 * Top bar sections from `md` upwards: text tabs, underlined ("Klassisch")
 * or underlined links ("Schaltplan").
 */
export function TopNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <nav aria-label={t.nav.main} className={className}>
      <ul className="flex h-full items-stretch gap-5 lg:gap-7 schematic:gap-0.5">
        {navItems.map((item) => {
          const active = isNavItemActive(item, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                title={
                  item.placement === "secondary"
                    ? t.nav[item.key].label
                    : undefined
                }
                className={cn(
                  "flex h-full items-center gap-2 border-y-2 border-transparent text-sm whitespace-nowrap text-muted-foreground transition-colors duration-200",
                  "outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                  "schematic:min-h-16 schematic:border-t-0 schematic:border-b-[3px] schematic:px-3 schematic:font-medium schematic:hover:text-violet-ink schematic:focus-visible:ring-inset",
                  active &&
                    "border-b-foreground font-semibold text-foreground schematic:border-violet schematic:font-semibold",
                )}
              >
                <item.icon
                  className={cn(
                    "size-4 shrink-0 schematic:block",
                    // Text tabs; only the shortened secondary tab needs its icon.
                    item.placement === "secondary" ? "lg:hidden" : "hidden",
                  )}
                  strokeWidth={1.5}
                  aria-hidden
                />
                {/* Below `lg`, secondary sections show only their icon so all fit. */}
                <span
                  className={
                    item.placement === "secondary" ? "sr-only" : "lg:hidden"
                  }
                >
                  {t.nav[item.key].short}
                </span>
                <span className="hidden lg:inline">
                  {t.nav[item.key].label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Tab bar for phones: flat and edge to edge, floating in "Schaltplan" (primary sections only). */
export function BottomNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <nav
      aria-label={t.nav.main}
      className={cn(
        "border-t border-line-control bg-card pb-[env(safe-area-inset-bottom)] schematic:rounded-xl schematic:border schematic:border-border schematic:p-1.5 schematic:shadow-soft-lg",
        className,
      )}
    >
      <ul className="grid grid-cols-5 schematic:gap-1">
        {primaryNavItems.map((item) => {
          const active = isNavItemActive(item, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-14 flex-col items-center justify-center gap-0.5 border-t-2 border-transparent text-[0.6875rem] schematic:rounded-lg schematic:border-t-0 schematic:font-medium",
                  "text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                  active &&
                    "border-foreground font-semibold text-foreground schematic:bg-stone schematic:font-semibold schematic:text-violet-ink",
                )}
              >
                <item.icon
                  className="size-5"
                  strokeWidth={active ? 1.75 : 1.5}
                  aria-hidden
                />
                <span className="max-w-full truncate px-0.5">
                  {t.nav[item.key].short}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
