import { useCallback, useEffect, useMemo, useRef } from "react";
import type Lenis from "lenis";
import { SmoothScrollContext } from "@/hooks/useSmoothScroll";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Single coordinated animation frame architecture (desktop pointer devices only):
 * - Dynamically imports Lenis + GSAP ScrollTrigger ONLY on fine-pointer desktops
 *   so mobile touch devices use zero-cost native momentum scrolling.
 * - Lenis runs with `autoRaf: false`, driven solely by `gsap.ticker.add(...)`.
 * - Completely bypassed when `prefers-reduced-motion: reduce` is active.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const isFinePointerDesktop = window.matchMedia("(pointer: fine)").matches;
    if (reducedMotion || !isFinePointerDesktop) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const init = async () => {
      const [{ default: LenisLib }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new LenisLib({
        autoRaf: false,
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenisRef.current = lenis;

      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(onTick);
        lenis.off("scroll", onScroll);
        lenis.destroy();
        lenisRef.current = null;
      };
    };

    // Defer smooth-scroll boot until after first paint to protect TBT/INP
    const timer = window.setTimeout(() => {
      void init();
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanup?.();
    };
  }, [reducedMotion]);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, offset = -72) => {
      const lenis = lenisRef.current;

      if (lenis) {
        lenis.scrollTo(target, { offset });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
        return;
      }

      const el =
        typeof target === "string" ? document.querySelector(target) : target;
      if (el instanceof HTMLElement) {
        const top = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      }
    },
    []
  );

  const pause = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resume = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({ scrollTo, pause, resume }),
    [scrollTo, pause, resume]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
