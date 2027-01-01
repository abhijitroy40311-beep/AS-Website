import { Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import type { ServiceOption } from "@/data/services";
import { siteConfig } from "@/data/site";

interface CTASectionProps {
  selectedService: ServiceOption;
  onServiceChange: (value: ServiceOption) => void;
}

export function CTASection({
  selectedService,
  onServiceChange,
}: CTASectionProps) {
  const configuredSocials = siteConfig.socials.filter((s) => s.href.length > 0);

  return (
    <section
      id="contact"
      className="border-t border-black/8 bg-white py-24 text-brand-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left editorial info */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-gold-deep">
            <span className="h-[1px] w-7 bg-brand-gold" aria-hidden="true" />
            Contact
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-ink sm:text-5xl">
            Have a Business Goal? Let&apos;s Build Something Great.
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-brand-ink-muted">
            Tell me about your business and what you want to achieve. Let&apos;s
            explore the right digital solution together.
          </p>

          <div className="mt-10 space-y-5 border-t border-black/10 pt-8">
            {/* Phone / WhatsApp */}
            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-brand-gold/40 bg-brand-cream text-brand-gold-deep">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ink-muted">
                  Phone / WhatsApp
                </p>
                {siteConfig.contact.phone ? (
                  <div className="mt-1 space-y-1 text-sm font-medium text-brand-ink">
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                      className="block transition-colors hover:text-brand-gold-deep"
                    >
                      {siteConfig.contact.phone}
                    </a>
                    {siteConfig.contact.whatsapp && (
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-gold-deep hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Message on WhatsApp
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="mt-1 text-sm text-brand-ink-muted">
                    Direct phone details pending configuration.
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-brand-gold/40 bg-brand-cream text-brand-gold-deep">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ink-muted">
                  Business Email
                </p>
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 block text-sm font-medium text-brand-ink transition-colors hover:text-brand-gold-deep"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-brand-ink-muted">
                    Not configured yet — set{" "}
                    <code className="font-mono text-xs text-brand-ink">
                      VITE_CONTACT_EMAIL
                    </code>
                  </p>
                )}
              </div>
            </div>

            {configuredSocials.length > 0 && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                {configuredSocials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-black/15 px-3.5 py-2 font-sans text-xs font-medium text-brand-ink transition-colors hover:border-brand-gold hover:text-brand-gold-deep"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right light beige form container */}
        <div className="lg:col-span-7">
          <ContactForm
            selectedService={selectedService}
            onServiceChange={onServiceChange}
          />
        </div>
      </div>
    </section>
  );
}
