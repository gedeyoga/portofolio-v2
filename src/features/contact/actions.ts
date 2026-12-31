"use server";

import { contactSchema, type ContactState, type ContactValues } from "./schema";

function readValues(formData: FormData): ContactValues {
  return {
    name: String(formData.get("name") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
}

/**
 * Server Action validasi Zod. Mode stub: tidak ada pengiriman nyata, status
 * harus terlihat jelas agar tidak dianggap sukses.
 */
export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = readValues(formData);
  const parsed = contactSchema.safeParse({
    ...values,
    website: String(formData.get("website") ?? ""),
  });

  if (!parsed.success) {
    const errors: Record<string, string[]> = {};

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string") {
        errors[field] = [...(errors[field] ?? []), issue.message];
      }
    }

    return {
      status: "error",
      message: "Please fix the fields below.",
      errors,
      values,
    };
  }

  return {
    status: "stub",
    message: "Thanks — form is not connected yet.",
  };
}
