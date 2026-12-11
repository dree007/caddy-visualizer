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
 * - "Klassisch": a floating pill bar on top (brand, sections from `md`, account)
 * - "Schaltplan": a flat white top bar (brand, underlined sections from `md`, account)
 * - phones: a floating tab bar at the bottom, secondary sections in the account menu
 */
export function AppShell({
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
  return (
    <InstallPromptProvider>
      <div className="min-h-dvh">
        <header className="frame-inset sticky top-0 z-30 pt-[calc(env(safe-area-inset-top)+0.75rem)] schematic:border-b schematic:border-border schematic:bg-card schematic:pb-3">
          <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 rounded-full bg-card/85 pr-2 pl-3 shadow-soft-md backdrop-blur-md md:pl-4 schematic:rounded-none schematic:bg-transparent schematic:shadow-none schematic:backdrop-blur-none schematic:md:gap-8">
            <Brand instanceLabel={instanceLabel} />
            <TopNav className="mx-auto hidden md:flex schematic:mx-0 schematic:-mb-3 schematic:self-stretch schematic:md:flex-1" />
            <div className="ml-auto md:ml-0">
              <AccountMenu username={username} />
            </div>
          </div>
        </header>

        {/* Bottom padding keeps content clear of the floating tab bar on phones. */}
        <main
          id="main"
          className="page-inset mx-auto w-full max-w-6xl pt-8 pb-[calc(7rem+env(safe-area-inset-bottom))] md:pt-12 md:pb-16 schematic:md:pt-8"
        >
          <PageHeader />
          {children}
        </main>

        <BottomNav className="nav-inset fixed bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-30 md:hidden" />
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
      className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-full pr-2 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card schematic:rounded-md"
    >
      <BrandMark />
      {/* Tablets show only the mark, so the section pills fit beside it; phones swap the name for the label. */}
      <span
        className={cn(
          "font-display text-[1.0625rem] font-light tracking-[-0.01em] whitespace-nowrap md:max-lg:hidden schematic:font-bold",
          instanceLabel && "max-sm:hidden",
        )}
      >
        {t.app.name}
      </span>
      {instanceLabel ? (
        <span className="max-w-28 truncate rounded-full border border-border/70 bg-background/60 px-2 py-1 text-[0.625rem] leading-none font-semibold tracking-wide text-muted-foreground sm:max-w-36 schematic:rounded-sm schematic:border-border schematic:bg-background">
          {instanceLabel}
        </span>
      ) : null}
    </Link>
  );
}
