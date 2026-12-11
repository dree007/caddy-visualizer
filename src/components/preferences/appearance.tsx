"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import {
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/client";

import { ChoiceGroup } from "./choice-group";
import { SettingsSection } from "./settings-section";

const THEMES = ["system", "light", "dark"] as const;
type ThemeChoice = (typeof THEMES)[number];

const THEME_ICONS: Record<ThemeChoice, typeof Monitor> = {
  system: Monitor,
  light: Sun,
  dark: Moon,
};

/** `false` while hydrating, `true` afterwards: value changes only once. */
const subscribe = () => () => {};
function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

function useAppearanceTexts(): Record<
  ThemeChoice,
  { label: string; hint: string }
> {
  const { t } = useI18n();
  return {
    system: {
      label: t.account.system,
      hint: t.settings.appearance.systemHint,
    },
    light: { label: t.account.light, hint: t.settings.appearance.lightHint },
    dark: { label: t.account.dark, hint: t.settings.appearance.darkHint },
  };
}

/** Appearance choice inside the account menu, next to design and language. */
export function AppearanceMenuGroup() {
  const { t } = useI18n();
  const { theme, setTheme } = useTheme();
  const texts = useAppearanceTexts();
  return (
    <>
      <DropdownMenuLabel className="text-xs text-muted-foreground">
        {t.account.appearance}
      </DropdownMenuLabel>
      <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
        {THEMES.map((option) => {
          const Icon = THEME_ICONS[option];
          return (
            <DropdownMenuRadioItem key={option} value={option}>
              <Icon /> {texts[option].label}
            </DropdownMenuRadioItem>
          );
        })}
      </DropdownMenuRadioGroup>
    </>
  );
}

/** Appearance choice in Settings: the same state as in the account menu. */
export function AppearanceSection() {
  const { t } = useI18n();
  const { theme, setTheme } = useTheme();
  const texts = useAppearanceTexts();
  // next-themes only knows the stored choice in the browser. Rendering the
  // selection after mount avoids a hydration mismatch and keeps exactly one
  // option marked as checked.
  const mounted = useMounted();
  return (
    <SettingsSection
      id="appearance"
      title={t.settings.appearance.heading}
      description={t.settings.appearance.description}
    >
      <ChoiceGroup
        value={mounted ? theme : undefined}
        onValueChange={setTheme}
        labelledBy="appearance-heading"
        columns={3}
        options={THEMES.map((option) => ({
          value: option,
          ...texts[option],
        }))}
      />
    </SettingsSection>
  );
}
