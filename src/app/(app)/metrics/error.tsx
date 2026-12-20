"use client";

import { RouteError } from "@/components/loading/route-error";
import { useI18n } from "@/i18n/client";

/** Loading the metrics failed (e.g. database unavailable). Details stay in the server log. */
export default function MetricsError({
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
      title={t.metrics.errorTitle}
      description={t.metrics.errorText}
    />
  );
}
