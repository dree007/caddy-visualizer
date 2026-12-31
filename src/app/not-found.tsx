import { SearchX } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";

/** Unknown address outside the app shell: the sheet's empty state, one way back. */
export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <main className="page-inset mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-center py-8">
      <EmptyState
        icon={SearchX}
        title={t.common.pageNotFound.title}
        description={t.common.pageNotFound.text}
      >
        <Button asChild>
          <Link href="/dashboard">{t.common.backToOverview}</Link>
        </Button>
      </EmptyState>
    </main>
  );
}
