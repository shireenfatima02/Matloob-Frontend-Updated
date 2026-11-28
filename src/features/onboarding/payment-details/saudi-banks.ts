import names from "./saudi-banks.json";
import type { Locale } from "../../../i18n/messages";

// Names from the supplied Saudi banks CSV, in its display order.
export const saudiBanks: readonly { name_en: string; name_ar: string }[] = names;

export function localizedBankName(value: string, locale: Locale): string {
  const name = value.trim();
  const bank = saudiBanks.find(
    (item) => item.name_en.toLowerCase() === name.toLowerCase() || item.name_ar === name,
  );
  // Preserve pre-existing free-text bank names when editing older records.
  return bank ? bank[locale === "ar" ? "name_ar" : "name_en"] : name;
}
