import { createContext, useContext } from "react";

export interface SmoothScrollContextValue {
  scrollTo: (target: string | HTMLElement | number, offset?: number) => void;
  pause: () => void;
  resume: () => void;
}

export const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => undefined,
  pause: () => undefined,
  resume: () => undefined,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
