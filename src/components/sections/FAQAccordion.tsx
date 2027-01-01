import { useState } from "react";
import { Plus } from "lucide-react";
import { faqItems } from "@/data/faq";
import { cn } from "@/lib/cn";

export function FAQAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="border-t border-black/8 bg-brand-cream py-24 text-brand-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-gold-deep">
            <span className="h-[1px] w-7 bg-brand-gold" aria-hidden="true" />
            FAQ
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-ink sm:text-5xl">
            Frequently Asked Questions.
          </h2>
          <p className="mt-4 max-w-sm font-sans text-base leading-relaxed text-brand-ink-muted">
            Clear answers about custom websites, SEO visibility, timelines, and
            starting a project.
          </p>
        </div>

        <div className="divide-y divide-black/12 border-y border-black/12 lg:col-span-7">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-brand-gold-deep"
                >
                  <span className="font-serif text-xl font-semibold text-brand-ink sm:text-2xl">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/20 text-brand-ink transition-all duration-300",
                      isOpen && "rotate-45 border-brand-gold bg-brand-gold text-brand-dark"
                    )}
                    aria-hidden="true"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-6"
                  >
                    <p className="max-w-2xl font-sans text-sm leading-relaxed text-brand-ink-muted sm:text-[0.95rem]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
