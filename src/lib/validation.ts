import { z } from "zod";

export const enquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{8,20}$/, "Please enter a valid phone or WhatsApp number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  destination: z
    .string()
    .trim()
    .min(2, "Please select a destination.")
    .max(80),
  package_name: z.string().trim().max(180).optional().or(z.literal("")),
  travel_date: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => {
        if (!val) return true;
        return /^\d{4}-\d{2}-\d{2}$/.test(val);
      },
      { message: "Please select a valid travel date." }
    ),
  travellers: z.coerce
    .number()
    .int("Must be a whole number.")
    .min(1, "At least 1 traveller is required.")
    .max(100, "For groups over 100, please call us directly."),
  days: z.coerce
    .number()
    .int("Must be a whole number.")
    .min(1, "Trip must be at least 1 day.")
    .max(60, "Maximum 60 days per enquiry form."),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  special_requirements: z.string().trim().max(1200).optional().or(z.literal("")),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120),
  phone: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || /^[+\d\s()-]{8,20}$/.test(val),
      { message: "Please enter a valid phone number." }
    ),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  subject: z.string().trim().max(140).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your query.")
    .max(2000),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
