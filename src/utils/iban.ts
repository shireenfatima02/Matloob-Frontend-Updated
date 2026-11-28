import { isValidIBAN, getCountrySpecifications } from "ibantools";

export function normalizeIban(value: string): string {
  return value
    .replace(/[٠-٩۰-۹]/g, (char) =>
      String(char.charCodeAt(0) - (char >= "۰" ? 0x6f0 : 0x660)),
    )
    .replace(/\s/g, "")
    .toUpperCase();
}
export function formatIban(value: string): string {
  return (
    normalizeIban(value)
      .match(/.{1,4}/g)
      ?.join(" ") ?? ""
  );
}
export function ibanIssue(
  value: string,
):
  | "requiredField"
  | "ibanCountryError"
  | "ibanLengthError"
  | "ibanInvalid"
  | null {
  const iban = normalizeIban(value);
  if (!iban) return "requiredField";
  if (
    !/^[A-Z]{2}/.test(iban) ||
    !getCountrySpecifications()[iban.slice(0, 2)]?.IBANRegistry
  )
    return "ibanCountryError";
  if (iban.length !== getCountrySpecifications()[iban.slice(0, 2)].chars)
    return "ibanLengthError";
  return isValidIBAN(iban) ? null : "ibanInvalid";
}
export function ibanExpectedLength(value: string) {
  return getCountrySpecifications()[normalizeIban(value).slice(0, 2)]?.chars;
}
