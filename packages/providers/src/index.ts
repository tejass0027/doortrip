// Every external data source sits behind a Provider, so a source can be swapped without
// touching the UI or the engine. Concrete providers (Ola Maps, SerpApi, ...) come later.

/** A provider result. `approx` means "this is an estimate": the UI must say so. */
export interface Estimate<T> {
  value: T;
  approx: boolean;
  /** Which provider produced it, e.g. "ola-maps" or "fare-formula". */
  source: string;
}

export interface Provider<Query, Result> {
  readonly name: string;
  fetch(query: Query, signal?: AbortSignal): Promise<Estimate<Result>>;
}

/**
 * Try `primary`; if it throws, use `fallback` and mark the answer approx.
 * The app must never show a blank screen or crash because a live source failed.
 */
export function withFallback<Query, Result>(
  primary: Provider<Query, Result>,
  fallback: Provider<Query, Result>,
): Provider<Query, Result> {
  return {
    name: `${primary.name} → ${fallback.name}`,
    async fetch(query, signal) {
      try {
        return await primary.fetch(query, signal);
      } catch {
        const estimate = await fallback.fetch(query, signal);
        return { ...estimate, approx: true };
      }
    },
  };
}
