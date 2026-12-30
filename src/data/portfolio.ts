import type { ServiceOption } from "./services";

export interface PortfolioProject {
  id: string;
  slug: string;
  index: string;
  title: string;
  industry: string;
  statusLabel: "Concept / Demo Project";
  services: string[];
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  mockupType: "clinic" | "saas" | "architecture" | "commerce";
  accentColor: string;
  relatedService: ServiceOption;
}

/**
 * NOTE: Every entry below is intentionally labeled as a "Concept / Demo Project"
 * until real client work and screenshots are supplied.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "aurelia-dental",
    slug: "aurelia-dental-studio",
    index: "01",
    title: "Aurelia Dental Studio",
    industry: "Healthcare & Local Services",
    statusLabel: "Concept / Demo Project",
    services: ["Website Design", "Local SEO", "Enquiry UX"],
    summary:
      "A calm, trust-first booking experience structured to guide local patients cleanly from search discovery to appointment request.",
    challenge:
      "Local service visitors often abandon cluttered clinic websites before finding treatments, hours, or a clear booking action.",
    approach:
      "Organized treatment paths into scannable editorial blocks, paired mobile-first click-to-book prompts with local SEO page architecture, and removed visual noise.",
    deliverables: [
      "Responsive service & treatment architecture",
      "Local SEO metadata & structured headings",
      "Frictionless appointment enquiry flow",
      "Mobile-first sticky action hierarchy",
    ],
    mockupType: "clinic",
    accentColor: "#00D9FF",
    relatedService: "Website Design & Development",
  },
  {
    id: "kinetix-cloud",
    slug: "kinetix-cloud",
    index: "02",
    title: "Kinetix Cloud",
    industry: "B2B SaaS & Analytics",
    statusLabel: "Concept / Demo Project",
    services: ["Landing Page Strategy", "Lead Funnel", "UI Systems"],
    summary:
      "A sharp, high-contrast marketing site and demo-request funnel designed to clarify a complex software product in seconds.",
    challenge:
      "Technical SaaS products frequently lose business buyers under dense feature jargon and buried product proof.",
    approach:
      "Built a progressive visual narrative around interactive dashboard previews, clear outcome-oriented copy, and a streamlined qualification path.",
    deliverables: [
      "Product-led hero & visual dashboard system",
      "Modular landing page component library",
      "Demo request funnel & form UX",
      "Technical SEO & performance foundations",
    ],
    mockupType: "saas",
    accentColor: "#075BFF",
    relatedService: "Lead Generation",
  },
  {
    id: "verve-architects",
    slug: "verve-architects",
    index: "03",
    title: "Verve Architects",
    industry: "Architecture & Interior Studio",
    statusLabel: "Concept / Demo Project",
    services: ["Editorial Web Design", "Performance", "Portfolio UX"],
    summary:
      "An asymmetric editorial showcase prioritizing spatial rhythm, restrained typography, and effortless project exploration.",
    challenge:
      "Heavy image galleries often slow down design studios and distract from the craft behind each project.",
    approach:
      "Designed a disciplined dark-frame grid with generous breathing room, crisp metadata hierarchy, and smooth progressive transitions.",
    deliverables: [
      "Asymmetric portfolio grid system",
      "Structured case study drawer template",
      "Typography & spacing design tokens",
      "Core Web Vitals asset strategy",
    ],
    mockupType: "architecture",
    accentColor: "#FFD21C",
    relatedService: "Business Growth Solutions",
  },
  {
    id: "northstar-roasters",
    slug: "northstar-roasters",
    index: "04",
    title: "Northstar Roasters",
    industry: "Specialty D2C Brand",
    statusLabel: "Concept / Demo Project",
    services: ["Brand Web Experience", "SEO Architecture", "CRO"],
    summary:
      "A conversion-minded brand storefront concept uniting editorial storytelling with frictionless product discovery.",
    challenge:
      "Direct-to-consumer brands struggle to balance atmospheric storytelling with fast, decisive purchasing flows on mobile.",
    approach:
      "Balanced bold hero hierarchy with concise tasting notes, clear subscription cues, and clean category navigation tuned for thumb reach.",
    deliverables: [
      "Conversion-focused storefront layout",
      "Product storytelling & comparison blocks",
      "Search-friendly collection taxonomy",
      "Mobile-optimized navigation flow",
    ],
    mockupType: "commerce",
    accentColor: "#00D9FF",
    relatedService: "SEO & Google Ranking",
  },
];
