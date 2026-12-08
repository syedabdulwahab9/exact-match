import { z } from "zod";

export const ENQUIRY_TYPES = [
  { value: "programme", label: "Programme enquiry" },
  { value: "volunteering", label: "Volunteering / partnership" },
  { value: "donation", label: "Donation" },
  { value: "general", label: "General question" },
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Email is too long.")
    .email("Please enter a valid email address."),
  phone: z.string().trim().max(30, "Phone number is too long.").optional(),
  enquiryType: z.enum(["programme", "volunteering", "donation", "general"], {
    message: "Please choose an enquiry type.",
  }),
  message: z
    .string()
    .trim()
    .min(1, "Please write your message.")
    .max(2000, "Message must be 2,000 characters or fewer."),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
