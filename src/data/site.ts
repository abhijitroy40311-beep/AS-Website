export const siteConfig = {
  brandName: "Avijit Sarkar",
  title: "Web Designer & Digital Growth Expert",
  tagline: "Grow Online. Grow Bigger.",
  trustLine: "Creative Thinking. Strategic Execution. Measurable Growth.",
  description:
    "Professional websites and intelligent digital growth strategies designed to help businesses attract attention, generate enquiries, and build a stronger online presence.",
  siteUrl: (import.meta.env.VITE_SITE_URL ?? "").trim(),
  contactFormEndpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? "").trim(),
  contact: {
    email: (import.meta.env.VITE_CONTACT_EMAIL ?? "").trim(),
    phone: (import.meta.env.VITE_CONTACT_PHONE ?? "+91 7439 423 488").trim(),
    whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER ?? "+91 7439 423 488").trim(),
  },
  socials: [
    { label: "LinkedIn", href: (import.meta.env.VITE_SOCIAL_LINKEDIN ?? "").trim() },
    { label: "Instagram", href: (import.meta.env.VITE_SOCIAL_INSTAGRAM ?? "").trim() },
    { label: "X / Twitter", href: (import.meta.env.VITE_SOCIAL_X ?? "").trim() },
    { label: "GitHub", href: (import.meta.env.VITE_SOCIAL_GITHUB ?? "").trim() },
  ],
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
