import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

/**
 * Header — SFDA official white logo on Deep Tech Blue background.
 * Logo served directly from sfda.gov.sa (browsers load <img> cross-origin freely).
 * White logo requires a colored background — matches the SFDA portal convention.
 *
 * RTL layout:
 *   RIGHT — SFDA white logo (h-14, object-contain)
 *   Divider (semi-transparent white)
 *   System name — نظام التحقق الموحد in white
 */
const SFDA_LOGO_WHITE = 'https://www.sfda.gov.sa/themes/custom/sfda/assets/images/sfda_logo_white.svg'

export default function Header() {
  const navigate = useNavigate()

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="w-full relative z-20"
      style={{
        height: '88px',
        background: '#007CB1',
        borderBottom: '1px solid rgba(255,255,255,0.15)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
      }}
    >
      <div
        dir="rtl"
        className="h-full max-w-7xl mx-auto px-12 flex items-center"
      >
        {/* SFDA White Logo — far right (RTL start) */}
        <img
          src={SFDA_LOGO_WHITE}
          alt="الهيئة العامة للغذاء والدواء — Saudi Food & Drug Authority"
          className="h-14 w-auto object-contain cursor-pointer select-none flex-shrink-0"
          onClick={() => navigate('/')}
          draggable={false}
        />

        {/* Vertical rule */}
        <div
          className="mx-7 flex-shrink-0"
          style={{ width: '1px', height: '44px', background: 'rgba(255,255,255,0.30)' }}
        />

        {/* System name */}
        <div className="flex flex-col justify-center">
          <span
            className="font-bold text-lg text-white"
            style={{
              fontFamily: '"IBM Plex Sans Arabic", sans-serif',
              lineHeight: '1.5',
            }}
          >
            نظام التحقق الموحد
          </span>
          <span
            className="text-xs font-medium tracking-wide"
            style={{
              color: 'rgba(255,255,255,0.65)',
              fontFamily: '"IBM Plex Sans Arabic", sans-serif',
              lineHeight: '1.5',
            }}
          >
            Unified Verification System
          </span>
        </div>
      </div>
    </motion.header>
  )
}
