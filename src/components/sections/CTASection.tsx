"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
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
      className="relative overflow-hidden border-t border-white/10 bg-[#050e21] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[420px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,217,255,0.12),transparent_68%)]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left positioning & direct contact channels */}
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Contact"
            title="Have a Business Goal? Let's Build Something Great."
            description="Tell me about your business and what you want to achieve. Let's explore the right digital solution."
          />

          <div className="mt-10 space-y-3.5">
            {/* Email */}
            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-brand-bg/55 p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/25 bg-brand-surface text-brand-cyan">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
                  Business Email
                </p>
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 block text-sm font-medium text-white transition-colors hover:text-brand-cyan"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-brand-muted">
                    Not configured yet — set{" "}
                    <code className="font-mono text-xs text-white/80">
                      VITE_CONTACT_EMAIL
                    </code>
                  </p>
                )}
              </div>
            </div>

            {/* Phone / WhatsApp */}
            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-brand-bg/55 p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-yellow/25 bg-brand-surface text-brand-yellow">
                {siteConfig.contact.whatsapp ? (
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Phone className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
                  Phone / WhatsApp
                </p>
                {siteConfig.contact.phone || siteConfig.contact.whatsapp ? (
                  <div className="mt-1 space-y-1 text-sm font-medium text-white">
                    {siteConfig.contact.phone && (
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                        className="block hover:text-brand-yellow"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    )}
                    {siteConfig.contact.whatsapp && (
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-brand-cyan hover:underline"
                      >
                        Message on WhatsApp
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="mt-1 text-sm text-brand-muted">
                    Direct phone &amp; WhatsApp details pending configuration.
                  </p>
                )}
              </div>
            </div>

            {/* Social profiles */}
            {configuredSocials.length > 0 && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                {configuredSocials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/14 bg-brand-surface/70 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-brand-cyan/50 hover:text-brand-cyan"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right enquiry form */}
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
