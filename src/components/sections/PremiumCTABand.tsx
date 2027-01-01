import { Phone } from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { siteConfig } from "@/data/site";

export function PremiumCTABand() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      aria-labelledby="premium-cta-heading"
      className="bg-gradient-to-r from-[#B8924C] via-[#C6A15B] to-[#D4B373] py-20 text-brand-dark sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-dark/75">
            Growth Philosophy
          </p>
          <h2
            id="premium-cta-heading"
            className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-dark sm:text-5xl"
          >
            Your Business Growth Is the Priority.
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-brand-dark/80">
            A sharp website is only the beginning. The real objective is a
            dependable digital presence that earns trust and supports your
            business goals across India.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <div className="flex flex-wrap items-center gap-3.5 lg:justify-end">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact", -68);
              }}
              className="inline-flex items-center justify-center rounded-sm bg-brand-dark px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-light transition-colors hover:bg-[#23262c]"
            >
              Start a Conversation
            </a>

            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#services", -68);
              }}
              className="inline-flex items-center justify-center rounded-sm border border-brand-dark/40 px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-dark transition-colors hover:border-brand-dark hover:bg-brand-dark/5"
            >
              View Services
            </a>
          </div>

          {siteConfig.contact.phone && (
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.12em] text-brand-dark/85 transition-colors hover:text-brand-dark"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call directly: {siteConfig.contact.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
