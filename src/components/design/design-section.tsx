"use client";

import { SettingsSection } from "@/components/preferences/settings-section";
import { useI18n } from "@/i18n/client";

import { DesignSwitcher } from "./design-switcher";

/** The design choice as a Settings card; the same in both designs. */
export function DesignSection() {
  const { t } = useI18n();
  return (
    <SettingsSection
      id="design"
      title={t.settings.design.heading}
      description={t.settings.design.description}
    >
      <DesignSwitcher labelledBy="design-heading" />
    </SettingsSection>
  );
}
