import { describe, expect, it } from "vitest";

import { contactSchema } from "./schema";

const valid = {
  name: "Gede Yoga",
  subject: "A new website",
  email: "hello@example.com",
  message: "I would like to discuss a project for our team in Bali.",
};

describe("contactSchema", () => {
  it("menerima input valid", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("menolak field wajib yang kosong", () => {
    const result = contactSchema.safeParse({ ...valid, name: "", message: "short" });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((issue) => issue.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("message");
    }
  });

  it("menolak email invalid", () => {
    expect(contactSchema.safeParse({ ...valid, email: "bukan-email" }).success).toBe(false);
  });
});
