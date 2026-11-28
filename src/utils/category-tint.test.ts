import { describe, it, expect } from "vitest";
import {
  getCategoryTint,
  getCategoryTintDefinition,
  getCategoryTintStyle,
  TINT_PALETTE,
  CATEGORY_TINTS,
  TINT_NAME_TO_INDEX,
  type TintIndex,
} from "./category-tint";

/**
 * Calculates relative luminance according to WCAG 2.1 specs
 */
function getLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return (
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
  );
}

/**
 * Calculates contrast ratio between two hex colors
 */
function getContrastRatio(hex1: string, hex2: string): number {
  const lum1 = getLuminance(hex1);
  const lum2 = getLuminance(hex2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

describe("category-tint mapping utility", () => {
  it("covers all 18 backend taxonomy category codes with the expected fixed tints", () => {
    const expectedMappings: Record<string, string> = {
      "event-management": "purple",
      "talent-entertainment": "pink",
      "security-safety": "green",
      "logistics-transport": "amber",
      "registration-ticketing": "blue",
      "protocol-vip": "slate",
      "production-technical": "blue",
      "creative-styling-content": "pink",
      "marketing-brand-activation": "orange",
      "venue-facilities-cleaning": "teal",
      "exhibition-build-decor-installation": "slate",
      "technology-digital-event-support": "blue",
      "language-accessibility": "teal",
      "sports-games-activities": "teal",
      "kids-family-entertainment": "orange",
      "retail-merchandising": "pink",
      "administration-back-office": "slate",
      "specialist-event-services": "purple",
    };

    expect(Object.keys(CATEGORY_TINTS).length).toBe(18);

    for (const [code, expectedTintName] of Object.entries(expectedMappings)) {
      expect(CATEGORY_TINTS[code]).toBe(expectedTintName);
      const def = getCategoryTintDefinition(code);
      expect(def.name).toBe(expectedTintName);
      const expectedIndex = TINT_NAME_TO_INDEX[expectedTintName as keyof typeof TINT_NAME_TO_INDEX];
      expect(getCategoryTint(code)).toBe(expectedIndex);
      // Case-insensitivity check
      expect(getCategoryTint(code.toUpperCase())).toBe(expectedIndex);
    }
  });

  it("reliably falls back to stable hash for an unknown category code", () => {
    const unknownCode = "custom-future-unknown-category";
    const tint1 = getCategoryTint(unknownCode);
    const tint2 = getCategoryTint(unknownCode);
    const tint3 = getCategoryTint(unknownCode.toUpperCase());

    expect(Number.isInteger(tint1)).toBe(true);
    expect(tint1).toBeGreaterThanOrEqual(1);
    expect(tint1).toBeLessThanOrEqual(8);
    expect(tint1).toBe(tint2);
    expect(tint1).toBe(tint3);
  });

  it("handles null, undefined and blank strings gracefully by returning default tint index 1", () => {
    expect(getCategoryTint(null)).toBe(1);
    expect(getCategoryTint(undefined)).toBe(1);
    expect(getCategoryTint("   ")).toBe(1);
    expect(getCategoryTint("")).toBe(1);
  });

  it("produces valid CSS custom properties with getCategoryTintStyle", () => {
    const style = getCategoryTintStyle("event-management");
    expect(style["--t-base"]).toBeDefined();
    expect(style["--t-bg"]).toBeDefined();
    expect(style["--t-text"]).toBeDefined();
    expect(style["--t-border"]).toBeDefined();
    expect(style["--t-shadow"]).toBeDefined();
  });

  it("satisfies WCAG AA contrast (> 4.5:1) for all 8 tints on white backgrounds and tint backgrounds", () => {
    const white = "#ffffff";
    const indices: TintIndex[] = [1, 2, 3, 4, 5, 6, 7, 8];

    indices.forEach((idx) => {
      const tint = TINT_PALETTE[idx];
      const contrastAgainstWhite = getContrastRatio(tint.text, white);
      const contrastAgainstBg = getContrastRatio(tint.text, tint.bg);

      // WCAG AA requirement for body text is 4.5:1
      expect(contrastAgainstWhite).toBeGreaterThanOrEqual(4.5);
      expect(contrastAgainstBg).toBeGreaterThanOrEqual(4.5);
    });
  });
});
