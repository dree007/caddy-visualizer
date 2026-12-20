"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
  useTransition,
} from "react";

import { cn } from "@/lib/utils";

import { LoadingBar } from "./loading-bar";

type NavigationPendingValue = {
  pending: boolean;
  /** Target of the latest navigation while it is in flight, else `null`. */
  pendingHref: string | null;
  navigate: (href: string) => void;
};

const NavigationPendingContext = createContext<NavigationPendingValue | null>(
  null,
);

/**
 * Client-side navigation for same-route filter switches: keeps the current
 * content mounted and dims it once the navigation takes longer than 250 ms,
 * with a thin progress line and `aria-busy`. Next.js discards superseded
 * navigations, so a slow answer cannot replace a newer one.
 */
export function NavigationPending({
  label,
  className,
  children,
}: {
  /** Announced via `role="status"`, e.g. "Loading dashboard …". */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [target, setTarget] = useState<string | null>(null);
  const pending = isPending && target !== null;

  const navigate = useCallback(
    (href: string) => {
      setTarget(href);
      startTransition(() => {
        router.push(href, { scroll: false });
      });
    },
    [router],
  );

  return (
    <NavigationPendingContext.Provider
      value={{ pending, pendingHref: pending ? target : null, navigate }}
    >
      <div
        aria-busy={pending || undefined}
        className={cn(
          "relative flex flex-col transition-opacity duration-150 motion-reduce:transition-none",
          pending && "loading-dim",
          className,
        )}
      >
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute inset-x-0 -top-4 z-10"
        >
          {pending ? (
            <div className="loading-reveal">
              <span className="sr-only">{label}</span>
              <LoadingBar />
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </NavigationPendingContext.Provider>
  );
}

export function useNavigationPending(): NavigationPendingValue {
  const value = useContext(NavigationPendingContext);
  if (!value) {
    throw new Error(
      "useNavigationPending must be used inside <NavigationPending>",
    );
  }
  return value;
}
