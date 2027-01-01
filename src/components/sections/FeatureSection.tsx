const principles = [
  {
    title: "Strategy Before Execution",
    description:
      "Every page, headline, and layout starts with your business goals rather than fleeting visual trends.",
  },
  {
    title: "User-Focused Design",
    description:
      "Structured around how Indian business visitors scan, evaluate credibility, and decide to enquire.",
  },
  {
    title: "Performance-Oriented Engineering",
    description:
      "Clean code, lean assets, and mobile-first layouts keep the site fast and dependable every day.",
  },
  {
    title: "Transparent Communication",
    description:
      "Straightforward scope, clear milestones, and honest guidance with zero inflated promises.",
  },
];

export function FeatureSection() {
  return (
    <section
      id="about"
      className="bg-white py-24 text-brand-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left eyebrow + expressive serif heading */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-gold-deep">
            <span className="h-[1px] w-7 bg-brand-gold" aria-hidden="true" />
            Why Choose Avijit Sarkar
          </p>
          <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-ink sm:text-5xl">
            Your Business Deserves More Than Just a Website.
          </h2>
        </div>

        {/* Right clean editorial prose + hairline principles */}
        <div className="lg:col-span-7">
          <p className="max-w-2xl font-sans text-base leading-relaxed text-brand-ink-muted sm:text-[1.08rem]">
            Good visuals earn a first glance. Thoughtful structure, search
            visibility, and clear enquiry pathways earn trust — and turn online
            attention into real conversations with customers across India.
          </p>

          <dl className="mt-10 grid gap-x-10 gap-y-8 border-t border-black/10 pt-8 sm:grid-cols-2">
            {principles.map((item) => (
              <div key={item.title}>
                <dt className="flex items-center gap-2.5 font-serif text-xl font-semibold text-brand-ink">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold"
                  />
                  {item.title}
                </dt>
                <dd className="mt-2 font-sans text-sm leading-relaxed text-brand-ink-muted">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
