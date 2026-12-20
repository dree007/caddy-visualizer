import { PageLoading } from "@/components/loading/page-loading";
import { Skeleton } from "@/components/ui/skeleton";
import { getI18n } from "@/i18n/server";

/** Shown while the sites (or a site to edit) are loaded on the server. */
export default async function ConfigLoading() {
  const { t } = await getI18n();
  return (
    <PageLoading label={t.config.loading}>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-4 w-56" />
      </div>
      <Skeleton className="h-12 w-full rounded-lg" />
      {[0, 1, 2].map((index) => (
        <Skeleton key={index} className="h-36 w-full rounded-3xl md:h-24" />
      ))}
    </PageLoading>
  );
}
