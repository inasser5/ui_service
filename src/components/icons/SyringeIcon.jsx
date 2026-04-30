/**
 * Duo-tone syringe icon — Human Medicine
 * Style: minimalist line art, rounded terminals
 * Gray base (#AFB5BF) + brand blue accent
 */
export default function SyringeIcon({ size = 24, primaryColor = '#007CB1', secondaryColor = '#AFB5BF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Barrel body */}
      <rect x="5" y="9" width="12" height="6" rx="1.5" stroke={secondaryColor} strokeWidth="1.3"/>

      {/* Liquid fill inside barrel */}
      <rect x="5.75" y="9.75" width="4.5" height="4.5" rx="0.75" fill={primaryColor} fillOpacity="0.18"/>

      {/* Graduation marks on barrel */}
      <line x1="9"  y1="9" x2="9"  y2="11" stroke={secondaryColor} strokeWidth="0.8" strokeLinecap="round"/>
      <line x1="12" y1="9" x2="12" y2="11" stroke={secondaryColor} strokeWidth="0.8" strokeLinecap="round"/>
      <line x1="15" y1="9" x2="15" y2="11" stroke={secondaryColor} strokeWidth="0.8" strokeLinecap="round"/>

      {/* Plunger rod */}
      <line x1="17" y1="12" x2="21" y2="12" stroke={secondaryColor} strokeWidth="1.3" strokeLinecap="round"/>
      {/* Plunger handle */}
      <line x1="21" y1="9.5" x2="21" y2="14.5" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round"/>

      {/* Needle (primary accent) */}
      <line x1="5" y1="12" x2="2" y2="12" stroke={primaryColor} strokeWidth="1.3" strokeLinecap="round"/>
      {/* Needle bevel */}
      <path d="M2 12 L2 14.5" stroke={primaryColor} strokeWidth="1" strokeLinecap="round"/>

      {/* Drop (primary accent) */}
      <path
        d="M2 14.5 C1 16 1 18.5 2.5 18.5 C4 18.5 4 16 3 14.5 Z"
        fill={primaryColor}
        opacity="0.85"
      />
    </svg>
  )
}
