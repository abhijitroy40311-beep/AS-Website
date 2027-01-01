import { lazy, Suspense, useState } from "react";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightBand } from "@/components/sections/HighlightBand";
import { CredibilitySection } from "@/components/sections/CredibilitySection";
import { FeatureSection } from "@/components/sections/FeatureSection";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import type { ServiceOption } from "@/data/services";

const PortfolioShowcase = lazy(() =>
  import("@/components/sections/PortfolioShowcase").then((m) => ({
    default: m.PortfolioShowcase,
  }))
);
const ProcessTimeline = lazy(() =>
  import("@/components/sections/ProcessTimeline").then((m) => ({
    default: m.ProcessTimeline,
  }))
);
const PremiumCTABand = lazy(() =>
  import("@/components/sections/PremiumCTABand").then((m) => ({
    default: m.PremiumCTABand,
  }))
);
const FAQAccordion = lazy(() =>
  import("@/components/sections/FAQAccordion").then((m) => ({
    default: m.FAQAccordion,
  }))
);
const CTASection = lazy(() =>
  import("@/components/sections/CTASection").then((m) => ({
    default: m.CTASection,
  }))
);

function SectionPlaceholder({ id }: { id?: string }) {
  return <div id={id} className="min-h-[200px] bg-white" aria-hidden="true" />;
}

export function HomeClient() {
  const [selectedService, setSelectedService] = useState<ServiceOption>(
    "Website Design & Development"
  );

  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main id="main-content" className="relative">
        {/* 1. Hero (Dark Charcoal) */}
        <HeroSection />
        {/* 2. Four-Column Highlight Band (Warm Gold) */}
        <HighlightBand />
        {/* 3. Trust & Credibility Row (White) */}
        <CredibilitySection />
        {/* 4. Positioning / Introduction (White) */}
        <FeatureSection />
        {/* 5. Six-Card Services Grid 3x2 (Light Cream) */}
        <ServiceGrid onChooseService={setSelectedService} />
        {/* 6. Working Process (Dark Charcoal) */}
        <Suspense fallback={<SectionPlaceholder id="process" />}>
          <ProcessTimeline />
        </Suspense>
        {/* 7. Selected Digital Experiences (White) */}
        <Suspense fallback={<SectionPlaceholder id="portfolio" />}>
          <PortfolioShowcase onChooseService={setSelectedService} />
        </Suspense>
        {/* 8. Premium CTA Band (Warm Gold Gradient) */}
        <Suspense fallback={<SectionPlaceholder />}>
          <PremiumCTABand />
        </Suspense>
        {/* 9. FAQ (Light Cream) */}
        <Suspense fallback={<SectionPlaceholder id="faq" />}>
          <FAQAccordion />
        </Suspense>
        {/* 10. Split Contact Form (White + Light Beige Container) */}
        <Suspense fallback={<SectionPlaceholder id="contact" />}>
          <CTASection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
