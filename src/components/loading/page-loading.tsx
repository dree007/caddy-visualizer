import type { ReactNode } from "react";

import { LoadingBar } from "./loading-bar";

/**
 * Fallback for a route's `loading.tsx`: a thin progress line and a skeleton
 * in the shape of the page, both invisible for the first 250 ms so fast
 * navigations do not flash. The skeleton is decorative; `role="status"`
 * announces the loading text to assistive technology.
 */
export function PageLoading({
  label,
  children,
}: {
  /** e.g. "Loading metrics …" */
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      className="loading-reveal flex flex-col gap-4 md:gap-5"
      aria-busy="true"
    >
      <div role="status" className="flex flex-col gap-3">
        <span className="sr-only">{label}</span>
        <LoadingBar />
      </div>
      <div aria-hidden="true" className="flex flex-col gap-4 md:gap-5">
        {children}
      </div>
    </div>
  );
}
