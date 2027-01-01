import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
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
    const handleScroll = () => setScrolled(window.scrollY > 24);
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
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.3, 0.6] }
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
            ? "border-b border-brand-gold/25 bg-brand-dark/95 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
            : "border-b border-white/10 bg-brand-dark/85 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Left: AS Logo + Serif Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
          >
            <BrandLogo size="sm" subtitle="Digital Growth" tone="light" />
          </a>

          {/* Center: Clean uppercase navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "group relative py-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors",
                    isActive
                      ? "text-brand-gold-light"
                      : "text-brand-light-muted hover:text-white"
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute right-0 bottom-0 left-0 h-[1px] origin-left bg-brand-gold transition-transform duration-300",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Prominent gold CTA + mobile menu toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden items-center justify-center rounded-sm bg-brand-gold px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-dark transition-colors duration-200 hover:bg-brand-gold-light sm:inline-flex"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-brand-light transition-colors hover:border-brand-gold hover:text-brand-gold-light lg:hidden"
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
