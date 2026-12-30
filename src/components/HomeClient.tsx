import { lazy, Suspense, useState } from "react";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import type { ServiceOption } from "@/data/services";

const ServiceGrid = lazy(() =>
  import("@/components/sections/ServiceGrid").then((m) => ({
    default: m.ServiceGrid,
  }))
);
const FeatureSection = lazy(() =>
  import("@/components/sections/FeatureSection").then((m) => ({
    default: m.FeatureSection,
  }))
);
const ProcessTimeline = lazy(() =>
  import("@/components/sections/ProcessTimeline").then((m) => ({
    default: m.ProcessTimeline,
  }))
);
const PortfolioShowcase = lazy(() =>
  import("@/components/sections/PortfolioShowcase").then((m) => ({
    default: m.PortfolioShowcase,
  }))
);
const GrowthPhilosophy = lazy(() =>
  import("@/components/sections/GrowthPhilosophy").then((m) => ({
    default: m.GrowthPhilosophy,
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
  return <div id={id} className="min-h-[240px] bg-brand-bg" aria-hidden="true" />;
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
        <HeroSection />

        <Suspense fallback={<SectionPlaceholder id="services" />}>
          <ServiceGrid onChooseService={setSelectedService} />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder id="about" />}>
          <FeatureSection />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder id="process" />}>
          <ProcessTimeline />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder id="portfolio" />}>
          <PortfolioShowcase onChooseService={setSelectedService} />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder />}>
          <GrowthPhilosophy />
        </Suspense>

        <Suspense fallback={<SectionPlaceholder id="faq" />}>
          <FAQAccordion />
        </Suspense>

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
