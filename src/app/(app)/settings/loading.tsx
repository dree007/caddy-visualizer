import { PageLoading } from "@/components/loading/page-loading";
import { Skeleton } from "@/components/ui/skeleton";
import { getI18n } from "@/i18n/server";

/** Shown while the settings cards (Caddy status, ingestion) are loaded. */
export default async function SettingsLoading() {
  const { t } = await getI18n();
  return (
    <PageLoading label={t.settings.loading}>
      {[0, 1, 2].map((index) => (
        <div key={index} className="surface flex flex-col gap-3 p-5 md:p-7">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-4 w-full max-w-md" />
          <Skeleton className="h-4 w-2/3 max-w-xs" />
        </div>
      ))}
    </PageLoading>
  );
}
