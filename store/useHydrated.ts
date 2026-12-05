import { useSyncExternalStore } from "react";
const subscribe = () => () => {};
/** True after hydration; use to avoid SSR mismatch for persisted state. */
export function useHydrated() { return useSyncExternalStore(subscribe, () => true, () => false); }
