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
      className="border-y border-black/8 bg-brand-cream py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-gold-deep">
            <span className="h-[1px] w-6 bg-brand-gold" aria-hidden="true" />
            Our Services
            <span className="h-[1px] w-6 bg-brand-gold" aria-hidden="true" />
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-ink sm:text-5xl">
            Website Design, SEO &amp; Digital Growth Solutions.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-brand-ink-muted">
            Focused digital services built for businesses across India — from
            your core website foundation to qualified enquiry generation.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={handleSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
