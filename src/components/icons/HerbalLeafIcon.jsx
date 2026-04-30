/**
 * Duo-tone herbal leaf icon — Herbal Medicine
 * Style: minimalist line art, rounded terminals
 * Gray base (#AFB5BF) + sand gold accent
 */
export default function HerbalLeafIcon({ size = 24, primaryColor = '#C3A067', secondaryColor = '#AFB5BF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer leaf shape */}
      <path
        d="M12 2 C6 4, 2 9, 3 15 C4 20, 8 22, 12 22 C16 22, 20 20, 21 15 C22 9, 18 4, 12 2 Z"
        stroke={secondaryColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Subtle fill */}
      <path
        d="M12 2 C6 4, 2 9, 3 15 C4 20, 8 22, 12 22 C16 22, 20 20, 21 15 C22 9, 18 4, 12 2 Z"
        fill={primaryColor}
        fillOpacity="0.08"
      />

      {/* Center vein (primary accent) */}
      <line x1="12" y1="3.5" x2="12" y2="21" stroke={primaryColor} strokeWidth="1.3" strokeLinecap="round"/>

      {/* Left side veins */}
      <line x1="12" y1="8"  x2="7"  y2="11" stroke={primaryColor} strokeWidth="0.8" strokeLinecap="round" opacity="0.7"/>
      <line x1="12" y1="12" x2="6"  y2="14" stroke={primaryColor} strokeWidth="0.8" strokeLinecap="round" opacity="0.7"/>
      <line x1="12" y1="16" x2="7.5" y2="18" stroke={primaryColor} strokeWidth="0.8" strokeLinecap="round" opacity="0.7"/>

      {/* Right side veins */}
      <line x1="12" y1="8"  x2="17"  y2="11" stroke={primaryColor} strokeWidth="0.8" strokeLinecap="round" opacity="0.7"/>
      <line x1="12" y1="12" x2="18"  y2="14" stroke={primaryColor} strokeWidth="0.8" strokeLinecap="round" opacity="0.7"/>
      <line x1="12" y1="16" x2="16.5" y2="18" stroke={primaryColor} strokeWidth="0.8" strokeLinecap="round" opacity="0.7"/>

      {/* Small stem */}
      <path d="M12 21.5 Q11 23 10 23.5" stroke={secondaryColor} strokeWidth="1" strokeLinecap="round"/>
    </svg>
  )
}
