"use client";

import { useEffect, useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navLinks
      .map((item) => item.href.replace("#", ""))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    setActiveHref(href);
    scrollTo(href, href === "#home" ? 0 : -68);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-brand-bg/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Left: Brand logo + wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
          >
            <BrandLogo size="sm" subtitle="Digital Growth" />
          </a>

          {/* Center: Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "group relative px-3.5 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors",
                    isActive
                      ? "text-white"
                      : "text-brand-muted hover:text-white"
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute right-3.5 bottom-1 left-3.5 h-[1.5px] origin-left bg-gradient-to-r from-brand-cyan to-brand-blue transition-transform duration-300",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Let's Talk CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="group hidden items-center gap-1.5 rounded-full bg-brand-yellow px-4 py-2 text-[13px] font-semibold text-brand-bg transition-all duration-200 hover:bg-[#ffe055] hover:shadow-[0_0_24px_rgba(255,210,28,0.28)] sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-brand-surface/70 text-white transition-colors hover:border-brand-cyan/50 hover:text-brand-cyan lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        activeHref={activeHref}
        onClose={() => setMobileOpen(false)}
        onNavigate={(href) => {
          setActiveHref(href);
          setMobileOpen(false);
          scrollTo(href, href === "#home" ? 0 : -68);
        }}
      />
    </>
  );
}
