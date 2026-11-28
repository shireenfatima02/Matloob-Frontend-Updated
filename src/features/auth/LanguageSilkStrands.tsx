/**
 * Brand Ribbon Flow Background
 *
 * Renders the brand ribbon flow artwork in the page background margins.
 * Non-intersecting: sits strictly at z-index: 0 with pointer-events: none behind all content.
 */
export function BrandRibbonBackground() {
  return (
    <div className="brand-ribbon-background" aria-hidden="true">
      <img
        src="/brand/ribbon-flow-left.webp"
        alt=""
        className="brand-ribbon-stream brand-ribbon-stream--start"
        loading="lazy"
        decoding="async"
        width="416"
        height="896"
      />
      <img
        src="/brand/ribbon-flow-right.webp"
        alt=""
        className="brand-ribbon-stream brand-ribbon-stream--end"
        loading="lazy"
        decoding="async"
        width="546"
        height="608"
      />
    </div>
  );
}

export const LanguageSilkStrands = BrandRibbonBackground;
