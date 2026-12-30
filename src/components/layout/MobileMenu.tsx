"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

interface MobileMenuProps {
  open: boolean;
  activeHref: string;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function MobileMenu({
  open,
  activeHref,
  onClose,
  onNavigate,
}: MobileMenuProps) {
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap({
    active: open,
    onClose,
    containerRef: drawerRef,
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[70] bg-brand-bg/90 backdrop-blur-xl lg:hidden"
          onClick={onClose}
        >
          <motion.div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-sm flex-col justify-between border-l border-white/10 bg-[#050c1d] p-6 shadow-2xl outline-none"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <BrandLogo size="sm" />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-brand-surface text-white transition-colors hover:border-brand-cyan/50 hover:text-brand-cyan"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile menu links" className="mt-8 flex flex-col gap-1">
                {siteConfig.navLinks.map((link, idx) => {
                  const isActive = activeHref === link.href;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.06 + idx * 0.04,
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-2xl font-medium transition-colors",
                        isActive
                          ? "bg-brand-surface text-white"
                          : "text-brand-muted hover:bg-brand-surface/60 hover:text-white"
                      )}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-brand-cyan">
                          0{idx + 1}
                        </span>
                        {link.label}
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-white/10 pt-6">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#contact");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3.5 text-sm font-semibold text-brand-bg transition-colors hover:bg-[#ffe055]"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-brand-muted">
                {siteConfig.tagline}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
