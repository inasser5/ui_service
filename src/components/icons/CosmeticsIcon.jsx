/**
 * Duo-tone crescent moon icon — Cosmetic Services (disabled/coming soon)
 * Style: minimalist line art, rounded terminals
 * Gray base only (no accent — reflects disabled state)
 */
export default function CosmeticsIcon({ size = 24, primaryColor = '#AFB5BF', secondaryColor = '#AFB5BF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Crescent moon */}
      <path
        d="M21 12.5 C19.5 16.5, 15.5 19.5, 11 19 C6.5 18.5, 3.5 14.5, 4 10 C4.5 6, 7.5 3, 11 3 C8 6, 8 10, 10.5 13 C13 16, 17 16.5, 21 12.5 Z"
        stroke={secondaryColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
        fill={secondaryColor}
        fillOpacity="0.1"
      />

      {/* Star 1 */}
      <circle cx="18" cy="5"   r="0.9" fill={primaryColor} opacity="0.8"/>
      {/* Star 2 */}
      <circle cx="21" cy="8"   r="0.65" fill={primaryColor} opacity="0.6"/>
      {/* Star 3 */}
      <circle cx="20" cy="3"   r="0.5"  fill={primaryColor} opacity="0.5"/>
    </svg>
  )
}
