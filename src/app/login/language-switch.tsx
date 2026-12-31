"use client";

import { useTransition } from "react";

import { cn } from "cn";
import { useI18n } from "@/i18n/client";
import { LOCALES } from "@/i18n/locales";
import { setLocaleAction } from "@/server/i18n-actions";

/** The account menu is not available before login. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const [pending, start] = useTransition();
  return (
    <nav
      aria-label={t.account.language}
      className={cn(
        "surface-pressed mx-auto mt-8 flex w-fit gap-0.5 p-1 text-sm classic:mx-0 classic:mt-6 classic:gap-6 classic:rounded-none classic:bg-transparent classic:p-0",
        className,
      )}
    >
      {LOCALES.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          disabled={pending}
          aria-current={option === locale ? "true" : undefined}
          onClick={() => start(() => setLocaleAction(option))}
          className="min-h-10 rounded-sm px-4 font-medium text-muted-foreground transition-[color,background-color,box-shadow] duration-200 hover:text-foreground aria-[current=true]:bg-card aria-[current=true]:text-foreground md:min-h-8 schematic:rounded-full schematic:aria-[current=true]:shadow-soft-sm classic:min-h-11 classic:rounded-none classic:border-b-2 classic:border-transparent classic:px-0 classic:focus-visible:ring-2 classic:focus-visible:ring-ring classic:focus-visible:outline-none classic:aria-[current=true]:border-foreground classic:aria-[current=true]:bg-transparent classic:md:min-h-11"
        >
          {t.languages[option]}
        </button>
      ))}
    </nav>
  );
}
