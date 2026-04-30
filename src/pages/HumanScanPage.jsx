import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Scan, Loader2, AlertTriangle, Camera } from 'lucide-react'
import Header from '../components/layout/Header'
import WatermarkBackground from '../components/layout/WatermarkBackground'
import SyringeIcon from '../components/icons/SyringeIcon'
import MedicineResultCard from '../components/ui/MedicineResultCard'
import BarcodeScanner from '../components/ui/BarcodeScanner'
import { scanBarcode } from '../services/api'

const FONT = '"IBM Plex Sans Arabic", sans-serif'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeInOut', delay },
})

// ─── Shared API handler ───────────────────────────────────────────────────────
function resolveApiError(err) {
  const status = err.response?.status
  if (status === 404) return 'الباركود غير مسجّل في قاعدة البيانات الطبية.'
  if (status >= 500) return 'خطأ في الخادم. يرجى المحاولة لاحقاً.'
  return 'تعذّر الاتصال بالخادم. تحقق من تشغيل الواجهة الخلفية على المنفذ 8000.'
}

export default function HumanScanPage() {
  const navigate = useNavigate()
  const inputRef = useRef(null)

  // ── State ──────────────────────────────────────────────────────────────────
  const [barcodeInput,  setBarcodeInput]  = useState('')
  const [isScannerOpen, setIsScannerOpen] = useState(false)
  const [medicineData,  setMedicineData]  = useState(null)
  const [loading,       setLoading]       = useState(false)
  const [error,         setError]         = useState(null)

  // ── Shared submit logic (called by both modes) ─────────────────────────────
  const submitBarcode = useCallback(async (value) => {
    const code = String(value).trim()
    if (!code) return

    setIsScannerOpen(false)
    setLoading(true)
    setError(null)
    setMedicineData(null)

    try {
      const response = await scanBarcode(code)

      const body = response.data

      const isEmpty =
        !body ||
        (Array.isArray(body) && body.length === 0) ||
        (typeof body === 'object' && !Array.isArray(body) && Object.keys(body).length === 0)

      if (isEmpty) {
        setError('لم يتم العثور على دواء بهذا الباركود. تأكد من الرقم وأعد المحاولة.')
      } else {
        setMedicineData(body)
      }
    } catch (err) {
      setError(resolveApiError(err))
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Manual form submit ─────────────────────────────────────────────────────
  function onScanSubmit(e) {
    e.preventDefault()
    submitBarcode(barcodeInput)
  }

  // ── Camera detection callback ──────────────────────────────────────────────
  const onDetected = useCallback((code) => {
    setBarcodeInput(code)   // populate input for user reference
    submitBarcode(code)
  }, [submitBarcode])

  // ── Reset ──────────────────────────────────────────────────────────────────
  function handleReset() {
    setMedicineData(null)
    setError(null)
    setBarcodeInput('')
    setIsScannerOpen(false)
    setTimeout(() => inputRef.current?.focus(), 100)
  }


  return (
    <div dir="rtl" className="min-h-screen" style={{ background: '#007CB1', fontFamily: FONT }}>
      <WatermarkBackground />
      <Header />

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-14">

        {/* ── Back button ── */}
        <motion.button
          {...fadeUp(0)}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-10 transition-all duration-300 hover:opacity-80"
          style={{ color: 'rgba(255,255,255,0.80)', fontSize: '15px', fontWeight: 500, fontFamily: FONT }}
        >
          <ArrowRight size={17} />
          العودة إلى الرئيسية
        </motion.button>

        {/* ── Page header ── */}
        <motion.div {...fadeUp(0.1)} className="flex items-center gap-5 mb-10">
          <div
            className="flex items-center justify-center flex-shrink-0 rounded-2xl"
            style={{
              width: '60px', height: '60px',
              background: 'rgba(0,0,0,0.25)',
              border: '1.5px solid rgba(255,255,255,0.20)',
            }}
          >
            <SyringeIcon size={30} primaryColor="#F15A31" secondaryColor="rgba(255,255,255,0.5)" />
          </div>
          <div>
            <h1 className="font-bold text-white" style={{ fontSize: '28px', lineHeight: 1.5, fontFamily: FONT }}>
              الطب البشري — مسح الباركود
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.90)', fontSize: '15px', fontWeight: 500, lineHeight: 1.5, fontFamily: FONT }}>
              Human Medicine · Barcode Scan
            </p>
          </div>
        </motion.div>

        {/* ── Result card — independent AnimatePresence, never blocked by loading gate ── */}
        <AnimatePresence>
          {!loading && medicineData && (
            <motion.div
              key={`result-${barcodeInput}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
            >
              <MedicineResultCard
                data={medicineData}
                onReset={handleReset}
                resetLabel="مسح جديد"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Loading / Scanner / Input — mutually exclusive panel ── */}
        <AnimatePresence mode="wait">

          {/* ── LOADING ── */}
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-white/20 flex flex-col items-center justify-center py-24 gap-5"
              style={{ background: 'rgba(0,30,55,0.55)', backdropFilter: 'blur(14px)' }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Loader2 size={40} color="#F15A31" />
              </motion.div>
              <p className="font-bold text-white" style={{ fontSize: '18px', lineHeight: 1.5, fontFamily: FONT }}>
                جارٍ المعالجة...
              </p>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '12px', letterSpacing: '0.08em', fontFamily: FONT }}>
                PROCESSING · QUERYING DATABASE
              </p>
            </motion.div>
          )}

          {/* ── CAMERA SCANNER ── */}
          {!loading && !medicineData && isScannerOpen && (
            <motion.div key="scanner" {...fadeUp(0)}>
              <BarcodeScanner
                onDetected={onDetected}
                onClose={() => setIsScannerOpen(false)}
              />
            </motion.div>
          )}

          {/* ── MANUAL INPUT FORM ── */}
          {!loading && !medicineData && !isScannerOpen && (
            <motion.div key="input" {...fadeUp(0.2)}>
              <div
                className="rounded-2xl border border-white/25 flex flex-col items-center py-12 gap-7 px-8"
                style={{ background: 'rgba(0,30,55,0.55)', backdropFilter: 'blur(14px)' }}
              >
                {/* Icon */}
                <div
                  className="rounded-2xl flex items-center justify-center"
                  style={{
                    width: '76px', height: '76px',
                    background: 'rgba(241,90,49,0.15)',
                    border: '1.5px solid rgba(241,90,49,0.45)',
                  }}
                >
                  <Scan size={34} color="#F15A31" />
                </div>

                <div className="text-center">
                  <p className="font-bold text-white" style={{ fontSize: '20px', lineHeight: 1.5, fontFamily: FONT }}>
                    جاهز لاستقبال الباركود
                  </p>
                  <p
                    className="mt-1"
                    style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px', fontWeight: 500, lineHeight: 1.6, fontFamily: FONT }}
                  >
                    استخدم الكاميرا للمسح التلقائي أو أدخل رقم GTIN يدوياً
                  </p>
                </div>

                {/* ── Mode divider ── */}
                <div className="w-full max-w-md space-y-3">

                  {/* Manual GTIN input */}
                  <form onSubmit={onScanSubmit} className="flex gap-3">
                    <input
                      ref={inputRef}
                      type="text"
                      inputMode="numeric"
                      value={barcodeInput}
                      onChange={(e) => { setBarcodeInput(e.target.value); setError(null) }}
                      placeholder="أدخل رقم GTIN / الباركود..."
                      autoFocus
                      className="flex-1 rounded-xl px-4 py-3 font-medium outline-none transition-all duration-200"
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1.5px solid rgba(255,255,255,0.22)',
                        color: '#FFFFFF',
                        fontSize: '15px',
                        fontFamily: FONT,
                        caretColor: '#F15A31',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(241,90,49,0.65)')}
                      onBlur={(e)  => (e.target.style.borderColor = 'rgba(255,255,255,0.22)')}
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                      disabled={!barcodeInput.trim()}
                      className="rounded-xl px-5 py-3 font-bold tracking-widest transition-opacity duration-200"
                      style={{
                        background: '#F15A31',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontFamily: FONT,
                        opacity: barcodeInput.trim() ? 1 : 0.40,
                        cursor: barcodeInput.trim() ? 'pointer' : 'not-allowed',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      SEARCH
                    </motion.button>
                  </form>

                  {/* Divider */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1" style={{ height: '1px', background: 'rgba(255,255,255,0.12)' }} />
                    <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', letterSpacing: '0.08em', fontFamily: FONT }}>
                      OR
                    </span>
                    <div className="flex-1" style={{ height: '1px', background: 'rgba(255,255,255,0.12)' }} />
                  </div>

                  {/* Camera scan button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => { setIsScannerOpen(true); setError(null) }}
                    className="w-full flex items-center justify-center gap-3 rounded-xl py-3.5 font-bold transition-all duration-200"
                    style={{
                      background: 'rgba(241,90,49,0.12)',
                      border: '1.5px solid rgba(241,90,49,0.35)',
                      color: '#F15A31',
                      fontSize: '13px',
                      letterSpacing: '0.06em',
                      fontFamily: FONT,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(241,90,49,0.20)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(241,90,49,0.12)')}
                  >
                    <Camera size={16} />
                    SCAN BARCODE — فتح الكاميرا
                  </motion.button>
                </div>

                {/* Error message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full max-w-md flex items-start gap-2.5 rounded-xl px-4 py-3"
                    style={{
                      background: 'rgba(241,90,49,0.10)',
                      border: '1px solid rgba(241,90,49,0.32)',
                    }}
                  >
                    <AlertTriangle size={14} color="#F15A31" className="flex-shrink-0 mt-0.5" />
                    <p style={{ color: '#F15A31', fontSize: '13px', fontWeight: 500, lineHeight: 1.6, fontFamily: FONT }}>
                      {error}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  )
}
