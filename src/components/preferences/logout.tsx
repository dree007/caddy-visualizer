"use client";

import { LogOut } from "lucide-react";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { useI18n } from "@/i18n/client";
import { logoutAction } from "@/server/auth/actions";

import { SettingsSection } from "./settings-section";

/** The logout action and its pending state, shared by menu and settings. */
export function useLogout() {
  const [loggingOut, startLogout] = useTransition();
  const logout = () => startLogout(() => logoutAction());
  return { loggingOut, logout };
}

/** Logout inside the account menu; the menu owns the pending state. */
export function LogoutMenuItem({
  pending,
  onSelect,
}: {
  pending: boolean;
  onSelect: () => void;
}) {
  const { t } = useI18n();
  return (
    <DropdownMenuItem disabled={pending} onSelect={onSelect}>
      <LogOut /> {t.account.logout}
    </DropdownMenuItem>
  );
}

/** Logout in Settings, with the same action and pending state as the menu. */
export function LogoutSection() {
  const { t } = useI18n();
  const { loggingOut, logout } = useLogout();
  return (
    <SettingsSection
      id="session"
      title={t.settings.session.heading}
      description={t.settings.session.description}
    >
      <div>
        <Button variant="outline" onClick={logout} disabled={loggingOut}>
          {loggingOut ? <Spinner className="size-4" /> : <LogOut />}
          {t.account.logout}
        </Button>
      </div>
    </SettingsSection>
  );
}
