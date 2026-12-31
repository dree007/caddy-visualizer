import { PageLoading } from "@/components/loading/page-loading";
import { Skeleton } from "@/components/ui/skeleton";
import { getI18n } from "@/i18n/server";

/** Shown while the access log entries are loaded. */
export default async function LogsLoading() {
  const { t } = await getI18n();
  return (
    <PageLoading label={t.logs.loading}>
      {/* "Klassisch": filters in one row, one request per row. */}
      <div className="flex flex-col gap-4 lg:gap-10 schematic:hidden">
        <div className="grid grid-cols-6 gap-x-3 gap-y-1 border-t border-foreground pt-1 lg:grid-cols-[repeat(14,minmax(0,1fr))_auto] lg:gap-x-3 lg:pt-3">
          <Skeleton className="col-span-3 h-[3.8125rem] lg:col-span-4 lg:h-[3.5625rem]" />
          <Skeleton className="col-span-3 h-[3.8125rem] lg:col-span-2 lg:h-[3.5625rem]" />
          <Skeleton className="col-span-2 h-[3.8125rem] lg:col-span-2 lg:h-[3.5625rem]" />
          <Skeleton className="col-span-4 h-[3.8125rem] lg:col-span-3 lg:h-[3.5625rem]" />
          <Skeleton className="col-span-4 h-[3.8125rem] lg:col-span-3 lg:h-[3.5625rem]" />
          <Skeleton className="col-span-2 h-11 self-end lg:col-span-1 lg:h-10 lg:w-24" />
        </div>
        <div className="flex flex-col border-t border-foreground pt-1 lg:pt-3">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <div
              key={index}
              className="grid grid-cols-2 gap-x-3 gap-y-2 border-b py-3 lg:grid-cols-[25%_minmax(0,1fr)_4.25rem_8rem_8.5rem_4.25rem_4.25rem] lg:gap-x-0 lg:py-2"
            >
              <Skeleton className="col-span-2 h-4 lg:col-span-1 lg:mr-3" />
              {[0, 1, 2, 3, 4, 5].map((cell) => (
                <Skeleton key={cell} className="h-4 max-lg:hidden lg:mr-3" />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="hidden flex-col gap-4 md:gap-5 schematic:flex">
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
      </div>
    </PageLoading>
  );
}
