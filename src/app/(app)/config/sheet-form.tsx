"use client";

import type { ReactNode } from "react";

import { useDesign } from "@/components/design/design-provider";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

import { FieldError } from "./field-error";

/** "Klassisch" shows the site form as a sheet; the other design keeps its card. */
export function useSheet() {
  return useDesign().design === "classic";
}

/**
 * One row of the sheet form: the name column carries `head` (label and hint),
 * the value column starts on the first axis. Below 48rem the head sits above.
 */
export function SheetRow({
  head,
  children,
  className,
  hidden,
}: {
  head: ReactNode;
  children: ReactNode;
  className?: string;
  hidden?: boolean;
}) {
  return (
    <div
      hidden={hidden}
      className={cn(
        "grid gap-y-2 border-t py-3 md:grid-cols-(--axes) md:gap-y-0 md:py-4",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-1 md:pr-6">{head}</div>
      <div className="flex min-w-0 flex-col gap-3 md:col-span-4 md:max-w-[34rem]">
        {children}
      </div>
    </div>
  );
}

/** Label, control, error and hint, stacked (also used inside a row's value column). */
export function StackedField({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      <FieldError id={`${id}-error`} error={error} />
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">
        {hint}
      </p>
    </div>
  );
}

/** A text field: a sheet row in "Klassisch", stacked otherwise. */
export function Field(props: {
  id: string;
  label: string;
  hint: string;
  error: string | undefined;
  children: ReactNode;
}) {
  const sheet = useSheet();
  if (!sheet) return <StackedField {...props} />;
  return (
    <SheetRow
      head={
        <>
          <Label htmlFor={props.id}>{props.label}</Label>
          <p id={`${props.id}-hint`} className="text-xs text-muted-foreground">
            {props.hint}
          </p>
        </>
      }
    >
      {props.children}
      <FieldError id={`${props.id}-error`} error={props.error} />
    </SheetRow>
  );
}

/** Label, hint and a switch. */
export function SwitchRow({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  error?: string;
  children: ReactNode;
}) {
  const sheet = useSheet();
  if (sheet) {
    return (
      <SheetRow
        head={
          <>
            <Label htmlFor={id}>{label}</Label>
            <p id={`${id}-hint`} className="text-xs text-muted-foreground">
              {hint}
            </p>
          </>
        }
      >
        <div>{children}</div>
        <FieldError id={`${id}-error`} error={error} />
      </SheetRow>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-4 border-t pt-6">
        <div className="flex flex-col gap-1">
          <Label htmlFor={id}>{label}</Label>
          <p id={`${id}-hint`} className="text-xs text-muted-foreground">
            {hint}
          </p>
        </div>
        {children}
      </div>
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

/**
 * A titled group (list of rows, choices). `legacyClass` is the wrapper of the
 * other design; the sheet puts the title in the name column.
 */
export function GroupRow({
  head,
  legacyClass,
  hidden,
  children,
}: {
  head: ReactNode;
  legacyClass: string;
  hidden?: boolean;
  children: ReactNode;
}) {
  const sheet = useSheet();
  if (sheet) {
    return (
      <SheetRow head={head} hidden={hidden}>
        {children}
      </SheetRow>
    );
  }
  return (
    <div hidden={hidden} className={legacyClass}>
      <div className="flex flex-col gap-1">{head}</div>
      {children}
    </div>
  );
}
