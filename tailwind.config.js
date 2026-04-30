/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          // 60% — Backgrounds, Primary Buttons, Branding
          blue: '#007CB1',
          // 25% — Success States, Stock Indicators, Available labels
          green: '#00B259',
          // 15% — Scanner Viewfinders, Critical Alerts, Urgent CTAs
          orange: '#F15A31',
          // Secondary palette
          navy: '#24338A',
          gold: '#C3A067',
          slate: '#AFB5BF',
        },
      },
      fontFamily: {
        arabic: ['"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      scale: {
        102: '1.02',
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0, 0, 0, 0.05)',
        'card-active': '0 8px 32px rgba(0, 124, 177, 0.25)',
        'card-orange': '0 8px 32px rgba(241, 90, 49, 0.20)',
      },
      lineHeight: {
        reading: '1.5',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #24338A 0%, #007CB1 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
      },
      backdropBlur: {
        card: '12px',
      },
    },
  },
  plugins: [],
}
