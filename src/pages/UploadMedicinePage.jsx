import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Upload, Loader2, AlertTriangle, FileImage } from 'lucide-react'
import Header from '../components/layout/Header'
import WatermarkBackground from '../components/layout/WatermarkBackground'
import DropperIcon from '../components/icons/DropperIcon'
import HerbalLeafIcon from '../components/icons/HerbalLeafIcon'
import MedicineResultCard, { VET_FIELDS } from '../components/ui/MedicineResultCard'
import { uploadMedicineOcr } from '../services/api'

const FONT = '"IBM Plex Sans Arabic", sans-serif'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeInOut', delay },
})

const TYPES = [
  {
    id: 'vet',
    icon: DropperIcon,
    label: 'الطب البيطري',
    route: '/medicine/vet/ocr',
    color: '#F15A31',
  },
  {
    id: 'herbal',
    icon: HerbalLeafIcon,
    label: 'الطب العشبي',
    route: '/medicine/herbal/ocr',
    color: '#C3A067',
  },
]

export default function UploadMedicinePage() {
  const navigate  = useNavigate()
  const fileInput = useRef(null)

  const [activeType, setActiveType] = useState('vet')
  const [selectedFile, setSelectedFile] = useState(null)
  const [result,  setResult]   = useState(null)
  const [loading, setLoading]  = useState(false)
  const [error,   setError]    = useState(null)

  const activeAccent = TYPES.find((t) => t.id === activeType)?.color ?? '#F15A31'

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setSelectedFile(file)
    setError(null)
  }

  function handleDropZoneClick() {
    fileInput.current?.click()
  }

  function handleDrop(e) {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('يُقبل فقط ملفات الصور (PNG, JPG, WEBP).')
      return
    }
    setSelectedFile(file)
    setError(null)
  }

  function handleDragOver(e) {
    e.preventDefault()
  }

  async function onImageUpload() {
    if (!selectedFile) {
      setError('يرجى اختيار صورة أولاً.')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await uploadMedicineOcr(selectedFile, activeType)
      const body = response.data

      // Response shape: { success, data: { enrichment: { code, name, data: { results: [...] } }, ocr: {...} }, error }
      const enrichment = body?.data?.enrichment?.data
      const rows = enrichment?.results
      const result = Array.isArray(rows) && rows.length > 0 ? rows : enrichment ?? body?.data ?? body

      if (!result || (Array.isArray(result) && result.length === 0) ||
          (typeof result === 'object' && !Array.isArray(result) && Object.keys(result).length === 0)) {
        setError('لم يتم التعرف على أي دواء في الصورة. جرّب صورة أوضح.')
      } else {
        setResult(result)
      }
    } catch (err) {
      const status = err.response?.status
      if (status === 422) {
        setError('تعذّر قراءة الصورة. تأكد من وضوحها وإعادة المحاولة.')
      } else if (status === 404) {
        setError('الدواء غير مسجّل في قاعدة البيانات.')
      } else if (status >= 500) {
        setError('خطأ في الخادم. يرجى المحاولة لاحقاً.')
      } else {
        setError('تعذّر الاتصال بالخادم. تحقق من تشغيل الواجهة الخلفية على المنفذ 8000.')
      }
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setResult(null)
    setError(null)
    setSelectedFile(null)
    if (fileInput.current) fileInput.current.value = ''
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
            <DropperIcon size={30} primaryColor="#F15A31" secondaryColor="rgba(255,255,255,0.5)" />
          </div>
          <div>
            <h1 className="font-bold text-white" style={{ fontSize: '28px', lineHeight: 1.5, fontFamily: FONT }}>
              الطب البيطري والعشبي — رفع صورة
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.90)', fontSize: '15px', fontWeight: 500, lineHeight: 1.5, fontFamily: FONT }}>
              Vet &amp; Herbal Medicine · OCR Upload
            </p>
          </div>
        </motion.div>

        {/* ── Result card — independent of loading gate ── */}
        <AnimatePresence>
          {!loading && result && (
            <motion.div
              key={`result-${activeType}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
            >
              <MedicineResultCard
                data={result}
                fields={activeType === 'vet' ? VET_FIELDS : VET_FIELDS}
                onReset={handleReset}
                resetLabel="رفع جديد"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Loading / Upload form — mutually exclusive ── */}
        <AnimatePresence mode="wait">

          {/* Loading state */}
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-white/20 flex flex-col items-center justify-center py-24 gap-5"
              style={{ background: 'rgba(0,30,55,0.55)', backdropFilter: 'blur(14px)' }}
            >
              <Loader2 size={40} color={activeAccent} className="animate-spin" />
              <p className="font-bold text-white" style={{ fontSize: '18px', lineHeight: 1.5, fontFamily: FONT }}>
                جارٍ التعرف الضوئي...
              </p>
              <p style={{ color: 'rgba(255,255,255,0.60)', fontSize: '13px', fontFamily: FONT, letterSpacing: '0.05em' }}>
                OCR PROCESSING · QUERYING DATABASE
              </p>
            </motion.div>
          )}

          {/* Default: type selector + upload zone */}
          {!loading && !result && (
            <motion.div key="upload" {...fadeUp(0.2)} className="space-y-6">

              {/* ── Medicine type selector ── */}
              <div className="grid grid-cols-2 gap-4">
                {TYPES.map(({ id, icon: Icon, label, route, color }, idx) => {
                  const isActive = activeType === id
                  return (
                    <motion.button
                      key={id}
                      {...fadeUp(0.2 + idx * 0.08)}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.25 }}
                      onClick={() => { setActiveType(id); setError(null) }}
                      className="rounded-2xl border p-6 text-right transition-all duration-200"
                      style={{
                        background: isActive ? `${color}18` : 'rgba(0,0,0,0.22)',
                        border: isActive
                          ? `1.5px solid ${color}55`
                          : '1.5px solid rgba(255,255,255,0.15)',
                        fontFamily: FONT,
                      }}
                    >
                      <div
                        className="rounded-xl mb-4 flex items-center justify-center"
                        style={{
                          width: '50px', height: '50px',
                          background: `${color}25`,
                          border: `1.5px solid ${color}55`,
                        }}
                      >
                        <Icon size={26} primaryColor={color} secondaryColor="rgba(255,255,255,0.5)" />
                      </div>
                      <p className="font-bold" style={{ color: '#FFFFFF', fontSize: '17px', lineHeight: 1.5, fontFamily: FONT }}>
                        {label}
                      </p>
                      <p className="font-medium mt-1" style={{ color, fontSize: '12px', lineHeight: 1.5, fontFamily: FONT }}>
                        {route}
                      </p>
                    </motion.button>
                  )
                })}
              </div>

              {/* ── Upload drop zone ── */}
              <motion.div
                {...fadeUp(0.35)}
                onClick={handleDropZoneClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="rounded-2xl border border-dashed flex flex-col items-center justify-center py-16 gap-5 cursor-pointer transition-all duration-200"
                style={{
                  background: 'rgba(0,30,55,0.55)',
                  backdropFilter: 'blur(14px)',
                  borderColor: selectedFile ? `${activeAccent}60` : 'rgba(255,255,255,0.25)',
                }}
                whileHover={{ borderColor: `${activeAccent}80` }}
              >
                {/* Hidden file input */}
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handleFileChange}
                />

                {selectedFile ? (
                  <>
                    <div
                      className="rounded-2xl flex items-center justify-center"
                      style={{
                        width: '80px', height: '80px',
                        background: `${activeAccent}20`,
                        border: `1.5px solid ${activeAccent}50`,
                      }}
                    >
                      <FileImage size={36} color={activeAccent} />
                    </div>
                    <p className="font-bold text-white" style={{ fontSize: '18px', lineHeight: 1.5, fontFamily: FONT }}>
                      {selectedFile.name}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.60)', fontSize: '13px', fontFamily: FONT }}>
                      {(selectedFile.size / 1024).toFixed(1)} KB · انقر للتغيير
                    </p>
                  </>
                ) : (
                  <>
                    <div
                      className="rounded-2xl flex items-center justify-center"
                      style={{
                        width: '80px', height: '80px',
                        background: 'rgba(255,255,255,0.10)',
                        border: '1.5px solid rgba(255,255,255,0.25)',
                      }}
                    >
                      <Upload size={36} color="#FFFFFF" />
                    </div>
                    <p className="font-bold text-white" style={{ fontSize: '20px', lineHeight: 1.5, fontFamily: FONT }}>
                      اسحب الصورة هنا أو انقر للرفع
                    </p>
                    <p
                      className="text-center max-w-sm"
                      style={{ color: 'rgba(255,255,255,0.90)', fontSize: '15px', fontWeight: 500, lineHeight: 1.6, fontFamily: FONT }}
                    >
                      يدعم النظام صور PNG و JPG و WEBP
                      <br />
                      للتعرف الضوئي والتحقق من بيانات المصدر
                    </p>
                  </>
                )}
              </motion.div>

              {/* ── Error message ── */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-start gap-2.5 rounded-xl px-4 py-3"
                  style={{
                    background: 'rgba(241,90,49,0.12)',
                    border: '1px solid rgba(241,90,49,0.35)',
                  }}
                >
                  <AlertTriangle size={15} color="#F15A31" className="flex-shrink-0 mt-0.5" />
                  <p style={{ color: '#F15A31', fontSize: '13px', fontWeight: 500, lineHeight: 1.6, fontFamily: FONT }}>
                    {error}
                  </p>
                </motion.div>
              )}

              {/* ── Submit button ── */}
              <motion.button
                {...fadeUp(0.45)}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                onClick={onImageUpload}
                disabled={!selectedFile}
                className="w-full rounded-xl py-4 font-bold tracking-widest transition-opacity duration-200"
                style={{
                  background: activeAccent,
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontFamily: FONT,
                  opacity: selectedFile ? 1 : 0.40,
                  cursor: selectedFile ? 'pointer' : 'not-allowed',
                }}
              >
                UPLOAD &amp; VERIFY
              </motion.button>

            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  )
}
