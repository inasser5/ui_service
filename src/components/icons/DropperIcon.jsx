/**
 * Duo-tone dropper/serum icon — Veterinary Medicine
 * Style: minimalist line art, rounded terminals
 * Gray base (#AFB5BF) + brand orange accent
 */
export default function DropperIcon({ size = 24, primaryColor = '#F15A31', secondaryColor = '#AFB5BF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Bulb (squeeze top) */}
      <ellipse cx="12" cy="5.5" rx="4" ry="3" stroke={secondaryColor} strokeWidth="1.3"/>

      {/* Bottle body — narrows toward tip */}
      <path
        d="M8.5 8 L8 14 Q8 16 10 16.5 L12 17 L14 16.5 Q16 16 16 14 L15.5 8 Z"
        stroke={secondaryColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Tip */}
      <path d="M10.5 17 Q10 18.5 12 19.5 Q14 18.5 13.5 17" stroke={secondaryColor} strokeWidth="1.1" strokeLinecap="round"/>

      {/* Liquid inside body */}
      <path
        d="M9.3 10 L9 14 Q9 15.5 10.5 16 L12 16.3 L13.5 16 Q15 15.5 15 14 L14.7 10 Z"
        fill={primaryColor}
        fillOpacity="0.15"
      />

      {/* Drop 1 (primary accent) */}
      <path
        d="M12 19.5 C11 21 11 23 12 23 C13 23 13 21 12 19.5 Z"
        fill={primaryColor}
        opacity="0.9"
      />

      {/* Drop 2 — smaller, offset */}
      <circle cx="9.5" cy="21.5" r="0.8" fill={primaryColor} opacity="0.55"/>
    </svg>
  )
}
