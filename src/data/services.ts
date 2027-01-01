import type { SERVICE_OPTIONS } from "@/lib/contact-schema";

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  ctaLabel: string;
  topAccent: string;
  selectValue: ServiceOption;
}

export const services: ServiceItem[] = [
  {
    id: "web-design-development",
    index: "01",
    title: "Website Design & Development",
    shortTitle: "Custom Web Engineering",
    description:
      "Modern, responsive, conversion-focused websites built to establish credibility and turn visitors into genuine business enquiries.",
    ctaLabel: "Plan Your Website",
    topAccent: "border-t-[#C6A15B]",
    selectValue: "Website Design & Development",
  },
  {
    id: "seo-google-ranking",
    index: "02",
    title: "SEO & Google Search Visibility",
    shortTitle: "Technical & Local SEO",
    description:
      "Improve your organic discoverability across India through semantic structure, technical SEO, keyword architecture, and local search foundations.",
    ctaLabel: "Improve Visibility",
    topAccent: "border-t-[#3F4E5F]",
    selectValue: "SEO & Google Ranking",
  },
  {
    id: "business-growth-solutions",
    index: "03",
    title: "Business Growth Strategy",
    shortTitle: "Digital Direction",
    description:
      "Align messaging, user flow, and digital positioning so your online presence supports real commercial goals instead of guesswork.",
    ctaLabel: "Shape Your Strategy",
    topAccent: "border-t-[#8E7241]",
    selectValue: "Business Growth Solutions",
  },
  {
    id: "lead-generation",
    index: "04",
    title: "Lead Generation & Funnels",
    shortTitle: "Enquiry Acquisition",
    description:
      "Build a structured acquisition experience with focused paths and clear calls-to-action that convert qualified interest into enquiries.",
    ctaLabel: "Build Your Funnel",
    topAccent: "border-t-[#5B6C65]",
    selectValue: "Lead Generation",
  },
  {
    id: "landing-page-cro",
    index: "05",
    title: "Landing Page Design & CRO",
    shortTitle: "Conversion Optimization",
    description:
      "Purpose-built campaign and service landing pages shaped around clear hierarchy, readable proof, and frictionless enquiry forms.",
    ctaLabel: "Optimize Conversions",
    topAccent: "border-t-[#B08D48]",
    selectValue: "Multiple Services / Full Growth Strategy",
  },
  {
    id: "performance-optimization",
    index: "06",
    title: "Performance & Technical Audits",
    shortTitle: "Speed & Accessibility",
    description:
      "Lean codebases, Core Web Vitals optimization, mobile responsiveness, and accessible markup engineered for dependable everyday speed.",
    ctaLabel: "Request an Audit",
    topAccent: "border-t-[#2C3138]",
    selectValue: "Multiple Services / Full Growth Strategy",
  },
];
