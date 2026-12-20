import { cn } from "@/lib/utils";

/**
 * Thin indeterminate line in the active design's accent ("petrol" in
 * Schaltplan, blue in Klassisch). Purely decorative: the caller announces the
 * state via `role="status"` / `aria-busy` and an sr-only label.
 */
export function LoadingBar({ className }: { className?: string }) {
  return (
    <span
      data-slot="loading-bar"
      aria-hidden
      className={cn("loading-bar", className)}
    >
      <span className="loading-bar-fill" />
    </span>
  );
}
