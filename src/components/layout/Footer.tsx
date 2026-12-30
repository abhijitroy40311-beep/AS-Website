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
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#02050e] pt-20 pb-10">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandLogo size="md" subtitle="Web & Digital Growth" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-muted">
              Designing modern websites, stronger search visibility, and focused
              lead-generation experiences built around business growth.
            </p>
            <p className="mt-6 font-display text-lg font-medium text-brand-yellow">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-cyan">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-brand-muted transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy"
                  className="text-brand-muted transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-cyan">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-brand-muted transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social column — never publishes fake/sample data */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-cyan">
              Connect
            </h3>
            <div className="mt-4 space-y-3 text-sm text-brand-muted">
              {hasContactInfo ? (
                <>
                  {siteConfig.contact.email && (
                    <p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="transition-colors hover:text-white"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </p>
                  )}
                  {siteConfig.contact.phone && (
                    <p>
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                        className="transition-colors hover:text-white"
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
                        className="transition-colors hover:text-brand-cyan"
                      >
                        WhatsApp Direct
                      </a>
                    </p>
                  )}
                </>
              ) : (
                <p className="rounded-lg border border-white/10 bg-brand-surface/50 px-3.5 py-2.5 text-xs leading-relaxed text-brand-muted">
                  Direct contact details pending configuration. Use the enquiry
                  form above to get in touch.
                </p>
              )}

              {configuredSocials.length > 0 ? (
                <div className="flex flex-wrap gap-3 pt-2">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/12 px-3 py-1 text-xs text-brand-muted transition-colors hover:border-brand-cyan/50 hover:text-white"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="pt-1 text-xs text-brand-muted/75">
                  Social profile links will appear here once configured.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-brand-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-cyan/80">
              {siteConfig.title}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
