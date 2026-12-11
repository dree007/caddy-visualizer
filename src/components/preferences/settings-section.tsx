import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A settings card: heading, one-line description and the control. The same
 * shell for every preference, in both designs (see `DesignSection`).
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
