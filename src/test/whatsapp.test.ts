import { expect, it } from "vitest";
import { enquiryId, lines } from "@/lib/whatsapp";
it("formats id and omits empty fields", () => {
  expect(enquiryId("2026-12-23")).toMatch(/^SEA-20261223-[A-Z0-9]{4}$/);
  expect(lines(["B2B Enquiry"], [["Name", ""], ["City", "Kochi"]])).toBe("B2B Enquiry\nCity: Kochi");
});
