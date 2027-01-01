import { Code2, Gauge, Layers, Search, ShieldCheck, Smartphone } from "lucide-react";

const capabilities = [
  {
    icon: Code2,
    title: "React & TypeScript",
    note: "Clean component engineering",
  },
  {
    icon: Search,
    title: "Technical SEO",
    note: "Crawlable semantic structure",
  },
  {
    icon: Gauge,
    title: "Core Web Vitals",
    note: "Performance-first delivery",
  },
  {
    icon: Smartphone,
    title: "Mobile-First UX",
    note: "Built for every screen size",
  },
  {
    icon: ShieldCheck,
    title: "Accessible Markup",
    note: "WCAG-conscious interactions",
  },
  {
    icon: Layers,
    title: "Conversion Paths",
    note: "Focused on real enquiries",
  },
];

export function CredibilitySection() {
  return (
    <section
      aria-labelledby="credibility-heading"
      className="border-b border-black/8 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-center">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-brand-gold-deep">
            Standards &amp; Foundations
          </p>
          <h2
            id="credibility-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-brand-ink sm:text-4xl"
          >
            Built on Modern Web Standards &amp; Craft
          </h2>
        </div>

        <div className="no-scrollbar mt-10 flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex min-w-[180px] shrink-0 flex-col items-center rounded-sm border border-black/10 bg-brand-cream/45 px-4 py-6 text-center transition-colors duration-200 hover:border-brand-gold lg:min-w-0"
              >
                <Icon
                  className="h-5 w-5 text-brand-gold-deep"
                  aria-hidden="true"
                />
                <p className="mt-3 font-serif text-lg font-semibold text-brand-ink">
                  {item.title}
                </p>
                <p className="mt-1 font-sans text-xs text-brand-ink-muted">
                  {item.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
