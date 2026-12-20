"use client";

import { RouteError } from "@/components/loading/route-error";
import { useI18n } from "@/i18n/client";

/** Loading the dashboard failed (e.g. database unavailable). Details stay in the server log. */
export default function DashboardError({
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
      title={t.dashboard.errorTitle}
      description={t.dashboard.errorText}
    />
  );
}
