import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowUpRight, CheckCircle2, Info, Loader2 } from "lucide-react";
import { contactSchema, SERVICE_OPTIONS } from "@/lib/contact-schema";
import type { ServiceOption } from "@/data/services";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

interface ContactFormProps {
  selectedService: ServiceOption;
  onServiceChange: (value: ServiceOption) => void;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

export function ContactForm({
  selectedService,
  onServiceChange,
}: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [formRenderedAt, setFormRenderedAt] = useState<number>(0);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  useEffect(() => {
    setFormRenderedAt(Date.now());
  }, []);

  const clearFieldError = (field: string) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState({ status: "idle" });

    const payload = {
      fullName,
      email,
      businessName,
      service: selectedService,
      details,
      website,
      formRenderedAt: formRenderedAt || Date.now(),
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setSubmitState({
        status: "error",
        message: "Please fix the highlighted fields before sending your enquiry.",
      });
      return;
    }

    if (website.length > 0) {
      setSubmitState({
        status: "error",
        message: "Enquiry could not be processed.",
      });
      return;
    }

    if (Date.now() - (formRenderedAt || Date.now()) < 1200) {
      setSubmitState({
        status: "error",
        message: "Submission was sent too quickly. Please take a moment and try again.",
      });
      return;
    }

    setFieldErrors({});

    // Honest unconfigured check — never pretends to submit without a real endpoint
    if (!siteConfig.contactFormEndpoint) {
      setSubmitState({
        status: "unconfigured",
        message:
          "Live form delivery is not connected yet. Set VITE_CONTACT_FORM_ENDPOINT (e.g. Formspree, Web3Forms, or your backend API URL) to enable real submissions.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch(siteConfig.contactFormEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: parsed.data.fullName,
          email: parsed.data.email,
          businessName: parsed.data.businessName,
          service: parsed.data.service,
          details: parsed.data.details,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
      } | null;

      if (response.ok && data?.ok !== false) {
        setSubmitState({
          status: "success",
          message:
            data?.message ||
            "Your enquiry has been delivered. Thank you for reaching out.",
        });
        setFullName("");
        setEmail("");
        setBusinessName("");
        setDetails("");
        setWebsite("");
        setFormRenderedAt(Date.now());
        return;
      }

      setSubmitState({
        status: "error",
        message:
          data?.message ||
          "Your enquiry could not be submitted right now. Please try again later.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Unable to reach the form service. Please check your connection and try again.",
      });
    }
  };

  const inputBase =
    "mt-2 w-full rounded-xl border bg-[#040c1e] px-4 py-3 text-sm text-white placeholder:text-brand-muted/55 transition-colors focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/25";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/12 bg-gradient-to-b from-[#081734]/92 to-[#040a18]/98 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.45)] sm:p-8 lg:p-9"
    >
      {/* Honeypot field hidden from legitimate users and assistive tech */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted"
          >
            Full Name <span className="text-brand-yellow">*</span>
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError("fullName");
            }}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "error-full-name" : undefined}
            placeholder="Your full name"
            className={cn(
              inputBase,
              fieldErrors.fullName ? "border-rose-400/70" : "border-white/14"
            )}
          />
          {fieldErrors.fullName && (
            <p id="error-full-name" className="mt-1.5 text-xs text-rose-300">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted"
          >
            Email Address <span className="text-brand-yellow">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            placeholder="you@company.com"
            className={cn(
              inputBase,
              fieldErrors.email ? "border-rose-400/70" : "border-white/14"
            )}
          />
          {fieldErrors.email && (
            <p id="error-email" className="mt-1.5 text-xs text-rose-300">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-business"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted"
          >
            Business Name
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            autoComplete="organization"
            value={businessName}
            onChange={(e) => {
              setBusinessName(e.target.value);
              clearFieldError("businessName");
            }}
            placeholder="Optional"
            className={cn(
              inputBase,
              fieldErrors.businessName ? "border-rose-400/70" : "border-white/14"
            )}
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted"
          >
            Service Interested In <span className="text-brand-yellow">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={selectedService}
            onChange={(e) => {
              onServiceChange(e.target.value as ServiceOption);
              clearFieldError("service");
            }}
            aria-invalid={Boolean(fieldErrors.service)}
            className={cn(
              inputBase,
              "appearance-none",
              fieldErrors.service ? "border-rose-400/70" : "border-white/14"
            )}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-[#071329] text-white">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-details"
          className="block font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted"
        >
          Project Details <span className="text-brand-yellow">*</span>
        </label>
        <textarea
          id="contact-details"
          name="details"
          required
          rows={4}
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
            clearFieldError("details");
          }}
          aria-invalid={Boolean(fieldErrors.details)}
          aria-describedby={fieldErrors.details ? "error-details" : undefined}
          placeholder="Tell me about your business, goals, and what you would like to improve..."
          className={cn(
            inputBase,
            "resize-y",
            fieldErrors.details ? "border-rose-400/70" : "border-white/14"
          )}
        />
        {fieldErrors.details && (
          <p id="error-details" className="mt-1.5 text-xs text-rose-300">
            {fieldErrors.details}
          </p>
        )}
      </div>

      {/* Honest submission status banner */}
      {submitState.status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{submitState.message}</span>
        </div>
      )}

      {submitState.status === "unconfigured" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-brand-yellow/40 bg-brand-yellow/10 px-4 py-3 text-sm text-brand-yellow"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Backend not connected yet</p>
            <p className="mt-1 text-xs leading-relaxed text-white/85">
              {submitState.message}
            </p>
          </div>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-100"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          <span>{submitState.message}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-7 py-3.5 text-sm font-semibold text-brand-bg transition-all hover:bg-[#ffe055] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {submitState.status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Enquiry...
            </>
          ) : (
            <>
              Start a Conversation
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <p className="text-xs text-brand-muted">
          Protected against spam. Read the{" "}
          <Link
            to="/privacy"
            className="text-brand-cyan underline decoration-brand-cyan/40 underline-offset-4 hover:decoration-brand-cyan"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
