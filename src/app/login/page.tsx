import { TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { BrandMark } from "@/components/layout/app-shell";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { getI18n } from "@/i18n/server";
import { secureCookieRejected } from "@/server/auth/cookie";
import { safeRedirectPath } from "@/server/auth/redirect";
import { authDisabled } from "@/server/auth/mode";
import { getDesign } from "@/server/design";
import { getCurrentSession } from "@/server/auth/session";

import { LanguageSwitch } from "./language-switch";
import { LoginForm } from "./login-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getI18n()).t.login.title };
}

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams;
  const nextPath = typeof next === "string" ? next : undefined;

  if (authDisabled() || (await getCurrentSession())) {
    redirect(safeRedirectPath(nextPath));
  }
  const { t } = await getI18n();
  const request = await headers();
  const cookieRejected = secureCookieRejected(
    request.get("x-forwarded-host") ?? request.get("host"),
    request.get("x-forwarded-proto"),
  );

  const alert = cookieRejected ? (
    <Alert className="mb-4">
      <TriangleAlert aria-hidden />
      <AlertDescription>{t.login.insecureHttp}</AlertDescription>
    </Alert>
  ) : null;

  if ((await getDesign()) === "classic") {
    // The data sheet: name in the lead column, form from the first axis.
    return (
      <main className="flex min-h-dvh flex-col justify-center pt-[calc(env(safe-area-inset-top)+2rem)] pb-[calc(env(safe-area-inset-bottom)+2rem)]">
        <div className="page-inset mx-auto grid w-full max-w-6xl gap-y-8 md:grid-cols-(--axes) md:gap-y-0">
          <div className="flex flex-col gap-4 pr-6 md:col-start-1 md:row-span-2">
            <BrandMark className="size-10" />
            <div>
              <h1 className="display">{t.app.name}</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {t.login.subtitle}
              </p>
            </div>
          </div>
          <div className="md:col-span-3 md:col-start-2 md:max-w-[24rem]">
            {alert}
            <div className="surface pt-6">
              <LoginForm next={nextPath} />
            </div>
          </div>
          <LanguageSwitch className="md:col-span-3 md:col-start-2" />
        </div>
      </main>
    );
  }

  return (
    <main className="page-inset flex min-h-dvh flex-col items-center justify-center pt-[calc(env(safe-area-inset-top)+2rem)] pb-[calc(env(safe-area-inset-bottom)+2rem)]">
      <div className="w-full max-w-md">
        <div className="mb-10 flex flex-col items-center text-center">
          <BrandMark className="size-16" />
          <div className="mt-6">
            <h1 className="display">{t.app.name}</h1>
            <p className="mt-2 text-muted-foreground">{t.login.subtitle}</p>
          </div>
        </div>
        {alert}
        <div className="surface p-6 sm:p-8">
          <LoginForm next={nextPath} />
        </div>
        <LanguageSwitch />
      </div>
    </main>
  );
}
