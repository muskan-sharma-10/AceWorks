"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Info,
  Loader2,
} from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
  ENQUIRY_TYPES,
} from "@/lib/contact-schema";
import { CONTACT_PLACEHOLDERS } from "@/data/site-content";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  isServiceConfigured: boolean;
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

export function ContactForm({ isServiceConfigured }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [submissionState, setSubmissionState] = useState<SubmissionState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      businessEmail: "",
      phoneNumber: "",
      organisation: "",
      designation: "",
      enquiryType: "Producer / FPO Partnership",
      message: "",
    },
  });

  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (
      typeParam &&
      (ENQUIRY_TYPES as readonly string[]).includes(typeParam)
    ) {
      setValue("enquiryType", typeParam as ContactFormValues["enquiryType"]);
    }
  }, [searchParams, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmissionState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.status === 503 || payload.configured === false) {
        setSubmissionState({
          status: "unconfigured",
          message:
            payload.error ||
            "Form submission service is not yet connected. Please configure CONTACT_FORM_ENDPOINT to enable submissions.",
        });
        return;
      }

      if (!response.ok || !payload.ok) {
        setSubmissionState({
          status: "error",
          message:
            payload.error ||
            "We could not transmit your enquiry right now. Please review your details or reach out directly.",
        });
        return;
      }

      setSubmissionState({
        status: "success",
        message:
          payload.message ||
          "Your business enquiry has been submitted to our team.",
      });
      reset();
    } catch {
      setSubmissionState({
        status: "error",
        message:
          "Network error while sending your enquiry. Please verify your connection or use our direct contact channels.",
      });
    }
  };

  const inputBaseClass =
    "w-full rounded-sm border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 transition-colors focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest";

  return (
    <div className="bg-white border border-forest/12 rounded-sm p-7 sm:p-10 shadow-card">
      {!isServiceConfigured && (
        <div
          role="status"
          className="mb-7 flex items-start gap-3 rounded-sm border border-gold/50 bg-cream p-4 text-sm text-charcoal/85"
        >
          <Info
            className="h-4 w-4 text-gold-muted mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-forest">
              Submission Endpoint Not Yet Connected
            </p>
            <p className="mt-1 text-xs sm:text-sm text-charcoal/75 leading-relaxed">
              This form validates all inputs client- and server-side, and can be
              connected via{" "}
              <code className="font-mono text-xs bg-white px-1.5 py-0.5 border border-forest/10 rounded-sm">
                CONTACT_FORM_ENDPOINT
              </code>
              . Until an endpoint is configured, submissions are not transmitted
              automatically.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
            >
              Full Name <span className="text-gold">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.fullName)}
              {...register("fullName")}
              className={cn(
                inputBaseClass,
                errors.fullName ? "border-red-600" : "border-forest/20"
              )}
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Business Email */}
          <div>
            <label
              htmlFor="businessEmail"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
            >
              Business Email <span className="text-gold">*</span>
            </label>
            <input
              id="businessEmail"
              type="email"
              autoComplete="email"
              placeholder="name@organisation.com"
              aria-invalid={Boolean(errors.businessEmail)}
              {...register("businessEmail")}
              className={cn(
                inputBaseClass,
                errors.businessEmail ? "border-red-600" : "border-forest/20"
              )}
            />
            {errors.businessEmail && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.businessEmail.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Phone Number */}
          <div>
            <label
              htmlFor="phoneNumber"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
            >
              Phone Number <span className="text-gold">*</span>
            </label>
            <input
              id="phoneNumber"
              type="tel"
              autoComplete="tel"
              placeholder="+00 000 000 0000"
              aria-invalid={Boolean(errors.phoneNumber)}
              {...register("phoneNumber")}
              className={cn(
                inputBaseClass,
                errors.phoneNumber ? "border-red-600" : "border-forest/20"
              )}
            />
            {errors.phoneNumber && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          {/* Organisation */}
          <div>
            <label
              htmlFor="organisation"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
            >
              Organisation <span className="text-gold">*</span>
            </label>
            <input
              id="organisation"
              type="text"
              autoComplete="organization"
              placeholder="FPO, Enterprise, or Buyer Name"
              aria-invalid={Boolean(errors.organisation)}
              {...register("organisation")}
              className={cn(
                inputBaseClass,
                errors.organisation ? "border-red-600" : "border-forest/20"
              )}
            />
            {errors.organisation && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.organisation.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Designation */}
          <div>
            <label
              htmlFor="designation"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
            >
              Designation <span className="text-gold">*</span>
            </label>
            <input
              id="designation"
              type="text"
              autoComplete="organization-title"
              placeholder="Role or Title"
              aria-invalid={Boolean(errors.designation)}
              {...register("designation")}
              className={cn(
                inputBaseClass,
                errors.designation ? "border-red-600" : "border-forest/20"
              )}
            />
            {errors.designation && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.designation.message}
              </p>
            )}
          </div>

          {/* Enquiry Type */}
          <div>
            <label
              htmlFor="enquiryType"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
            >
              Enquiry Type <span className="text-gold">*</span>
            </label>
            <select
              id="enquiryType"
              aria-invalid={Boolean(errors.enquiryType)}
              {...register("enquiryType")}
              className={cn(
                inputBaseClass,
                errors.enquiryType ? "border-red-600" : "border-forest/20"
              )}
            >
              {ENQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.enquiryType && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errors.enquiryType.message}
              </p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
          >
            Message <span className="text-gold">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Share your commodity focus, FPO or buyer context, quality specifications, or partnership objectives."
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
            className={cn(
              inputBaseClass,
              "min-h-[130px] resize-y",
              errors.message ? "border-red-600" : "border-forest/20"
            )}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-700" role="alert">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Submission Feedback */}
        {submissionState.status === "unconfigured" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-sm border border-gold bg-cream p-4 text-sm text-charcoal"
          >
            <AlertCircle
              className="h-5 w-5 text-gold-muted mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-forest">
                Submission Service Not Yet Connected
              </p>
              <p className="mt-1 text-charcoal/80 leading-relaxed">
                {submissionState.message}
              </p>
              {(CONTACT_PLACEHOLDERS.email || CONTACT_PLACEHOLDERS.phone) && (
                <p className="mt-2 text-xs text-charcoal/70">
                  {CONTACT_PLACEHOLDERS.email && (
                    <>
                      Email:{" "}
                      <a
                        href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                        className="font-medium text-forest underline underline-offset-2 hover:text-olive"
                      >
                        {CONTACT_PLACEHOLDERS.email}
                      </a>
                    </>
                  )}
                  {CONTACT_PLACEHOLDERS.email && CONTACT_PLACEHOLDERS.phone && " | "}
                  {CONTACT_PLACEHOLDERS.phone && (
                    <>
                      Phone:{" "}
                      <a
                        href={`tel:${CONTACT_PLACEHOLDERS.phone.replace(/\s+/g, "")}`}
                        className="font-medium text-forest underline underline-offset-2 hover:text-olive"
                      >
                        {CONTACT_PLACEHOLDERS.phone}
                      </a>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>
        )}

        {submissionState.status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-sm border border-red-300 bg-red-50 p-4 text-sm text-red-900"
          >
            <AlertCircle
              className="h-5 w-5 text-red-700 mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Unable to Submit</p>
              <p className="mt-1">{submissionState.message}</p>
            </div>
          </div>
        )}

        {submissionState.status === "success" && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-sm border border-olive bg-cream p-4 text-sm text-forest"
          >
            <CheckCircle2
              className="h-5 w-5 text-forest mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Enquiry Received</p>
              <p className="mt-1 text-charcoal/80">{submissionState.message}</p>
            </div>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={submissionState.status === "submitting"}
            className="group inline-flex items-center justify-center gap-2.5 bg-forest px-8 py-4 text-sm font-semibold text-white rounded-sm transition-all duration-300 hover:bg-forest-deep disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {submissionState.status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Enquiry</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
