"use client";

import { Smartphone } from "lucide-react";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { Button } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/client";

import { SettingsSection } from "./settings-section";

/** Not part of lib.dom: Chromium fires this before offering its install UI. */
export interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

/** iPadOS reports a desktop Mac user agent, but has a touch screen. */
function isIos(): boolean {
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

/**
 * Keeps the browser's install offer until the app asks for it. The event fires
 * once, shortly after page load, so the listener has to live in an always
 * mounted component: `InstallPromptProvider` in the app shell.
 */
function useInstallPrompt(): InstallPromptEvent | null {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(
    null,
  );

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  return promptEvent;
}

export interface InstallOffer {
  /** The browser's own steps, once the prompt is gone or was never offered. */
  hint: string | null;
  /** Shows the prompt if it is still available; `true` means: steps only. */
  offer: () => boolean;
}

const InstallOfferContext = createContext<InstallOffer | null>(null);

/**
 * One install offer for the whole app. The event arrives once and a prompt can
 * only be shown once, so the account menu and the settings page must share the
 * event and whether it was already used. Lives in the always-mounted app shell,
 * above both entry points and across client-side navigation.
 */
export function InstallPromptProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const promptEvent = useInstallPrompt();
  const [used, setUsed] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  const offer = (): boolean => {
    const steps = isIos() ? t.account.installIos : t.account.installManual;
    if (promptEvent && !used) {
      // A prompt can only be shown once; afterwards the browser owns it.
      setUsed(true);
      setHint(null);
      void promptEvent.prompt().catch(() => {
        // The browser may refuse a consumed prompt: fall back to the steps.
        setHint(steps);
      });
      return false;
    }
    setHint(steps);
    return true;
  };

  return (
    <InstallOfferContext.Provider value={{ hint, offer }}>
      {children}
    </InstallOfferContext.Provider>
  );
}

/** Falls back to "no prompt, no hint" outside the provider (component tests). */
function useInstallOffer(): InstallOffer {
  return useContext(InstallOfferContext) ?? { hint: null, offer: () => false };
}

/**
 * "Install as app": the only way to get rid of the browser's own bars is to
 * launch the installed app, which runs standalone (see `manifest.ts`). The
 * entry is hidden by CSS inside an installed window (`standalone:` variant).
 */
export function InstallAppMenuItem() {
  const { t } = useI18n();
  const { hint, offer } = useInstallOffer();

  return (
    <>
      <DropdownMenuItem
        className="standalone:hidden"
        onSelect={(event) => {
          // Keep the menu open, otherwise the instructions vanish with it.
          if (offer()) event.preventDefault();
        }}
      >
        <Smartphone /> {t.account.install}
      </DropdownMenuItem>
      {hint ? (
        <div
          role="status"
          className="px-2 pb-2 text-xs leading-relaxed text-muted-foreground standalone:hidden"
        >
          {hint}
        </div>
      ) : null}
    </>
  );
}

/** The same install offer as a settings card. */
export function InstallAppSection() {
  const { t } = useI18n();
  const { hint, offer } = useInstallOffer();

  return (
    <SettingsSection
      id="install"
      title={t.settings.install.heading}
      description={t.settings.install.description}
      className="standalone:hidden"
    >
      <div className="flex flex-col items-start gap-3">
        <Button variant="outline" onClick={() => offer()}>
          <Smartphone /> {t.account.install}
        </Button>
        {hint ? (
          <p
            role="status"
            className="max-w-prose text-sm text-muted-foreground"
          >
            {hint}
          </p>
        ) : null}
      </div>
    </SettingsSection>
  );
}
