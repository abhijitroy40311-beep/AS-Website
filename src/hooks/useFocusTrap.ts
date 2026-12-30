"use client";

import { useEffect, useRef } from "react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"]):not([type="hidden"])',
  'select:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

interface UseFocusTrapOptions {
  active: boolean;
  onClose: () => void;
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Accessible dialog/drawer hook:
 * - Saves and restores previously focused element on close
 * - Traps Tab / Shift+Tab focus inside containerRef
 * - Closes on Escape key
 * - Locks body scroll and pauses Lenis smooth scrolling while active
 */
export function useFocusTrap({
  active,
  onClose,
  containerRef,
}: UseFocusTrapOptions) {
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const { pause, resume } = useSmoothScroll();

  useEffect(() => {
    if (!active) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    pause();

    const container = containerRef.current;
    const focusFirst = () => {
      if (!container) return;
      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);
      if (focusables[0]) {
        focusables[0].focus();
      } else {
        container.focus();
      }
    };

    const raf = window.requestAnimationFrame(focusFirst);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !container) return;

      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (current === first || !container.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !container.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      resume();

      const returnTarget = lastFocusedRef.current;
      if (returnTarget && typeof returnTarget.focus === "function") {
        window.requestAnimationFrame(() => returnTarget.focus());
      }
    };
  }, [active, containerRef, onClose, pause, resume]);
}
