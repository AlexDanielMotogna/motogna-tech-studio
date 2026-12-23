import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const isChristmas = (date: Date) => {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
};

/** True from 1 December to Epiphany, by the visitor's calendar. */
export function useChristmas() {
  return useSyncExternalStore(subscribe, () => isChristmas(new Date()), () => false);
}

const isoMonth = (date: Date) => date.toISOString().slice(0, 7);

/** Current month as YYYY-MM. Prerendered pages use the build date until the browser takes over. */
export function useCurrentMonth() {
  return useSyncExternalStore(
    subscribe,
    () => isoMonth(new Date()),
    () => (process.env.BUILD_DATE ?? new Date().toISOString()).slice(0, 7)
  );
}
