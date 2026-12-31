import { CircleAlert, ShieldCheck } from "lucide-react";

import { CertificateStatusSummary } from "@/components/classic/certificates/certificate-charts";
import { EmptyState } from "@/components/empty-state";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { translateCode } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { formatDateTime } from "@/lib/format";
import { loadCertificateOverview } from "@/server/certificates/checks";

import { CertificateList } from "./certificate-list";
import { CheckNow } from "@/app/(app)/certificates/check-now";

export default async function CertificatesPage() {
  const [overview, { locale, t }] = await Promise.all([
    loadCertificateOverview(),
    getI18n(),
  ]);
  const c = t.certificates;

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-y-3 md:grid-cols-(--axes)">
        <p className="text-sm text-muted-foreground">
          {overview.running
            ? c.runningNote
            : overview.lastCheckedAt
              ? c.lastRun(formatDateTime(overview.lastCheckedAt, locale))
              : c.neverRun}
        </p>
        <p className="max-w-prose text-xs text-muted-foreground md:col-span-3">
          {c.observedNote}
        </p>
        {overview.state === "not-configured" ? null : (
          <div className="md:justify-self-end">
            <CheckNow running={overview.running} />
          </div>
        )}
      </div>

      {overview.state === "ok" ? null : (
        <Alert
          variant={overview.state === "unreachable" ? "destructive" : "default"}
          className="-mt-4"
        >
          <CircleAlert aria-hidden />
          <AlertDescription>
            {overview.state === "unreachable" && overview.message
              ? `${translateCode(t, overview.message)} ${c.caddyUnreachable}`
              : t.common.notConfigured}
          </AlertDescription>
        </Alert>
      )}

      {overview.views.length === 0 ? (
        <EmptyState
          icon={ShieldCheck}
          title={c.emptyTitle}
          description={c.emptyText}
        />
      ) : (
        <>
          <CertificateStatusSummary
            views={overview.views}
            locale={locale}
            t={t}
          />
          <CertificateList views={overview.views} locale={locale} t={t} />
        </>
      )}
    </div>
  );
}
