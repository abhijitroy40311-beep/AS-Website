import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => scrollTo(0)}
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-brand-gold/40 bg-brand-dark text-brand-light shadow-lg transition-colors hover:bg-brand-gold hover:text-brand-dark sm:right-8 sm:bottom-8"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
