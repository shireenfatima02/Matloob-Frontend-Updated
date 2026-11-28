import { describe, expect, it } from "vitest";
import { normalizeOtpDigits } from "./digits";
import {
  isPreviewFileAllowed,
  PREVIEW_MAX_FILE_BYTES,
} from "./file-validation";
import { authPreviewSchema } from "../schemas/auth.schema";
describe("bilingual OTP input", () => {
  it("normalizes Arabic and Persian numerals without accepting other characters", () => {
    expect(normalizeOtpDigits("٠١٢٣٤٥")).toBe("012345");
    expect(normalizeOtpDigits("۰۱۲۳۴۵")).toBe("012345");
    expect(normalizeOtpDigits("code: 123 456")).toBe("123456");
  });
});
describe("local file selection constraints", () => {
  it("accepts the size boundary and case-insensitive supported extensions", () =>
    expect(
      isPreviewFileAllowed({
        name: "REPORT.PDF",
        size: PREVIEW_MAX_FILE_BYTES,
      }),
    ).toBe(true));
  it("rejects oversize and unsupported files", () => {
    expect(
      isPreviewFileAllowed({
        name: "report.pdf",
        size: PREVIEW_MAX_FILE_BYTES + 1,
      }),
    ).toBe(false);
    expect(isPreviewFileAllowed({ name: "report.pdf.exe", size: 100 })).toBe(
      false,
    );
  });
});
describe("form validation remains separate from unrestricted preview navigation", () => {
  it("rejects invalid email and mismatched passwords", () => {
    expect(
      authPreviewSchema.safeParse({
        email: "invalid",
        password: "one",
        confirmPassword: "two",
      }).success,
    ).toBe(false);
  });
  it("permits matching presentation values without inventing backend password rules", () => {
    expect(
      authPreviewSchema.safeParse({
        email: "preview@example.com",
        password: "preview",
        confirmPassword: "preview",
      }).success,
    ).toBe(true);
  });
});
