/**
 * Category-to-tint mapping utility
 * Maps category codes to one of 8 accessible color tint sets.
 * Uses a fixed mapping for the 18 official taxonomy categories,
 * and falls back to a stable FNV-1a hash for any unknown or dynamic codes.
 *
 * Every tint is curated to satisfy WCAG AA contrast (> 4.5:1) on light surfaces.
 */

export type TintIndex = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type TintName =
  | "purple"
  | "blue"
  | "green"
  | "amber"
  | "pink"
  | "slate"
  | "teal"
  | "orange";

export interface TintDefinition {
  index: TintIndex;
  name: TintName;
  base: string;
  bg: string;
  text: string;
  border: string;
  shadow: string;
}

export const TINT_PALETTE: Record<TintIndex, TintDefinition> = {
  1: {
    index: 1,
    name: "purple",
    base: "#5e46c9",
    bg: "#f4f1fd",
    text: "#43309c",
    border: "#d8cefa",
    shadow: "rgba(94, 70, 201, 0.12)",
  },
  2: {
    index: 2,
    name: "blue",
    base: "#1e6bb8",
    bg: "#eff6fc",
    text: "#144b82",
    border: "#cce2f7",
    shadow: "rgba(30, 107, 184, 0.12)",
  },
  3: {
    index: 3,
    name: "green",
    base: "#1e7e58",
    bg: "#edf8f3",
    text: "#135239",
    border: "#c4ebd8",
    shadow: "rgba(30, 126, 88, 0.12)",
  },
  4: {
    index: 4,
    name: "amber",
    base: "#9e6015",
    bg: "#fef7ed",
    text: "#6b3f09",
    border: "#f7dfbd",
    shadow: "rgba(158, 96, 21, 0.12)",
  },
  5: {
    index: 5,
    name: "pink",
    base: "#b82e54",
    bg: "#fdf0f4",
    text: "#841d39",
    border: "#f9cad7",
    shadow: "rgba(184, 46, 84, 0.12)",
  },
  6: {
    index: 6,
    name: "slate",
    base: "#475569",
    bg: "#f1f5f9",
    text: "#1e293b",
    border: "#cbd5e1",
    shadow: "rgba(71, 85, 105, 0.12)",
  },
  7: {
    index: 7,
    name: "teal",
    base: "#107c87",
    bg: "#eef9fa",
    text: "#0b535b",
    border: "#c0edf2",
    shadow: "rgba(16, 124, 135, 0.12)",
  },
  8: {
    index: 8,
    name: "orange",
    base: "#b84724",
    bg: "#fdf2ee",
    text: "#7e2e14",
    border: "#facfc2",
    shadow: "rgba(184, 71, 36, 0.12)",
  },
};

/**
 * Fixed category-to-tint mapping for the 18 official taxonomy categories.
 */
export const CATEGORY_TINTS: Record<string, TintName> = {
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

export const TINT_NAME_TO_INDEX: Record<TintName, TintIndex> = {
  purple: 1,
  blue: 2,
  green: 3,
  amber: 4,
  pink: 5,
  slate: 6,
  teal: 7,
  orange: 8,
};

/**
 * Stable FNV-1a hash algorithm as fallback for unknown category codes.
 */
function hashCategoryToTint(str: string): TintIndex {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const positive = Math.abs(hash);
  return (((positive % 8) + 1) as TintIndex);
}

/**
 * Returns the TintIndex (1-8) for a category code or ID.
 * Uses the fixed map if known, otherwise falls back to stable hash.
 */
export function getCategoryTint(codeOrId: string | null | undefined): TintIndex {
  if (!codeOrId || codeOrId.trim().length === 0) {
    return 1;
  }
  const cleaned = codeOrId.trim().toLowerCase();
  const known = CATEGORY_TINTS[cleaned];
  if (known) {
    return TINT_NAME_TO_INDEX[known];
  }
  return hashCategoryToTint(cleaned);
}

/**
 * Returns the full TintDefinition for a category code or ID.
 */
export function getCategoryTintDefinition(
  codeOrId: string | null | undefined,
): TintDefinition {
  return TINT_PALETTE[getCategoryTint(codeOrId)];
}

/**
 * Returns CSS custom property variables for a given category code or ID.
 */
export function getCategoryTintStyle(
  codeOrId: string | null | undefined,
): Record<string, string> {
  const tint = getCategoryTintDefinition(codeOrId);
  return {
    "--t-base": tint.base,
    "--t-bg": tint.bg,
    "--t-text": tint.text,
    "--t-border": tint.border,
    "--t-shadow": tint.shadow,
  };
}
