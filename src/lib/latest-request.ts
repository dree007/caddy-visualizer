/**
 * "Latest request wins" gate for overlapping async loads. Starting a request
 * aborts its predecessor and invalidates it, so a slow, superseded answer can
 * neither overwrite newer data nor surface as an error. Pure and
 * framework-free so the race behaviour is testable without a DOM.
 */
export type LatestRequest = {
  /** Aborted as soon as a newer request starts (or the gate is cancelled). */
  readonly signal: AbortSignal;
  /** True while this is the newest request and has not been aborted. */
  isCurrent(): boolean;
};

export type LatestRequestGate = {
  /** Abort the previous request and start a new one. */
  start(): LatestRequest;
  /** Abort the in-flight request without starting a new one. */
  cancel(): void;
};

export function createLatestRequestGate(): LatestRequestGate {
  let latestId = 0;
  let controller: AbortController | null = null;

  return {
    start() {
      const id = ++latestId;
      controller?.abort();
      const own = new AbortController();
      controller = own;
      return {
        signal: own.signal,
        isCurrent: () => latestId === id && !own.signal.aborted,
      };
    },
    cancel() {
      controller?.abort();
    },
  };
}
