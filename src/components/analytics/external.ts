import { useSyncExternalStore } from 'react';

let enabled = false;
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export function setExternal(value: boolean) {
  enabled = value;
  listeners.forEach(listener => listener());
}
export function useExternal() {
  return useSyncExternalStore(subscribe, () => enabled, () => false);
}
