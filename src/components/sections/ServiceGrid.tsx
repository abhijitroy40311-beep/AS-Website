"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { services, type ServiceItem, type ServiceOption } from "@/data/services";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

interface ServiceGridProps {
  onChooseService: (value: ServiceOption) => void;
}

export function ServiceGrid({ onChooseService }: ServiceGridProps) {
  const { scrollTo } = useSmoothScroll();

  const handleSelect = (service: ServiceItem) => {
    onChooseService(service.selectValue);
    scrollTo("#contact", -68);
  };

  return (
    <section
      id="services"
      className="relative border-t border-white/8 bg-brand-bg py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Services in India"
            title="Website Design, SEO & Digital Growth Solutions."
            description="From custom business websites and technical SEO to structured lead generation funnels, every solution is built around your growth."
          />
          <p className="hidden max-w-xs text-right font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted lg:block">
            Four connected pillars built to turn attention into enquiries.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelectService={handleSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
