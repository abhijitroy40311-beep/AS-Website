import { Phone } from "lucide-react";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="home"
      className="relative flex min-h-[90svh] flex-col justify-between overflow-hidden bg-brand-dark pt-28 text-brand-light lg:min-h-[92svh]"
    >
      {/* Subtle warm radial editorial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[620px] w-[780px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.14),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.06),transparent_70%)]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:py-16 lg:px-10">
        {/* Left editorial serif column */}
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-brand-gold-light">
            <span className="h-[1px] w-8 bg-brand-gold" aria-hidden="true" />
            Web Designer &amp; Digital Growth Expert · India
          </p>

          <AnimatedHeadline
            as="h1"
            className="mt-7 font-serif text-[3.1rem] font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[4.8rem] xl:text-[5.35rem]"
            lines={[
              { text: "Transform Your", className: "text-brand-light" },
              { text: "Online Presence.", className: "text-brand-light" },
              {
                text: "Grow Your Business.",
                className: "text-brand-gold-light sm:whitespace-nowrap",
              },
            ]}
          />

          <p className="mt-7 max-w-xl font-sans text-base leading-relaxed text-brand-light-muted sm:text-[1.06rem]">
            Custom website design, development, SEO, and lead generation
            services crafted for businesses across India — turning first
            impressions into qualified enquiries.
          </p>

          {/* Primary filled gold + secondary outlined button */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact", -68);
              }}
              className="inline-flex items-center justify-center rounded-sm bg-brand-gold px-7 py-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-dark transition-colors duration-200 hover:bg-brand-gold-light"
            >
              Let&apos;s Grow Together
            </a>

            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#services", -68);
              }}
              className="inline-flex items-center justify-center rounded-sm border border-white/25 px-7 py-3.5 font-sans text-[12px] font-medium uppercase tracking-[0.18em] text-brand-light transition-colors duration-200 hover:border-brand-gold hover:text-brand-gold-light"
            >
              Explore Services
            </a>
          </div>
        </div>

        {/* Right decorative brand monogram watermark */}
        <div
          aria-hidden="true"
          className="relative hidden items-center justify-center lg:col-span-5 lg:flex"
        >
          <div className="relative flex h-[340px] w-[340px] items-center justify-center rounded-full border border-brand-gold/20 xl:h-[390px] xl:w-[390px]">
            <div className="absolute inset-6 rounded-full border border-white/8" />
            <div className="flex flex-col items-center">
              <img
                src="/brand/as-logo.svg"
                alt=""
                width={200}
                height={103}
                className="w-44 opacity-85 xl:w-52"
              />
              <span className="mt-6 font-sans text-[10px] uppercase tracking-[0.34em] text-brand-gold-light/80">
                Digital Growth Studio
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom supporting contact & quick links bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-[11px] uppercase tracking-[0.18em] text-brand-light-muted sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {siteConfig.contact.phone && (
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-brand-light transition-colors hover:text-brand-gold-light"
              >
                <Phone className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
            )}
            {siteConfig.contact.whatsapp && (
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-brand-gold-light"
              >
                WhatsApp Direct
              </a>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#process"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#process", -68);
              }}
              className="transition-colors hover:text-brand-light"
            >
              Our Process
            </a>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#portfolio", -68);
              }}
              className="transition-colors hover:text-brand-light"
            >
              Selected Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
