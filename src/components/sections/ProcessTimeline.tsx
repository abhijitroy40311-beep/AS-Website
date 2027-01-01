import { processSteps } from "@/data/process";

export function ProcessTimeline() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-gradient-to-b from-brand-dark to-[#15171b] py-24 text-brand-light sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.09),transparent_70%)]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left editorial header */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-brand-gold-light">
              <span className="h-[1px] w-7 bg-brand-gold" aria-hidden="true" />
              Work Process
            </p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-light sm:text-5xl">
              From Vision to Digital Growth.
            </h2>
            <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-brand-light-muted">
              A clear, structured four-step workflow designed to keep decisions
              strategic, communication straightforward, and launch quality
              consistently high.
            </p>
          </div>
        </div>

        {/* Right 4 vertically stacked numbered steps */}
        <ol className="divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
          {processSteps.map((step) => (
            <li
              key={step.index}
              className="flex flex-col gap-5 py-8 sm:flex-row sm:items-start sm:gap-7 sm:py-9"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-gold/60 bg-brand-gold/10 font-mono text-xs font-medium text-brand-gold-light">
                {step.index}
              </span>

              <div className="flex-1">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold-light">
                  {step.phase}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-brand-light sm:text-[1.75rem]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xl font-sans text-sm leading-relaxed text-brand-light-muted sm:text-[0.95rem]">
                  {step.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {step.focus.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 font-sans text-xs text-brand-light-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-brand-gold"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
