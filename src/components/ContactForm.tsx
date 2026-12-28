"use client";

import { useState, FormEvent } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Loader2,
} from "lucide-react";
import { SERVICES, getWhatsAppUrl } from "@/lib/data";

interface ContactFormProps {
  defaultService?: string;
  compact?: boolean;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  location?: string;
  message?: string;
}

export function ContactForm({
  defaultService = "",
  compact = false,
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    phone: "",
    email: "",
    service: defaultService,
    location: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    const cleanPhone = values.phone.replace(/[\s\-+()]/g, "");
    if (!cleanPhone || !/^\d{10,13}$/.test(cleanPhone)) {
      next.phone = "Please enter a valid 10-digit phone number.";
    }
    if (
      values.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.service) {
      next.service = "Please select a service category.";
    }
    if (!values.location.trim()) {
      next.location = "Please enter your project location in Pune.";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = "Please describe your requirement (at least 10 characters).";
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setSubmittedData({ ...values });
      setStatus("success");
      setValues({
        fullName: "",
        phone: "",
        email: "",
        service: defaultService,
        location: "",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  const buildWhatsAppSummary = (data: FormValues) => {
    return `Hello BV Construction,\n\nI would like to request a quote:\n• Name: ${data.fullName}\n• Phone: ${data.phone}\n• Email: ${data.email || "Not provided"}\n• Service: ${data.service}\n• Location: ${data.location}\n• Requirement: ${data.message}`;
  };

  if (status === "success" && submittedData) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-7 text-center sm:p-9">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-navy">
          Enquiry Received Successfully
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal/80">
          Thank you, <strong>{submittedData.fullName}</strong>. Your enquiry for{" "}
          <strong>{submittedData.service}</strong> in{" "}
          <strong>{submittedData.location}</strong> has been validated and
          recorded in demo mode. Connect an email/CRM endpoint before going live.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={getWhatsAppUrl(buildWhatsAppSummary(submittedData))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5a] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Send Details on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setSubmittedData(null);
            }}
            className="inline-flex w-full items-center justify-center rounded-md border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-concrete-light sm:w-auto"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>
            {Object.keys(errors).length > 0
              ? "Please review the highlighted fields below and try again."
              : "Something went wrong while submitting your enquiry. Please try again or reach us via WhatsApp."}
          </span>
        </div>
      )}

      <div className={`grid grid-cols-1 gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
          >
            Full Name <span className="text-orange-brand">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:ring-2 ${
              errors.fullName
                ? "border-red-400 focus:ring-red-200"
                : "border-concrete-dark/70 focus:border-navy focus:ring-orange-brand/30"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
          >
            Phone Number <span className="text-orange-brand">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g. 98765 43210"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:ring-2 ${
              errors.phone
                ? "border-red-400 focus:ring-red-200"
                : "border-concrete-dark/70 focus:border-navy focus:ring-orange-brand/30"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        {/* Email Address */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com (optional)"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-400 focus:ring-red-200"
                : "border-concrete-dark/70 focus:border-navy focus:ring-orange-brand/30"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Select Service */}
        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
          >
            Select Service <span className="text-orange-brand">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(e) => handleChange("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 ${
              errors.service
                ? "border-red-400 focus:ring-red-200"
                : "border-concrete-dark/70 focus:border-navy focus:ring-orange-brand/30"
            }`}
          >
            <option value="">Choose a service category...</option>
            {SERVICES.map((service) => (
              <option key={service.id} value={service.title}>
                {service.number}. {service.title}
              </option>
            ))}
            <option value="Multiple Services / General Enquiry">
              Multiple Services / General Enquiry
            </option>
          </select>
          {errors.service && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.service}</p>
          )}
        </div>
      </div>

      {/* Project Location */}
      <div>
        <label
          htmlFor="location"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
        >
          Project Location <span className="text-orange-brand">*</span>
        </label>
        <input
          id="location"
          name="location"
          type="text"
          placeholder="Area / locality in Pune (e.g. Baner, Wakad, Kothrud, Hadapsar)"
          value={values.location}
          onChange={(e) => handleChange("location", e.target.value)}
          aria-invalid={Boolean(errors.location)}
          className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:ring-2 ${
            errors.location
              ? "border-red-400 focus:ring-red-200"
              : "border-concrete-dark/70 focus:border-navy focus:ring-orange-brand/30"
          }`}
        />
        {errors.location && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.location}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
        >
          Message / Project Details <span className="text-orange-brand">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          placeholder="Briefly describe your property type, issue or project scope..."
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className={`w-full resize-none rounded-md border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:ring-2 ${
            errors.message
              ? "border-red-400 focus:ring-red-200"
              : "border-concrete-dark/70 focus:border-navy focus:ring-orange-brand/30"
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-orange-brand px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-orange-hover disabled:opacity-70 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Enquiry
              <Send className="h-4 w-4" />
            </>
          )}
        </button>

        <span className="text-xs text-charcoal/60">
          Or reach out directly on WhatsApp for quick coordination.
        </span>
      </div>
    </form>
  );
}
