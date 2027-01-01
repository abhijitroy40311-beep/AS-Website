import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const configuredSocials = siteConfig.socials.filter((s) => s.href.length > 0);
  const hasContactInfo = Boolean(
    siteConfig.contact.email || siteConfig.contact.phone || siteConfig.contact.whatsapp
  );

  return (
    <footer className="border-t border-black/10 bg-brand-cream pt-20 pb-10 text-brand-ink">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-black/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandLogo size="md" subtitle="Web & Digital Growth" tone="dark" />
            <p className="mt-5 max-w-xs font-sans text-sm leading-relaxed text-brand-ink-muted">
              Designing modern websites, stronger search visibility, and focused
              lead-generation experiences for businesses across India.
            </p>
            <p className="mt-6 font-serif text-xl font-semibold text-brand-gold-deep">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold-deep">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-brand-ink-muted transition-colors hover:text-brand-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy"
                  className="text-brand-ink-muted transition-colors hover:text-brand-ink"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold-deep">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-brand-ink-muted transition-colors hover:text-brand-ink"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold-deep">
              Connect
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-brand-ink-muted">
              {hasContactInfo ? (
                <>
                  {siteConfig.contact.email && (
                    <p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="transition-colors hover:text-brand-ink"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </p>
                  )}
                  {siteConfig.contact.phone && (
                    <p>
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                        className="font-medium text-brand-ink transition-colors hover:text-brand-gold-deep"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </p>
                  )}
                  {siteConfig.contact.whatsapp && (
                    <p>
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-brand-gold-deep"
                      >
                        WhatsApp Direct
                      </a>
                    </p>
                  )}
                </>
              ) : (
                <p className="text-xs leading-relaxed">
                  Direct contact details pending configuration. Use the enquiry
                  form above to get in touch.
                </p>
              )}

              {configuredSocials.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border border-black/15 px-3 py-1 text-xs text-brand-ink-muted transition-colors hover:border-brand-gold hover:text-brand-ink"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-brand-ink-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-brand-ink">
              Privacy Policy
            </Link>
            <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-brand-gold-deep">
              {siteConfig.title} · India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
