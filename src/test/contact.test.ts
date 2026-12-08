import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/contact";

const valid = {
  name: "Aisha Khan",
  email: "aisha@example.com",
  enquiryType: "programme",
  message: "When does the next Tajweed batch start?",
};

describe("contact enquiry rules", () => {
  it("accepts name, email, enquiry type and message without a phone number", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("accepts only the four enquiry types from the brief", () => {
    for (const t of ["programme", "volunteering", "donation", "general"]) {
      expect(enquirySchema.safeParse({ ...valid, enquiryType: t }).success).toBe(true);
    }
    expect(enquirySchema.safeParse({ ...valid, enquiryType: "sales" }).success).toBe(false);
  });

  it("rejects a missing name, an invalid email and an empty message", () => {
    expect(enquirySchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
});
