"use client";

import { UserRound } from "lucide-react";
import Link from "next/link";

import { DesignMenuGroup } from "@/components/design/design-switcher";
import { AppearanceMenuGroup } from "@/components/preferences/appearance";
import { InstallAppMenuItem } from "@/components/preferences/install-app";
import { LanguageMenuGroup } from "@/components/preferences/language";
import { LogoutMenuItem, useLogout } from "@/components/preferences/logout";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { secondaryNavItems } from "@/config/navigation";
import { useI18n } from "@/i18n/client";

/** `username: null`: built-in login disabled, so no account and no logout. */
export function AccountMenu({ username }: { username: string | null }) {
  const { t } = useI18n();
  const { loggingOut, logout } = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          size="icon"
          aria-label={username ? t.account.menu(username) : t.account.settings}
          disabled={loggingOut}
          className="border-input pointer-coarse:size-11 schematic:size-10 schematic:rounded-full schematic:pointer-coarse:size-11 classic:max-md:size-11"
        >
          {loggingOut ? (
            <Spinner className="size-4" />
          ) : (
            <UserRound className="size-4" strokeWidth={1.5} />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-64">
        {username ? (
          <>
            <DropdownMenuLabel className="font-normal text-muted-foreground">
              {t.account.signedInAs}{" "}
              <span className="font-medium text-foreground">{username}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
          </>
        ) : null}
        {/* Secondary sections have no slot in the phone tab bar, so they live here on phones. */}
        {secondaryNavItems.map((item) => (
          <DropdownMenuItem key={item.href} asChild className="md:hidden">
            <Link href={item.href}>
              <item.icon /> {t.nav[item.key].label}
            </Link>
          </DropdownMenuItem>
        ))}
        <InstallAppMenuItem />
        <AppearanceMenuGroup />
        <LanguageMenuGroup />
        <DesignMenuGroup />
        {username ? (
          <>
            <DropdownMenuSeparator />
            <LogoutMenuItem pending={loggingOut} onSelect={logout} />
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
