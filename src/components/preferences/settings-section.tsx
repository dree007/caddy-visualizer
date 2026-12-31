"use client";

import type { ReactNode } from "react";

import { useDesign } from "@/components/design/design-provider";
import { cn } from "@/lib/utils";

/**
 * "Klassisch" settings section on the page grid: heading and description in
 * the name column, the content on the value axes next to it (below on
 * mobile). A heavy rule opens each section, like the other sheets.
 */
export function SheetSection({
  id,
  title,
  description,
  className,
  children,
}: {
  id: string;
  title: string;
  description?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={cn(
        "grid gap-y-3 border-t border-foreground pt-3 md:grid-cols-(--axes) md:gap-y-0",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-1 md:pr-6">
        <h2 id={`${id}-heading`} className="heading">
          {title}
        </h2>
        {description ? (
          <div className="text-sm text-muted-foreground">{description}</div>
        ) : null}
      </div>
      <div className="min-w-0 md:col-span-4">{children}</div>
    </section>
  );
}

/**
 * A settings card: heading, one-line description and the control. The same
 * shell for every preference; "Klassisch" shows it as a sheet section, the
 * other design keeps the card.
 */
export function SettingsSection({
  id,
  title,
  description,
  className,
  children,
}: {
  /** Prefix of the heading id, used for `aria-labelledby` of the control. */
  id: string;
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
}) {
  const { design } = useDesign();
  if (design === "classic") {
    return (
      <SheetSection
        id={id}
        title={title}
        description={description}
        className={className}
      >
        {children}
      </SheetSection>
    );
  }
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={cn("surface flex flex-col gap-4 p-5 md:p-7", className)}
    >
      <div className="flex flex-col gap-1">
        <h2 id={`${id}-heading`} className="heading">
          {title}
        </h2>
        {description ? (
          <p className="max-w-prose text-sm text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
