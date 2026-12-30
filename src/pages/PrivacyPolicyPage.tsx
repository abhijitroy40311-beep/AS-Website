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
      document.title = "Avijit Sarkar — Web Designer & Digital Growth Expert";
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-brand-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            aria-label="Return to Avijit Sarkar homepage"
            className="inline-flex items-center transition-opacity hover:opacity-90"
          >
            <BrandLogo size="sm" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-brand-muted transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back Home
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-cyan">
          Legal &amp; Data Handling
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted">
          This policy explains how information submitted through the{" "}
          {siteConfig.brandName} website is handled. It avoids unnecessary data
          collection and keeps enquiry details strictly for communication about
          your request.
        </p>

        <div className="mt-12 space-y-10 border-t border-white/10 pt-10 text-brand-muted">
          <section>
            <h2 className="font-display text-xl font-semibold text-white">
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
            <h2 className="font-display text-xl font-semibold text-white">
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
            <h2 className="font-display text-xl font-semibold text-white">
              3. Delivery, Security &amp; Abuse Prevention
            </h2>
            <p className="mt-3 leading-relaxed">
              Enquiry submissions are validated before sending, checked against
              a hidden honeypot field, and transmitted only when a live form
              endpoint (<code className="font-mono text-xs text-white">VITE_CONTACT_FORM_ENDPOINT</code>)
              is configured by the site owner.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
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
            <h2 className="font-display text-xl font-semibold text-white">
              5. Your Choices &amp; Deletion Requests
            </h2>
            <p className="mt-3 leading-relaxed">
              You may request correction or deletion of any enquiry you have
              previously sent by contacting the site owner directly once public
              contact details are published on the main website.
            </p>
            {siteConfig.contact.email ? (
              <p className="mt-3 text-white">
                Contact email:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-brand-cyan underline decoration-brand-cyan/40 underline-offset-4 hover:decoration-brand-cyan"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            ) : (
              <p className="mt-3 rounded-lg border border-white/10 bg-brand-surface px-4 py-3 text-sm text-brand-muted">
                Direct privacy contact email has not been configured yet for
                this environment. Set{" "}
                <code className="font-mono text-xs text-white">
                  VITE_CONTACT_EMAIL
                </code>{" "}
                before publishing this site.
              </p>
            )}
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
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
