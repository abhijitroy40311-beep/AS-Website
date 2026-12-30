import type { SERVICE_OPTIONS } from "@/lib/contact-schema";

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  features: string[];
  ctaLabel: string;
  accent: "blue" | "cyan" | "yellow" | "hybrid";
  layoutSpan: "wide" | "compact";
  selectValue: ServiceOption;
}

export const services: ServiceItem[] = [
  {
    id: "web-design-development",
    index: "01",
    title: "Website Design & Development",
    shortTitle: "Web Engineering",
    description:
      "Modern, responsive, conversion-focused websites that establish credibility and turn visitors into potential customers.",
    features: [
      "Custom Website Design",
      "Responsive Development",
      "Landing Page Development",
      "Performance Optimization",
      "Conversion-Focused UX",
    ],
    ctaLabel: "Plan Your Website",
    accent: "blue",
    layoutSpan: "wide",
    selectValue: "Website Design & Development",
  },
  {
    id: "seo-google-ranking",
    index: "02",
    title: "SEO & Google Ranking",
    shortTitle: "Search Visibility",
    description:
      "Improve your online visibility and help potential customers discover your business through strategic search engine optimization.",
    features: [
      "Technical SEO",
      "On-Page SEO",
      "Keyword Research",
      "Local SEO",
      "SEO Performance Monitoring",
    ],
    ctaLabel: "Improve Visibility",
    accent: "cyan",
    layoutSpan: "compact",
    selectValue: "SEO & Google Ranking",
  },
  {
    id: "business-growth-solutions",
    index: "03",
    title: "Business Growth Solutions",
    shortTitle: "Growth Strategy",
    description:
      "Build a stronger digital presence through thoughtful strategy, performance optimization, and intelligent digital solutions.",
    features: [
      "Digital Strategy",
      "Website Optimization",
      "Growth Consulting",
      "Performance Analysis",
      "Digital Experience Improvement",
    ],
    ctaLabel: "Shape Your Strategy",
    accent: "yellow",
    layoutSpan: "compact",
    selectValue: "Business Growth Solutions",
  },
  {
    id: "lead-generation",
    index: "04",
    title: "Lead Generation",
    shortTitle: "Acquisition Funnels",
    description:
      "Build a structured customer acquisition experience that helps attract relevant prospects and convert interest into enquiries.",
    features: [
      "Landing Page Strategy",
      "Lead Generation Funnels",
      "Conversion Optimization",
      "Enquiry Form Optimization",
      "Performance Tracking",
    ],
    ctaLabel: "Build Your Funnel",
    accent: "hybrid",
    layoutSpan: "wide",
    selectValue: "Lead Generation",
  },
];
