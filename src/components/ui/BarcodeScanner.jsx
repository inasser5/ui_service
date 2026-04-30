import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Html5Qrcode } from 'html5-qrcode'
import { X, Camera } from 'lucide-react'

const FONT   = '"IBM Plex Sans Arabic", sans-serif'
const DOM_ID = 'barcode-scanner-region'

/**
 * Live camera barcode scanner using html5-qrcode (low-level API — no injected UI).
 *
 * @param {(code: string) => void} onDetected  — called once with the decoded barcode string
 * @param {() => void}             onClose     — called when user dismisses the scanner
 */
export default function BarcodeScanner({ onDetected, onClose }) {
  // Keep the latest onDetected reference without re-running the effect
  const onDetectedRef = useRef(onDetected)
  useEffect(() => { onDetectedRef.current = onDetected }, [onDetected])

  const scannerRef  = useRef(null)
  const detectedRef = useRef(false)

  useEffect(() => {
    let isActive = true

    const scanner = new Html5Qrcode(DOM_ID)
    scannerRef.current = scanner

    scanner
      .start(
        { facingMode: 'environment' },
        {
          fps: 12,
          // Adaptive box: wide for 1D barcodes, contained within viewport
          qrbox: (viewW, viewH) => ({
            width:  Math.min(Math.round(viewW * 0.80), 360),
            height: Math.min(Math.round(viewH * 0.45), 130),
          }),
          aspectRatio: 1.6,
          disableFlip: false,
          // Prefer 1D barcode formats (GTIN / EAN / UPC)
          formatsToSupport: [
            0,  // QR_CODE
            4,  // EAN_13
            5,  // EAN_8
            6,  // CODE_128
            7,  // CODE_39
            8,  // CODE_93
            11, // UPC_A
            12, // UPC_E
            13, // ITF
          ],
        },
        (decodedText) => {
          if (!isActive || detectedRef.current) return
          detectedRef.current = true
          scanner
            .stop()
            .catch(() => {})
            .finally(() => {
              if (isActive) onDetectedRef.current(decodedText)
            })
        },
        () => {} // per-frame no-read — intentionally ignored
      )
      .catch((err) => {
        console.error('[BarcodeScanner] Failed to start camera:', err)
      })

    return () => {
      isActive = false
      scanner.stop().catch(() => {})
    }
  }, []) // runs once on mount; cleanup on unmount

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(0,10,28,0.94)',
        border: '1.5px solid rgba(241,90,49,0.35)',
        backdropFilter: 'blur(18px)',
      }}
    >
      {/* ── Header bar ── */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div className="flex items-center gap-2.5">
          {/* Live pulse dot */}
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-2 h-2 rounded-full"
            style={{ background: '#F15A31', display: 'block' }}
          />
          <span
            style={{
              color: '#F15A31',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              fontFamily: FONT,
            }}
          >
            LIVE SCANNING
          </span>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-1.5 transition-colors duration-200"
          style={{ color: 'rgba(255,255,255,0.55)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
          aria-label="إغلاق الماسح"
        >
          <X size={16} />
        </button>
      </div>

      {/* ── Camera viewport ── */}
      <div className="relative px-5 pt-5 pb-3">
        {/* Schematic corner brackets */}
        <div className="absolute inset-5 pointer-events-none" style={{ zIndex: 10 }}>
          {/* top-left */}
          <div style={{
            position: 'absolute', top: 0, left: 0,
            width: 22, height: 22,
            borderTop: '2px solid #F15A31',
            borderLeft: '2px solid #F15A31',
          }} />
          {/* top-right */}
          <div style={{
            position: 'absolute', top: 0, right: 0,
            width: 22, height: 22,
            borderTop: '2px solid #F15A31',
            borderRight: '2px solid #F15A31',
          }} />
          {/* bottom-left */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0,
            width: 22, height: 22,
            borderBottom: '2px solid #F15A31',
            borderLeft: '2px solid #F15A31',
          }} />
          {/* bottom-right */}
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: 22, height: 22,
            borderBottom: '2px solid #F15A31',
            borderRight: '2px solid #F15A31',
          }} />
        </div>

        {/* Scanning sweep line */}
        <div className="absolute inset-5 pointer-events-none overflow-hidden" style={{ zIndex: 5 }}>
          <motion.div
            animate={{ top: ['4%', '88%', '4%'] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              height: '1.5px',
              background: 'linear-gradient(90deg, transparent 0%, #F15A31 25%, #F15A31 75%, transparent 100%)',
              boxShadow: '0 0 6px rgba(241,90,49,0.60)',
            }}
          />
        </div>

        {/* html5-qrcode mounts <video> + <canvas> here */}
        <div
          id={DOM_ID}
          style={{
            borderRadius: '10px',
            overflow: 'hidden',
            minHeight: '230px',
            background: '#000',
          }}
        />
      </div>

      {/* ── Status bar ── */}
      <div
        className="flex items-center gap-2 px-5 py-3"
        style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
      >
        <Camera size={13} color="rgba(255,255,255,0.40)" />
        <span
          style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: '12px',
            fontWeight: 500,
            fontFamily: FONT,
          }}
        >
          وجّه الكاميرا نحو الباركود — سيتم الكشف تلقائياً
        </span>
      </div>
    </motion.div>
  )
}
