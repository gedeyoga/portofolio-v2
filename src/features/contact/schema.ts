import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80),
  subject: z.string().trim().min(3, "Please enter at least 3 characters.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters.")
    .max(2000, "Please keep the message under 2000 characters."),
  // Honeypot: harus kosong. Disembunyikan dengan sr-only, bukan display:none.
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactValues = Pick<ContactInput, "name" | "subject" | "email" | "message">;

export type ContactState = {
  status: "idle" | "error" | "stub";
  message?: string;
  errors?: Record<string, string[]>;
  values?: ContactValues;
};

export const initialContactState: ContactState = { status: "idle" };
