import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import logo from "@/assets/logo.png";
import { InstallPromptProvider } from "@/components/preferences/install-app";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";

import { AccountMenu } from "./account-menu";
import { BottomNav, TopNav } from "./app-nav";
import { PageHeader } from "./page-title";

/**
 * Mobile-first application frame, styled per design (`data-design` on <html>):
 * - "Klassisch": a flat bar; its tabs start on the first axis of the page grid
 * - "Schaltplan": a flat white top bar (brand, underlined sections from `md`, account)
 * - phones: a tab bar at the bottom, secondary sections in the account menu
 */
export async function AppShell({
  username,
  instanceLabel,
  children,
}: {
  /** `null` with the built-in login disabled. */
  username: string | null;
  /** Optional environment identifier displayed in the top bar. */
  instanceLabel?: string;
  children: ReactNode;
}) {
  const { t } = await getI18n();
  return (
    <InstallPromptProvider>
      <div className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground classic:focus-visible:ring-2 classic:focus-visible:ring-ring classic:focus-visible:ring-offset-2 classic:focus-visible:ring-offset-background classic:focus-visible:outline-none"
        >
          {t.nav.skip}
        </a>
        <header className="frame-inset sticky top-0 z-30 border-b border-border bg-card pt-[env(safe-area-inset-top)] schematic:pt-[calc(env(safe-area-inset-top)+0.75rem)] schematic:pb-3">
          <div className="mx-auto flex h-14 w-full max-w-[69rem] items-center md:grid md:grid-cols-(--axes) schematic:max-w-6xl schematic:gap-3 schematic:pr-2 schematic:pl-3 schematic:md:flex schematic:md:gap-8 schematic:md:pl-4">
            <Brand instanceLabel={instanceLabel} />
            <TopNav className="col-span-3 hidden self-stretch md:block schematic:-mb-3 schematic:md:flex schematic:md:flex-1" />
            <div className="ml-auto schematic:md:ml-0">
              <AccountMenu username={username} />
            </div>
          </div>
        </header>

        {/* Bottom padding keeps content clear of the tab bar on phones. */}
        <main
          id="main"
          tabIndex={-1}
          className="page-inset mx-auto w-full max-w-6xl pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] outline-none md:pt-8 md:pb-16 schematic:pt-8 schematic:max-md:pb-[calc(7rem+env(safe-area-inset-bottom))]"
        >
          <PageHeader />
          {children}
        </main>

        <BottomNav className="nav-inset fixed bottom-0 z-30 md:hidden schematic:bottom-[calc(env(safe-area-inset-bottom)+0.75rem)]" />
      </div>
    </InstallPromptProvider>
  );
}

/**
 * The logo is the same file, size and position in every design: the header
 * keeps the geometry of `main` (same inset and height), only its look changes.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <Image
      src={logo}
      alt=""
      unoptimized
      loading="eager"
      className={cn("size-8 shrink-0", className)}
    />
  );
}

async function Brand({ instanceLabel }: { instanceLabel?: string }) {
  const { t } = await getI18n();
  return (
    <Link
      href="/dashboard"
      aria-label={t.app.brandHome}
      className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-sm pr-2 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card schematic:rounded-md"
    >
      <BrandMark />
      {/* Tablets show only the mark, so the section tabs fit beside it; phones swap the name for the label. */}
      <span
        className={cn(
          "font-display text-[0.9375rem] font-semibold whitespace-nowrap md:max-lg:hidden schematic:text-[1.0625rem] schematic:font-bold schematic:tracking-[-0.01em]",
          instanceLabel && "max-sm:hidden",
        )}
      >
        {t.app.name}
      </span>
      {instanceLabel ? (
        <span className="max-w-28 truncate rounded-sm border border-border bg-background px-2 py-1 text-[0.6875rem] leading-none font-semibold text-muted-foreground sm:max-w-36 schematic:text-[0.625rem] schematic:tracking-wide">
          {instanceLabel}
        </span>
      ) : null}
    </Link>
  );
}
