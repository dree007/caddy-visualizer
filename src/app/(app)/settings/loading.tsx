import { PageLoading } from "@/components/loading/page-loading";
import { Skeleton } from "@/components/ui/skeleton";
import { getI18n } from "@/i18n/server";

/** Shown while the settings cards (Caddy status, ingestion) are loaded. */
export default async function SettingsLoading() {
  const { t } = await getI18n();
  return (
    <PageLoading label={t.settings.loading}>
      {/* "Klassisch": ruled sections on the value axes, no cards. */}
      <div className="flex flex-col gap-6 schematic:hidden">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="grid gap-2 border-t border-foreground pt-3 md:grid-cols-(--axes) md:gap-x-3"
          >
            <Skeleton className="h-5 w-36" />
            <div className="flex flex-col gap-2 md:col-span-4">
              <Skeleton className="h-4 w-full max-w-md" />
              <Skeleton className="h-4 w-2/3 max-w-xs" />
            </div>
          </div>
        ))}
      </div>
      <div className="hidden flex-col gap-4 md:gap-5 schematic:flex">
        {[0, 1, 2].map((index) => (
          <div key={index} className="surface flex flex-col gap-3 p-5 md:p-7">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-4 w-full max-w-md" />
            <Skeleton className="h-4 w-2/3 max-w-xs" />
          </div>
        ))}
      </div>
    </PageLoading>
  );
}
