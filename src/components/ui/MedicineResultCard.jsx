import { motion } from 'framer-motion'
import { CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react'

const FONT = '"IBM Plex Sans Arabic", sans-serif'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeInOut', delay },
})

// ── Human medicine fields ─────────────────────────────────────────────────────
export const HUMAN_FIELDS = [
  { key: 'tradenamE_AR',      label: 'الاسم التجاري (عربي)',    labelEn: 'TRADE NAME (AR)' },
  { key: 'tradenamE_EN',      label: 'الاسم التجاري (إنجليزي)', labelEn: 'TRADE NAME (EN)' },
  { key: 'druG_STATUS',       label: 'حالة الدواء',              labelEn: 'DRUG STATUS',         isStatus: true },
  { key: 'druG_TYPE_EN',      label: 'نوع الدواء (إنجليزي)',    labelEn: 'DRUG TYPE (EN)' },
  { key: 'druG_TYPE_AR',      label: 'نوع الدواء (عربي)',       labelEn: 'DRUG TYPE (AR)' },
  { key: 'scientificnamE_EN', label: 'الاسم العلمي (إنجليزي)', labelEn: 'SCIENTIFIC NAME (EN)' },
  { key: 'scientificnamE_AR', label: 'الاسم العلمي (عربي)',    labelEn: 'SCIENTIFIC NAME (AR)' },
  { key: 'dosagE_FORM_EN',    label: 'الشكل الدوائي',            labelEn: 'DOSAGE FORM' },
  { key: 'gtin',              label: 'رمز GTIN / الباركود',     labelEn: 'GTIN / BARCODE' },
  { key: 'registratioN_NO',   label: 'رقم التسجيل',              labelEn: 'REGISTRATION NO.' },
  { key: 'registratioN_YEAR', label: 'سنة التسجيل',              labelEn: 'REGISTRATION YEAR' },
]

// ── Veterinary medicine fields ────────────────────────────────────────────────
export const VET_FIELDS = [
  { key: 'tradeName',             label: 'الاسم التجاري',           labelEn: 'TRADE NAME' },
  { key: 'tradeNameAr',           label: 'الاسم التجاري (عربي)',    labelEn: 'TRADE NAME (AR)' },
  { key: 'genericName',           label: 'الاسم العلمي',            labelEn: 'GENERIC NAME' },
  { key: 'genericNameAr',         label: 'الاسم العلمي (عربي)',    labelEn: 'GENERIC NAME (AR)' },
  { key: 'authorizationStatus',   label: 'حالة الترخيص',           labelEn: 'AUTHORIZATION STATUS', isStatus: true },
  { key: 'marketingStatus',       label: 'حالة التسويق',           labelEn: 'MARKETING STATUS',     isStatus: true },
  { key: 'typeOfDrug',            label: 'نوع المستحضر',            labelEn: 'DRUG TYPE' },
  { key: 'domain',                label: 'المجال',                  labelEn: 'DOMAIN' },
  { key: 'dosageForm',            label: 'الشكل الدوائي',           labelEn: 'DOSAGE FORM' },
  { key: 'routeOfAdministration', label: 'طريقة الإعطاء',           labelEn: 'ROUTE OF ADMINISTRATION' },
  { key: 'targetAnimals',         label: 'الحيوانات المستهدفة',     labelEn: 'TARGET ANIMALS' },
  { key: 'strength',              label: 'التركيز',                 labelEn: 'STRENGTH' },
  { key: 'unitOfStrength',        label: 'وحدة التركيز',           labelEn: 'UNIT OF STRENGTH' },
  { key: 'ndc',                   label: 'رمز NDC',                labelEn: 'NDC' },
  { key: 'packageType',           label: 'نوع التغليف',             labelEn: 'PACKAGE TYPE' },
  { key: 'packageSize',           label: 'حجم العبوة',             labelEn: 'PACKAGE SIZE' },
  { key: 'legalStatus',           label: 'الوضع القانوني',          labelEn: 'LEGAL STATUS' },
  { key: 'manufactureName',       label: 'الشركة المصنّعة',         labelEn: 'MANUFACTURER' },
  { key: 'agentName',             label: 'الوكيل',                  labelEn: 'AGENT NAME' },
  { key: 'storageConditions',     label: 'شروط الحفظ',             labelEn: 'STORAGE CONDITIONS' },
  { key: 'shelfLife',             label: 'مدة الصلاحية (أشهر)',    labelEn: 'SHELF LIFE (MONTHS)' },
  { key: 'withdrawalPeriod',      label: 'فترة الانتظار',           labelEn: 'WITHDRAWAL PERIOD' },
  { key: 'year',                  label: 'سنة التسجيل',             labelEn: 'REGISTRATION YEAR' },
]

// ── Recursive unwrapper ───────────────────────────────────────────────────────
// Keeps unwrapping { data: ... } nesting until it finds the actual record.
// Anchored by known field keys from both human and vet schemas.
const ANCHOR_KEYS = [
  'tradenamE_AR', 'tradenamE_EN', 'druG_STATUS', 'gtin', 'registratioN_NO',
  'tradeName', 'genericName', 'ndc', 'authorizationStatus',
]
function unwrapToRecord(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return obj
  if (ANCHOR_KEYS.some((k) => k in obj)) return obj
  if ('data' in obj) return unwrapToRecord(obj.data)
  return obj
}

