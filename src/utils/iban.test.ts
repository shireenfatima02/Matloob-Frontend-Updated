import { describe, expect, it } from "vitest";
import { formatIban, normalizeIban, ibanIssue } from "./iban";
describe("IBAN entry", () => {
  it("groups pasted numbers without truncation, including partial groups", () => {
    expect(formatIban("sa03 8000 0000 6080 1016 7519")).toBe(
      "SA03 8000 0000 6080 1016 7519",
    );
    expect(formatIban("GB82WEST12345698765432")).toBe(
      "GB82 WEST 1234 5698 7654 32",
    );
  });
  it("normalizes Arabic digits and preserves invalid punctuation for feedback", () => {
    expect(normalizeIban("sa٠٣ ٨٠٠٠")).toBe("SA038000");
    expect(normalizeIban("SA03-8000")).toBe("SA03-8000");
  });
  it("validates country length, BBAN format and checksum", () => {
    expect(ibanIssue("SA0380000000608010167519")).toBe(null);
    expect(ibanIssue("NL91ABNA0417164300")).toBe(null);
    expect(ibanIssue("GB82WEST12345698765432")).toBe(null);
    expect(ibanIssue("SA0380000000608010167518")).toBe("ibanInvalid");
    expect(ibanIssue("SA038000")).toBe("ibanLengthError");
    expect(ibanIssue("ZZ0380000000608010167519")).toBe("ibanCountryError");
    expect(ibanIssue("")).toBe("requiredField");
  });
  it("does not accept an invalid character that would disappear through sanitization", () => {
    expect(ibanIssue("SA03-80000000608010167519")).not.toBe(null);
  });
});
