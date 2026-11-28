/**
 * Relative time formatting utility using Intl.RelativeTimeFormat
 * Supports active locale ('en' or 'ar') and converts ISO strings / timestamps
 * into localized strings like "2 hours ago" / "منذ ساعتين".
 */

export type SupportedLocale = "en" | "ar";

const SECOND = 1;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;

export function formatRelativeTime(
  dateInput: Date | string | number,
  locale: SupportedLocale = "en",
  referenceNow?: Date | number,
): string {
  const targetDate =
    typeof dateInput === "string" || typeof dateInput === "number"
      ? new Date(dateInput)
      : dateInput;

  const now = referenceNow
    ? typeof referenceNow === "number"
      ? new Date(referenceNow)
      : referenceNow
    : new Date();

  const elapsedSeconds = Math.round((targetDate.getTime() - now.getTime()) / 1000);

  // If less than 45 seconds in the past or future, return "just now"
  if (Math.abs(elapsedSeconds) < 45) {
    return locale === "ar" ? "الآن" : "just now";
  }

  const formatter = new Intl.RelativeTimeFormat(locale, {
    numeric: "auto",
    style: "long",
  });

  const absSeconds = Math.abs(elapsedSeconds);

  if (absSeconds < HOUR) {
    const minutes = Math.round(elapsedSeconds / MINUTE);
    return formatter.format(minutes, "minute");
  }

  if (absSeconds < DAY) {
    const hours = Math.round(elapsedSeconds / HOUR);
    return formatter.format(hours, "hour");
  }

  if (absSeconds < WEEK) {
    const days = Math.round(elapsedSeconds / DAY);
    return formatter.format(days, "day");
  }

  if (absSeconds < MONTH) {
    const weeks = Math.round(elapsedSeconds / WEEK);
    return formatter.format(weeks, "week");
  }

  if (absSeconds < YEAR) {
    const months = Math.round(elapsedSeconds / MONTH);
    return formatter.format(months, "month");
  }

  const years = Math.round(elapsedSeconds / YEAR);
  return formatter.format(years, "year");
}
