import { describe, expect, it } from "vitest";
import { formatPhoneForApi, joinPhone, splitPhone } from "./phone";

describe("phone input and request formatting", () => {
  it("uses exactly one space and normalizes Arabic/Persian digits", () => {
    expect(joinPhone("SA", "٥٠ ١٢٣-٤٥٦٧")).toBe("+966 501234567");
    expect(formatPhoneForApi("+966 ۵۰ ۱۲۳ ۴۵۶۷")).toBe("+966 501234567");
  });
  it("detects pasted international numbers without duplicating calling codes", () => {
    expect(splitPhone("+44 (20) 7946 0018", "SA")).toEqual({
      country: "GB",
      national: "2079460018",
    });
    expect(splitPhone("0044 20 7946 0018", "SA")).toEqual({
      country: "GB",
      national: "2079460018",
    });
    expect(formatPhoneForApi("+91 98765 43210", "SA")).toBe("+91 9876543210");
  });
  it("handles national trunk prefixes without removing significant Italian zeros", () => {
    expect(formatPhoneForApi("0501234567", "SA")).toBe("+966 501234567");
    expect(formatPhoneForApi("020 7946 0018", "GB")).toBe("+44 2079460018");
    expect(formatPhoneForApi("02 36618 300", "IT")).toBe("+39 0236618300");
  });
  it("keeps an explicitly selected country with a shared dialing code", () => {
    expect(splitPhone("+1 4165550123", "CA")).toEqual({
      country: "CA",
      national: "4165550123",
    });
    expect(formatPhoneForApi("+1 4165550123", "CA")).toBe("+1 4165550123");
  });
  it("supports partial editing while refusing incomplete request values", () => {
    expect(joinPhone("SA", "")).toBe("");
    expect(joinPhone("SA", "05")).toBe("+966 05");
    expect(() => formatPhoneForApi("+966 05")).toThrow();
    expect(() => formatPhoneForApi("")).toThrow();
  });
});
