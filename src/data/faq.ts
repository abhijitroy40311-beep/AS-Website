export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "services-provided",
    question: "What services do you provide?",
    answer:
      "I focus on four connected areas: custom Website Design & Development, SEO & Google Ranking, Business Growth Solutions, and Lead Generation. Every engagement is structured around helping your business present itself clearly and convert visitors into enquiries.",
  },
  {
    id: "custom-websites",
    question: "Do you create custom websites?",
    answer:
      "Yes. Rather than forcing your brand into a generic template, I design and build custom, responsive websites shaped around your positioning, audience, content hierarchy, and conversion goals.",
  },
  {
    id: "google-visibility",
    question: "Can you help improve my Google visibility?",
    answer:
      "I build strong technical and on-page SEO foundations—clean semantic structure, keyword-aligned content hierarchy, local SEO signals, metadata, sitemaps, and performance best practices—to help potential customers discover your business organically. Specific ranking positions cannot be guaranteed, as search algorithms evolve continuously.",
  },
  {
    id: "development-process",
    question: "How does your website development process work?",
    answer:
      "Work follows four transparent stages: Discover (business goals and audience), Strategize (structure, SEO, and conversion plan), Create (custom design, engineering, and testing), and Grow (launch, performance review, and continuous refinement).",
  },
  {
    id: "ongoing-support",
    question: "Do you provide ongoing website support?",
    answer:
      "Yes. After launch, ongoing support is available for performance monitoring, content and layout refinements, SEO improvements, landing page updates, and technical maintenance as your business grows.",
  },
  {
    id: "get-started",
    question: "How can I get started?",
    answer:
      "Use the enquiry form in the Contact section below to share a brief overview of your business, the service you are interested in, and what you want to achieve. Once reviewed, we can outline the right next step and scope.",
  },
];
