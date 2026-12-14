import { z } from "zod";

export const ENQUIRY_TYPES = [
  "Producer / FPO Partnership",
  "Buyer / Sourcing Enquiry",
  "Processing / Value Addition Partnership",
  "Institutional Collaboration",
  "Financial Partnership",
  "General Enquiry",
] as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160, "Email address is too long."),
  phoneNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number is too long.")
    .regex(
      /^[+\d\s().-]+$/,
      "Phone number may contain only digits, spaces, +, -, and parentheses."
    ),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your organisation or cooperative name.")
    .max(160, "Organisation name must be 160 characters or fewer."),
  designation: z
    .string()
    .trim()
    .min(2, "Please enter your role or designation.")
    .max(120, "Designation must be 120 characters or fewer."),
  enquiryType: z.enum(ENQUIRY_TYPES, {
    message: "Please select an enquiry type.",
  }),
  message: z
    .string()
    .trim()
    .min(
      15,
      "Please share a brief overview of your enquiry (at least 15 characters)."
    )
    .max(2500, "Message must be 2,500 characters or fewer."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
