import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";
import { normalizeOtpDigits } from "./digits";

export const phoneCountries = getCountries();
export function phoneCountry(value?: string): CountryCode {
  return phoneCountries.includes(value as CountryCode)
    ? (value as CountryCode)
    : "SA";
}

export function joinPhone(country: CountryCode, national: string) {
  const digits = normalizeOtpDigits(national);
  return digits ? `+${getCountryCallingCode(country)} ${digits}` : "";
}

/** Preserve partial national input; detect a country when a full international number is pasted. */
export function splitPhone(value: string, country: CountryCode) {
  const callingCode = getCountryCallingCode(country);
  if (value.startsWith(`+${callingCode} `))
    return {
      country,
      national: normalizeOtpDigits(value.slice(callingCode.length + 2)),
    };
  const digits = normalizeOtpDigits(value);
  if (value.trim().startsWith("+") || digits.startsWith("00")) {
    const international = `+${digits.startsWith("00") ? digits.slice(2) : digits}`;
    const parsed = parsePhoneNumberFromString(international);
    if (parsed?.country)
      return {
        country: parsed.country,
        national: String(parsed.nationalNumber),
      };
    const match = [...phoneCountries]
      .sort(
        (a, b) =>
          getCountryCallingCode(b).length - getCountryCallingCode(a).length,
      )
      .find((item) =>
        international.startsWith(`+${getCountryCallingCode(item)}`),
      );
    if (match) {
      const code = getCountryCallingCode(match);
      return {
        country: code === callingCode ? country : match,
        national: international.slice(code.length + 1),
      };
    }
  }
  return { country, national: digits };
}

/** Shared boundary for future requests: exactly one space after the calling code. */
export function formatPhoneForApi(value: string, country: CountryCode = "SA") {
  const parts = splitPhone(value, country);
  const parsed = parsePhoneNumberFromString(parts.national, parts.country);
  if (!parsed?.isPossible()) throw new Error("Invalid phone number");
  return `+${parsed.countryCallingCode} ${parsed.nationalNumber}`;
}
