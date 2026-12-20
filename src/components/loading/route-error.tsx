"use client";

import { CircleAlert, RotateCw } from "lucide-react";
import { useEffect } from "react";

import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";

/** Shared body of the route-level `error.tsx` files. Details stay in the server log. */
export function RouteError({
  error,
  retry,
  title,
  description,
}: {
  error: Error & { digest?: string };
  retry: () => void;
  title: string;
  description: string;
}) {
  const { t } = useI18n();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert">
      <EmptyState icon={CircleAlert} title={title} description={description}>
        <Button onClick={() => retry()}>
          <RotateCw aria-hidden data-icon="inline-start" />
          {t.common.retry}
        </Button>
      </EmptyState>
    </div>
  );
}
