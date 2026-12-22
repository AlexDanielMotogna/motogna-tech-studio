import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const isoMonth = (date: Date) => date.toISOString().slice(0, 7);

/** Current month as YYYY-MM. Prerendered pages use the build date until the browser takes over. */
export function useCurrentMonth() {
  return useSyncExternalStore(
    subscribe,
    () => isoMonth(new Date()),
    () => (process.env.BUILD_DATE ?? new Date().toISOString()).slice(0, 7)
  );
}
