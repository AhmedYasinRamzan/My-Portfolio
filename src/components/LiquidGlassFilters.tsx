/**
 * Global hidden SVG optical filter definitions for Liquid Glass surfaces.
 *
 * Uses explicit `color-interpolation-filters="sRGB"` to prevent linearRGB
 * mid-gray offset ghosting in Chromium browsers. Safari & Firefox gracefully
 * fall back to standard frosted backdrop-filter + Fresnel specular rims.
 */
export function LiquidGlassFilters() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      focusable="false"
    >
      <defs>
        <filter
          id="liquid-glass-refraction"
          x="-5%"
          y="-5%"
          width="110%"
          height="110%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.014"
            numOctaves="2"
            seed="7"
            result="lensNoise"
          />
          <feGaussianBlur in="lensNoise" stdDeviation="3" result="smoothMap" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="smoothMap"
            scale="10"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
