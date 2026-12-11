"use client";

import { Palette } from "lucide-react";

import {
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { ChoiceGroup } from "@/components/preferences/choice-group";
import { useI18n } from "@/i18n/client";
import { DESIGNS, type Design } from "@/design";

import { useDesign } from "./design-provider";

function useDesignTexts(): Record<Design, { label: string; hint: string }> {
  const { t } = useI18n();
  return {
    classic: {
      label: t.settings.design.classic,
      hint: t.settings.design.classicHint,
    },
    schematic: {
      label: t.settings.design.schematic,
      hint: t.settings.design.schematicHint,
    },
  };
}

/** Design choice inside the account menu, next to appearance and language. */
export function DesignMenuGroup() {
  const { t } = useI18n();
  const { design, setDesign } = useDesign();
  const texts = useDesignTexts();
  return (
    <>
      <DropdownMenuLabel className="text-xs text-muted-foreground">
        {t.account.design}
      </DropdownMenuLabel>
      <DropdownMenuRadioGroup value={design} onValueChange={setDesign}>
        {DESIGNS.map((option) => (
          <DropdownMenuRadioItem key={option} value={option}>
            <Palette /> {texts[option].label}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </>
  );
}

/** Design choice in Settings: one card per design. */
export function DesignSwitcher({ labelledBy }: { labelledBy: string }) {
  const { design, setDesign } = useDesign();
  const texts = useDesignTexts();
  return (
    <ChoiceGroup
      value={design}
      onValueChange={setDesign}
      labelledBy={labelledBy}
      options={DESIGNS.map((option) => ({ value: option, ...texts[option] }))}
    />
  );
}
