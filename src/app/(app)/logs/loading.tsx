import { PageLoading } from "@/components/loading/page-loading";
import { Skeleton } from "@/components/ui/skeleton";
import { getI18n } from "@/i18n/server";

/** Shown while the access log entries are loaded. */
export default async function LogsLoading() {
  const { t } = await getI18n();
  return (
    <PageLoading label={t.logs.loading}>
      <div className="flex flex-wrap gap-2">
        {[0, 1, 2, 3].map((index) => (
          <Skeleton key={index} className="h-11 w-32 rounded-xl md:h-10" />
        ))}
      </div>
      <div className="surface flex flex-col gap-3 p-5 md:p-7">
        <Skeleton className="h-5 w-24" />
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Skeleton key={index} className="h-8 w-full" />
        ))}
      </div>
    </PageLoading>
  );
}
