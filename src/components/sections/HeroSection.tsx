import { ArrowDownRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-brand-bg pt-24 pb-16 sm:pt-28 lg:pt-24 lg:pb-16"
    >
      {/* Subtle architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_38%,#000_35%,transparent_100%)]"
      />

      {/* Restrained directional ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 left-1/3 h-[560px] w-[1080px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,91,255,0.18),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[1px] w-full bg-gradient-to-r from-transparent via-brand-cyan/25 to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left editorial hero column — immediate paint for crisp LCP */}
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-cyan">
            <span className="h-[1px] w-7 bg-brand-cyan/80" aria-hidden="true" />
            Web Designer &amp; Digital Growth Expert · India
          </p>

          <AnimatedHeadline
            as="h1"
            className="mt-6 text-[2.35rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem] xl:text-[4.1rem]"
            lines={[
              { text: "Transform Your", className: "text-white" },
              { text: "Online Presence.", className: "text-white" },
              {
                text: "Grow Your Business.",
                className:
                  "bg-gradient-to-r from-brand-cyan via-[#65d4ff] to-brand-yellow bg-clip-text text-transparent sm:whitespace-nowrap",
              },
            ]}
          />

          <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-[1.08rem]">
            Custom website design, development, SEO, and lead generation
            services built for businesses across India to attract attention,
            generate qualified enquiries, and build a stronger online presence.
          </p>

          {/* Primary + secondary CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact", -68);
              }}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-7 py-3.5 text-sm font-semibold text-brand-bg transition-all duration-200 hover:bg-[#ffe055] hover:shadow-[0_0_28px_rgba(255,210,28,0.28)]"
            >
              Let&apos;s Grow Together
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#services", -68);
              }}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:border-brand-cyan/45 hover:bg-brand-surface/70"
            >
              Explore My Services
              <ArrowDownRight
                className="h-4 w-4 text-brand-cyan transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Trust indicator line */}
          <div className="mt-10 flex items-center gap-2.5 border-t border-white/10 pt-5 text-xs font-medium tracking-[0.02em] text-brand-muted sm:text-[13px]">
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-brand-cyan"
              aria-hidden="true"
            />
            <span>{siteConfig.trustLine}</span>
          </div>
        </div>

        {/* Right executive practice index */}
        <aside aria-label="Core disciplines overview" className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#071329]/85 to-[#040915]/92 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-brand-blue/16 blur-[72px]"
            />

            <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-cyan">
                Core Capabilities
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted">
                01 — 04
              </span>
            </div>

            <ul className="relative mt-2 divide-y divide-white/8">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#services", -68);
                    }}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-brand-muted transition-colors group-hover:text-brand-cyan">
                          {service.index}
                        </span>
                        <span className="truncate font-display text-[15px] font-medium text-white transition-colors group-hover:text-brand-cyan sm:text-base">
                          {service.title}
                        </span>
                      </div>
                      <p className="mt-1 pl-7 text-xs text-brand-muted/85">
                        {service.shortTitle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-white/35 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-yellow"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="relative mt-3 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-brand-muted">
              <span>Built for clarity, speed &amp; enquiries</span>
              <span className="font-mono uppercase tracking-[0.14em] text-brand-yellow">
                AS Studio
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
