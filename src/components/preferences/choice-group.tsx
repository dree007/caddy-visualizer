"use client";

import { RadioGroup } from "radix-ui";

import { cn } from "@/lib/utils";

export interface ChoiceOption {
  value: string;
  label: string;
  hint?: string;
  /** Language of the label, when it differs from the interface language. */
  lang?: string;
}

/**
 * One radio card per option. Settings uses the same control for design,
 * appearance and language, so the three read alike.
 */
export function ChoiceGroup({
  value,
  onValueChange,
  labelledBy,
  options,
  columns = 2,
}: {
  value: string | undefined;
  onValueChange: (value: string) => void;
  /** Id of the section heading that names the group. */
  labelledBy: string;
  options: readonly ChoiceOption[];
  columns?: 2 | 3;
}) {
  return (
    <RadioGroup.Root
      value={value}
      onValueChange={onValueChange}
      aria-labelledby={labelledBy}
      className={cn(
        "grid gap-3",
        columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
      )}
    >
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          value={option.value}
          lang={option.lang}
          className={cn(
            "flex min-h-11 flex-col items-start gap-0.5 rounded-xl border border-border bg-card p-4 text-left outline-none",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "data-[state=checked]:border-violet data-[state=checked]:ring-1 data-[state=checked]:ring-violet",
          )}
        >
          <span className="font-semibold">{option.label}</span>
          {option.hint ? (
            <span className="text-sm text-muted-foreground">{option.hint}</span>
          ) : null}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
