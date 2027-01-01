import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/data/site";

export function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    document.title = "Privacy Policy | Avijit Sarkar";
    return () => {
      document.title =
        "Avijit Sarkar — Website Design, SEO & Digital Growth Services in India";
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-cream text-brand-ink">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-brand-dark">
        <div className="mx-auto flex h-18 max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center transition-opacity hover:opacity-90"
          >
            <BrandLogo size="sm" tone="light" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-brand-light-muted transition-colors hover:text-brand-gold-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back Home
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold-deep">
          Legal &amp; Data Handling
        </p>
        <h1 className="mt-4 font-serif text-5xl font-medium tracking-[-0.02em] text-brand-ink">
          Privacy Policy
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-brand-ink-muted">
          This policy explains how information submitted through the{" "}
          {siteConfig.brandName} website is handled. It avoids unnecessary data
          collection and keeps enquiry details strictly for communication about
          your request.
        </p>

        <div className="mt-12 space-y-10 border-t border-black/12 pt-10 text-brand-ink-muted">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-ink">
              1. Information You Provide
            </h2>
            <p className="mt-3 leading-relaxed">
              When you submit the enquiry form, you provide your full name,
              email address, optional business name, selected service interest,
              and project details. You should avoid sending sensitive personal,
              financial, or confidential account credentials through the form.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-ink">
              2. How Information Is Used
            </h2>
            <p className="mt-3 leading-relaxed">
              Enquiry submissions are used solely to review your message,
              prepare a relevant response, and communicate regarding potential
              website design, development, SEO, digital growth, or lead
              generation work. Your information is not sold or shared with
              unrelated third-party marketers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-ink">
              3. Delivery, Security &amp; Abuse Prevention
            </h2>
            <p className="mt-3 leading-relaxed">
              Enquiry submissions are validated before sending, checked against
              a hidden honeypot field, and transmitted only when a live form
              endpoint (
              <code className="font-mono text-xs text-brand-ink">
                VITE_CONTACT_FORM_ENDPOINT
              </code>
              ) is configured by the site owner.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-ink">
              4. Cookies &amp; Analytics
            </h2>
            <p className="mt-3 leading-relaxed">
              This website does not load third-party advertising trackers or
              invasive behavioral cookies by default. Any future analytics
              service added by the site owner should be disclosed here before
              activation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-ink">
              5. Contact &amp; Deletion Requests
            </h2>
            <p className="mt-3 leading-relaxed">
              You may request correction or deletion of any enquiry you have
              previously sent by contacting {siteConfig.brandName} directly:
            </p>
            {siteConfig.contact.phone && (
              <p className="mt-3 text-brand-ink">
                Phone / WhatsApp:{" "}
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="font-medium text-brand-gold-deep underline underline-offset-4"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
            )}
            {siteConfig.contact.email && (
              <p className="mt-2 text-brand-ink">
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium text-brand-gold-deep underline underline-offset-4"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            )}
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-brand-ink">
              6. Updates to This Policy
            </h2>
            <p className="mt-3 leading-relaxed">
              This Privacy Policy may be updated as services, hosting
              infrastructure, or contact workflows evolve.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
