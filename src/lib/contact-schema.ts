export const SERVICE_OPTIONS = [
  "Website Design & Development",
  "SEO & Google Ranking",
  "Business Growth Solutions",
  "Lead Generation",
  "Multiple Services / Full Growth Strategy",
] as const;

export type ServiceOptionValue = (typeof SERVICE_OPTIONS)[number];

export interface ContactFormValues {
  fullName: string;
  email: string;
  businessName: string;
  service: ServiceOptionValue;
  details: string;
  /** Honeypot field — must remain empty for legitimate submissions */
  website: string;
  /** Timestamp when the form was rendered on client for basic bot-speed heuristic */
  formRenderedAt?: number;
}

export interface ContactValidationIssue {
  path: [keyof ContactFormValues];
  message: string;
}

export type ContactParseResult =
  | { success: true; data: ContactFormValues }
  | { success: false; error: { issues: ContactValidationIssue[] } };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Zero-dependency strict contact form validator.
 * Replaces `zod` to eliminate GHSA-mrhx-c7xc-m3w5 and trim ~55 kB from the client bundle.
 */
export const contactSchema = {
  safeParse(input: unknown): ContactParseResult {
    const raw =
      input && typeof input === "object" ? (input as Record<string, unknown>) : {};
    const issues: ContactValidationIssue[] = [];

    const fullName = typeof raw.fullName === "string" ? raw.fullName.trim() : "";
    if (fullName.length < 2) {
      issues.push({
        path: ["fullName"],
        message: "Please enter your full name (at least 2 characters).",
      });
    } else if (fullName.length > 100) {
      issues.push({
        path: ["fullName"],
        message: "Full name must be 100 characters or fewer.",
      });
    }

    const email = typeof raw.email === "string" ? raw.email.trim() : "";
    if (!EMAIL_PATTERN.test(email)) {
      issues.push({
        path: ["email"],
        message: "Please enter a valid email address.",
      });
    } else if (email.length > 180) {
      issues.push({
        path: ["email"],
        message: "Email address must be 180 characters or fewer.",
      });
    }

    const businessName =
      typeof raw.businessName === "string" ? raw.businessName.trim() : "";
    if (businessName.length > 120) {
      issues.push({
        path: ["businessName"],
        message: "Business name must be 120 characters or fewer.",
      });
    }

    const rawService = typeof raw.service === "string" ? raw.service : "";
    const isValidService = (SERVICE_OPTIONS as readonly string[]).includes(rawService);
    if (!isValidService) {
      issues.push({
        path: ["service"],
        message: "Please select a service you are interested in.",
      });
    }

    const details = typeof raw.details === "string" ? raw.details.trim() : "";
    if (details.length < 20) {
      issues.push({
        path: ["details"],
        message: "Please share a few details about your goals (at least 20 characters).",
      });
    } else if (details.length > 3000) {
      issues.push({
        path: ["details"],
        message: "Project details must be 3,000 characters or fewer.",
      });
    }

    const website = typeof raw.website === "string" ? raw.website : "";
    if (website.length > 0) {
      issues.push({
        path: ["website"],
        message: "Enquiry could not be processed.",
      });
    }

    const formRenderedAt =
      typeof raw.formRenderedAt === "number" &&
      Number.isInteger(raw.formRenderedAt) &&
      raw.formRenderedAt > 0
        ? raw.formRenderedAt
        : undefined;

    if (issues.length > 0) {
      return { success: false, error: { issues } };
    }

    return {
      success: true,
      data: {
        fullName,
        email,
        businessName,
        service: rawService as ServiceOptionValue,
        details,
        website,
        formRenderedAt,
      },
    };
  },
};
