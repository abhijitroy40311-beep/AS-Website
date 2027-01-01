import { cn } from "@/lib/cn";

const highlights = [
  { category: "Design & Build", label: "Website Design", dot: "bg-brand-dark" },
  { category: "Search Visibility", label: "SEO & Ranking", dot: "bg-white" },
  { category: "Digital Direction", label: "Growth Strategy", dot: "bg-brand-dark/75" },
  { category: "Acquisition", label: "Lead Generation", dot: "bg-white/90" },
];

export function HighlightBand() {
  return (
    <section
      aria-label="Core service highlights"
      className="w-full bg-brand-gold text-brand-dark"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-brand-dark/12 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-10">
        {highlights.map((item, idx) => (
          <div
            key={item.label}
            className={cn(
              "flex flex-col justify-center py-7 sm:py-9",
              idx % 2 === 1 ? "pl-5 sm:pl-8" : "pr-5 sm:pr-8",
              idx === 0 ? "lg:pl-0 lg:pr-8" : idx === highlights.length - 1 ? "lg:pl-8 lg:pr-0" : "lg:px-8"
            )}
          >
            <span className="flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-dark/75">
              <span
                aria-hidden="true"
                className={cn("h-1.5 w-1.5 rounded-full", item.dot)}
              />
              {item.category}
            </span>
            <p className="mt-2 font-serif text-2xl font-semibold tracking-[-0.01em] text-brand-dark sm:text-[1.75rem]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
