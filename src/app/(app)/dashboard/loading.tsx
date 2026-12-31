import { PageLoading } from "@/components/loading/page-loading";
import { Skeleton } from "@/components/ui/skeleton";
import { getI18n } from "@/i18n/server";

/** Shown while the overview data is loaded. */
export default async function DashboardLoading() {
  const { t } = await getI18n();
  return (
    <PageLoading label={t.dashboard.loading}>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-9 w-64 max-w-full" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:ml-[25%] md:grid-cols-4 schematic:md:ml-0">
        {[0, 1, 2, 3].map((index) => (
          <Skeleton
            key={index}
            className="h-24 rounded-3xl schematic:rounded-xl"
          />
        ))}
      </div>
      <div className="surface flex flex-col gap-3 p-5 md:p-7">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-56 md:ml-[25%] schematic:md:ml-0" />
      </div>
    </PageLoading>
  );
}
