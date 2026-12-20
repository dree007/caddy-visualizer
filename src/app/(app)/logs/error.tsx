"use client";

import { RouteError } from "@/components/loading/route-error";
import { useI18n } from "@/i18n/client";

/** Loading the access log failed (e.g. database unavailable). Details stay in the server log. */
export default function LogsError({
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
      title={t.logs.errorTitle}
      description={t.logs.errorText}
    />
  );
}
