"use client";

import { RouteError } from "@/components/loading/route-error";
import { useI18n } from "@/i18n/client";

/** Loading the settings failed (e.g. database unavailable). Details stay in the server log. */
export default function SettingsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const { t } = useI18n();
  return (
    <RouteError
      error={error}
      retry={retry}
      title={t.settings.errorTitle}
      description={t.settings.errorText}
    />
  );
}
