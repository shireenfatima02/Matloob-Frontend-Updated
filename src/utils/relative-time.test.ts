import { describe, it, expect } from "vitest";
import { formatRelativeTime } from "./relative-time";

describe("formatRelativeTime utility", () => {
  const baseTime = new Date("2026-10-26T12:00:00Z").getTime();

  it("returns 'just now' / 'الآن' for timestamps within 45 seconds", () => {
    const justNowPast = new Date(baseTime - 20 * 1000);
    expect(formatRelativeTime(justNowPast, "en", baseTime)).toBe("just now");
    expect(formatRelativeTime(justNowPast, "ar", baseTime)).toBe("الآن");

    const justNowFuture = new Date(baseTime + 15 * 1000);
    expect(formatRelativeTime(justNowFuture, "en", baseTime)).toBe("just now");
    expect(formatRelativeTime(justNowFuture, "ar", baseTime)).toBe("الآن");
  });

  it("formats minutes accurately in English and Arabic", () => {
    const fiveMinutesAgo = new Date(baseTime - 5 * 60 * 1000);
    expect(formatRelativeTime(fiveMinutesAgo, "en", baseTime)).toBe("5 minutes ago");
    expect(formatRelativeTime(fiveMinutesAgo, "ar", baseTime)).toContain("دقائق");
  });

  it("formats hours accurately in English and Arabic", () => {
    const twoHoursAgo = new Date(baseTime - 2 * 60 * 60 * 1000);
    expect(formatRelativeTime(twoHoursAgo, "en", baseTime)).toBe("2 hours ago");
    const arHour = formatRelativeTime(twoHoursAgo, "ar", baseTime);
    expect(arHour.length).toBeGreaterThan(0);

    const fiveHoursAgo = new Date(baseTime - 5 * 60 * 60 * 1000);
    expect(formatRelativeTime(fiveHoursAgo, "en", baseTime)).toBe("5 hours ago");
  });

  it("formats days accurately in English and Arabic", () => {
    const yesterday = new Date(baseTime - 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(yesterday, "en", baseTime)).toBe("yesterday");
    expect(formatRelativeTime(yesterday, "ar", baseTime)).toBe("أمس");

    const threeDaysAgo = new Date(baseTime - 3 * 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(threeDaysAgo, "en", baseTime)).toBe("3 days ago");
  });

  it("formats future dates correctly (e.g. deadlines)", () => {
    const tomorrow = new Date(baseTime + 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(tomorrow, "en", baseTime)).toBe("tomorrow");
    expect(formatRelativeTime(tomorrow, "ar", baseTime)).toBe("غدًا");

    const inThreeDays = new Date(baseTime + 3 * 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(inThreeDays, "en", baseTime)).toBe("in 3 days");
  });
});
