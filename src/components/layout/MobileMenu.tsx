import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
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
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm lg:hidden"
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
            className="ml-auto flex h-full w-full max-w-sm flex-col justify-between border-l border-brand-gold/25 bg-brand-dark p-6 shadow-2xl outline-none"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/12 pb-5">
                <BrandLogo size="sm" tone="light" />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-brand-light transition-colors hover:border-brand-gold hover:text-brand-gold-light"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile menu links" className="mt-8 divide-y divide-white/10">
                {siteConfig.navLinks.map((link, idx) => {
                  const isActive = activeHref === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className={cn(
                        "flex items-baseline justify-between py-4 font-serif text-3xl font-medium transition-colors",
                        isActive
                          ? "text-brand-gold-light"
                          : "text-brand-light hover:text-brand-gold-light"
                      )}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[11px] text-brand-gold">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-white/12 pt-6">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#contact");
                }}
                className="flex w-full items-center justify-center rounded-sm bg-brand-gold px-5 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark transition-colors hover:bg-brand-gold-light"
              >
                Let&apos;s Talk
              </a>
              <p className="mt-4 text-center font-sans text-[11px] uppercase tracking-[0.2em] text-brand-light-muted">
                {siteConfig.tagline}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
