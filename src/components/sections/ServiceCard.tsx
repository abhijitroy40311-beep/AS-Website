import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { cn } from "@/lib/cn";

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onSelectService }: ServiceCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between rounded-sm border border-black/8 border-t-[3px] bg-white p-7 shadow-[0_10px_30px_rgba(22,22,22,0.045)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(22,22,22,0.08)] sm:p-8",
        service.topAccent
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden="true"
            className="font-serif text-4xl font-medium leading-none text-brand-ink/18 transition-colors duration-300 group-hover:text-brand-gold"
          >
            {service.index}
          </span>
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ink-muted">
            {service.shortTitle}
          </span>
        </div>

        <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-brand-ink sm:text-[1.65rem]">
          {service.title}
        </h3>

        <p className="mt-3 font-sans text-sm leading-relaxed text-brand-ink-muted">
          {service.description}
        </p>
      </div>

      <div className="mt-8 border-t border-black/8 pt-5">
        <button
          type="button"
          onClick={() => onSelectService(service)}
          className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-ink transition-colors group-hover:text-brand-gold-deep"
        >
          {service.ctaLabel}
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
