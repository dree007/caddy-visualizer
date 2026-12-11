"use client";

import { Languages } from "lucide-react";
import { useTransition } from "react";

import {
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/client";
import { LOCALES } from "@/i18n/locales";
import { setLocaleAction } from "@/server/i18n-actions";

import { ChoiceGroup } from "./choice-group";
import { SettingsSection } from "./settings-section";

/** The locale choice, shared by the account menu and the settings page. */
function useLanguage() {
  const { locale } = useI18n();
  const [, startTransition] = useTransition();
  const setLocale = (next: string) =>
    startTransition(() => setLocaleAction(next));
  return { locale, setLocale };
}

/** Language choice inside the account menu, next to design and appearance. */
export function LanguageMenuGroup() {
  const { t } = useI18n();
  const { locale, setLocale } = useLanguage();
  return (
    <>
      <DropdownMenuLabel className="text-xs text-muted-foreground">
        {t.account.language}
      </DropdownMenuLabel>
      <DropdownMenuRadioGroup value={locale} onValueChange={setLocale}>
        {LOCALES.map((option) => (
          <DropdownMenuRadioItem key={option} value={option} lang={option}>
            <Languages /> {t.languages[option]}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </>
  );
}

/** Language choice in Settings: the same state as in the account menu. */
export function LanguageSection() {
  const { t } = useI18n();
  const { locale, setLocale } = useLanguage();
  return (
    <SettingsSection
      id="language"
      title={t.settings.language.heading}
      description={t.settings.language.description}
    >
      <ChoiceGroup
        value={locale}
        onValueChange={setLocale}
        labelledBy="language-heading"
        options={LOCALES.map((option) => ({
          value: option,
          label: t.languages[option],
          // Read the endonym in its own language, like the account menu does.
          lang: option,
        }))}
      />
    </SettingsSection>
  );
}
