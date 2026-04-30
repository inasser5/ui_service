/**
 * Brand watermark background — organic flowing curves derived from the
 * SFDA logo mark, tiled and scattered per the official Pattern (04.3) spec.
 * Rendered at 5% opacity as per Design.md.
 */
export default function WatermarkBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.05 }}
      >
        <defs>
          {/*
            Each tile contains three strokes that echo the SFDA logo's
            sweeping arcs — a large primary swash, a secondary swash,
            and a small hook. Rotated and distributed for organic coverage.
          */}
          <pattern
            id="sfda-brand-pattern"
            x="0"
            y="0"
            width="160"
            height="110"
            patternUnits="userSpaceOnUse"
          >
            {/* Primary swash — large arc (echoes logo blue stroke) */}
            <path
              d="M 18 92 C 6 52, 38 8, 80 22 C 112 34, 108 76, 74 60"
              fill="none"
              stroke="white"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Secondary swash — upper right */}
            <path
              d="M 95 98 C 112 70, 148 55, 157 24"
              fill="none"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Tertiary hook — small, top left corner of tile */}
            <path
              d="M 4 22 C 14 6, 36 10, 32 30"
              fill="none"
              stroke="white"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </pattern>

          {/*
            Second offset pattern layer — shifted by half a tile
            to fill gaps and create the dense, layered look from the design.
          */}
          <pattern
            id="sfda-brand-pattern-offset"
            x="80"
            y="55"
            width="160"
            height="110"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 18 92 C 6 52, 38 8, 80 22 C 112 34, 108 76, 74 60"
              fill="none"
              stroke="white"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M 95 98 C 112 70, 148 55, 157 24"
              fill="none"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 4 22 C 14 6, 36 10, 32 30"
              fill="none"
              stroke="white"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </pattern>
        </defs>

        {/* Base layer */}
        <rect width="100%" height="100%" fill="url(#sfda-brand-pattern)" />
        {/* Offset layer at 50% transparency to avoid doubling */}
        <rect width="100%" height="100%" fill="url(#sfda-brand-pattern-offset)" opacity="0.5" />
      </svg>
    </div>
  )
}
