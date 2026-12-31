"use client";

import { usePathname } from "next/navigation";

import { useDesign } from "@/components/design/design-provider";
import { findActiveNavItem } from "@/config/navigation";
import { useI18n } from "@/i18n/client";

/**
 * The section as the page's main heading: the title in the lead column
 * and a short intro on the first axis, for screen readers only on sub-pages.
 */
export function PageHeader() {
  const pathname = usePathname();
  const { t } = useI18n();
  const { design } = useDesign();
  const item = findActiveNavItem(pathname);
  if (!item) return <h1 className="sr-only">{t.app.name}</h1>;
  const texts = t.nav[item.key];

  // The "Schaltplan" dashboard leads with its own headline and range switch.
  if (item.key === "dashboard" && design === "schematic") {
    return <h1 className="sr-only">{texts.label}</h1>;
  }

  // Sub-pages bring their own back link and heading.
  if (pathname !== item.href) return <h1 className="sr-only">{texts.label}</h1>;
  return (
    <div className="mb-6 grid items-baseline gap-y-1 md:mb-8 md:grid-cols-(--axes) schematic:flex schematic:flex-col schematic:items-stretch schematic:gap-1.5">
      <h1 className="display">{texts.label}</h1>
      <p className="max-w-xl text-sm text-muted-foreground md:col-span-4 schematic:text-base">
        {texts.intro}
      </p>
    </div>
  );
}
