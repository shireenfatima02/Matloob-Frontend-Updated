export function normalizeOtpDigits(value: string) {
  return value
    .replace(/[٠-٩۰-۹]/g, (char) =>
      String(char.charCodeAt(0) - (char >= "۰" ? 0x6f0 : 0x660)),
    )
    .replace(/[^0-9]/g, "");
}