function StatusPill({ value }) {
  const v = String(value).toLowerCase()
  const isActive = v.includes('active') || v.includes('registered') || v.includes('valid')
    || v.includes('marketed') || v.includes('مسجّل') || v.includes('نشط')
  return (
    <span
      className="inline-block px-3 py-0.5 rounded-full font-bold"
      style={{
        fontSize: '13px',
        background: isActive ? 'rgba(0,178,89,0.12)' : 'rgba(241,90,49,0.12)',
        border: `1px solid ${isActive ? 'rgba(0,178,89,0.35)' : 'rgba(241,90,49,0.35)'}`,
        color: isActive ? '#00B259' : '#F15A31',
        fontFamily: FONT,
      }}
    >
      {value}
    </span>
  )
}

/**
 * Displays a verified medicine identity card.
 * @param {object|object[]} data  — raw API response data (single object or array)
 * @param {string}          resetLabel — label for the reset button (default: فحص جديد)
 * @param {function}        onReset — callback to clear result and return to input view
 */
export default function MedicineResultCard({ data, fields = HUMAN_FIELDS, onReset, resetLabel = 'فحص جديد' }) {
  // Recursively unwrap any depth of { data: ... } until we reach the medicine record.
  const raw = unwrapToRecord(data)
  const record = Array.isArray(raw) ? raw[0] : raw
  if (!record) return null

  const presentFields = fields.filter(
    ({ key }) => record[key] !== undefined && record[key] !== null && String(record[key]).trim() !== ''
  )

  // Fallback: if no known fields match, surface raw keys from the record
  const displayFields =
    presentFields.length > 0
      ? presentFields
      : Object.keys(record)
          .filter((k) => record[k] !== null && record[k] !== '' && typeof record[k] !== 'object')
          .slice(0, 8)
          .map((k) => ({ key: k, label: k, labelEn: k.toUpperCase() }))

  return (
    <motion.div
      {...fadeUp(0.1)}
      className="rounded-2xl border border-white/20 overflow-hidden"
      style={{
        background: 'rgba(0,30,55,0.65)',
        backdropFilter: 'blur(14px)',
        fontFamily: FONT,
      }}
    >
      {/* ── Header ── */}
      <div
        className="flex items-center justify-between px-6 py-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.10)' }}
      >
        <div className="flex items-center gap-2.5">
          <CheckCircle2 size={18} color="#00B259" strokeWidth={2.5} />
          <span
            className="font-bold text-white"
            style={{ fontSize: '16px', lineHeight: 1.5, fontFamily: FONT }}
          >
            تم التحقق بنجاح
          </span>
        </div>
        <span
          className="text-xs font-bold px-3 py-1 rounded-full tracking-widest"
          style={{
            background: 'rgba(0,178,89,0.12)',
            border: '1px solid rgba(0,178,89,0.30)',
            color: '#00B259',
            fontFamily: FONT,
          }}
        >
          VERIFIED
        </span>
      </div>

      {/* ── Data grid — separated by 1 px gaps filled with background ── */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-px"
        style={{ background: 'rgba(255,255,255,0.07)' }}
      >
        {displayFields.map(({ key, label, labelEn, isStatus }) => (
          <div
            key={key}
            className="px-6 py-4"
            style={{ background: 'rgba(0,20,45,0.55)' }}
          >
            <p
              style={{
                color: 'rgba(255,255,255,0.45)',
                fontSize: '10px',
                letterSpacing: '0.08em',
                fontWeight: 600,
                fontFamily: FONT,
                marginBottom: '4px',
              }}
            >
              {labelEn}
            </p>
            {isStatus ? (
              <StatusPill value={String(record[key])} />
            ) : (
              <p
                className="font-bold text-white"
                style={{ fontSize: '15px', lineHeight: 1.5, fontFamily: FONT }}
              >
                {String(record[key])}
              </p>
            )}
            <p
              style={{
                color: 'rgba(255,255,255,0.50)',
                fontSize: '11px',
                fontWeight: 500,
                marginTop: '2px',
                fontFamily: FONT,
              }}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* ── Multiple records notice ── */}
      {Array.isArray(data) && data.length > 1 && (
        <div
          className="flex items-center gap-2 px-6 py-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,124,177,0.12)' }}
        >
          <AlertCircle size={13} color="#007CB1" />
          <span
            style={{ color: 'rgba(255,255,255,0.65)', fontSize: '12px', fontFamily: FONT }}
          >
            يوجد {data.length} نتيجة مطابقة — يُعرض أول سجل
          </span>
        </div>
      )}

      {/* ── Footer — reset ── */}
      <div
        className="px-6 py-4"
        style={{ borderTop: '1px solid rgba(255,255,255,0.10)' }}
      >
        <button
          onClick={onReset}
          className="flex items-center gap-2 transition-opacity duration-300 hover:opacity-80"
          style={{
            color: 'rgba(255,255,255,0.70)',
            fontSize: '14px',
            fontWeight: 500,
            fontFamily: FONT,
          }}
        >
          <RotateCcw size={14} />
          {resetLabel}
        </button>
      </div>
    </motion.div>
  )
}
