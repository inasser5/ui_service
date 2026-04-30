/**
 * SFDA Official Logo — الهيئة العامة للغذاء والدواء
 * Reconstructed as inline SVG from the official visual identity.
 *
 * Mark composition:
 *   Blue  (#007CB1) — left body sweep (the figure's torso/left arm arc)
 *   Green (#00B259) — right sweep (the figure's right arm arc)
 *   Orange(#F15A31) — circle at apex (the head)
 *
 * Typography below the mark (Arabic + English) matches the official lockup.
 */
export default function SfdaLogo({ height = 56 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 100"
      height={height}
      style={{ display: 'block' }}
      aria-label="الهيئة العامة للغذاء والدواء — Saudi Food & Drug Authority"
    >
      {/* ── Mark (human figure in motion) ── */}

      {/* Blue left-body sweep */}
      <path
        d="M 62 78
           C 50 60, 44 38, 54 22
           C 60 13, 72 10, 80 16
           C 70 20, 64 30, 66 44
           C 68 56, 76 64, 80 72
           Z"
        fill="#007CB1"
      />
      {/* Blue upper arm arc */}
      <path
        d="M 54 22
           C 58 14, 68 8, 80 14
           C 76 10, 66 10, 60 18
           Z"
        fill="#007CB1"
        opacity="0.7"
      />

      {/* Green right-body sweep */}
      <path
        d="M 80 16
           C 92 10, 108 14, 114 28
           C 120 42, 112 60, 98 72
           C 104 64, 108 52, 104 40
           C 100 28, 90 22, 80 20
           Z"
        fill="#00B259"
      />

      {/* Orange head circle */}
      <circle cx="80" cy="10" r="7" fill="#F15A31" />

      {/* ── Arabic text: الهيئة العامة للغذاء والدواء ── */}
      <text
        x="160"
        y="42"
        textAnchor="middle"
        fontFamily='"IBM Plex Sans Arabic", Arial, sans-serif'
        fontSize="13"
        fontWeight="600"
        fill="#24338A"
        direction="rtl"
      >
        الهيئة العامة للغذاء والدواء
      </text>

      {/* ── English text: Saudi Food & Drug Authority ── */}
      <text
        x="160"
        y="60"
        textAnchor="middle"
        fontFamily='"IBM Plex Sans Arabic", Arial, sans-serif'
        fontSize="10.5"
        fontWeight="400"
        fill="#007CB1"
        letterSpacing="0.3"
      >
        Saudi Food &amp; Drug Authority
      </text>

      {/* Thin rule between mark and text */}
      <line x1="128" y1="70" x2="294" y2="70" stroke="#e0e0e0" strokeWidth="0.75" />
    </svg>
  )
}
