import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import Header from '../components/layout/Header'
import WatermarkBackground from '../components/layout/WatermarkBackground'
import ComingSoonBadge from '../components/ui/ComingSoonBadge'
import SyringeIcon from '../components/icons/SyringeIcon'
import DropperIcon from '../components/icons/DropperIcon'
import HerbalLeafIcon from '../components/icons/HerbalLeafIcon'
import CosmeticsIcon from '../components/icons/CosmeticsIcon'

// ─── Entrance animation ───────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeInOut', delay },
})

// ─── Service sub-card ─────────────────────────────────────────────────────────
function SubCard({ icon: Icon, title, subtitle, badge, accentColor, actionLabel, delay, onClick }) {
  return (
    <motion.button
      {...fadeUp(delay)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="w-full text-right p-5 rounded-2xl border border-white/15 transition-all duration-300 group"
      style={{
        background: 'rgba(0, 0, 0, 0.18)',
        fontFamily: '"IBM Plex Sans Arabic", sans-serif',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.28)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.18)' }}
    >
      <div className="flex items-center gap-4">
        {/* Duo-tone icon block */}
        <div
          className="w-13 h-13 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            width: '52px',
            height: '52px',
            background: `${accentColor}25`,
            border: `1.5px solid ${accentColor}60`,
          }}
        >
          <Icon size={28} primaryColor={accentColor} secondaryColor="rgba(255,255,255,0.5)" />
        </div>

        {/* Labels */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-row-reverse justify-end">
            {/* Title — Pure White, Bold, 17px */}
            <span
              className="font-bold"
              style={{
                color: '#FFFFFF',
                fontSize: '17px',
                lineHeight: 1.5,
                fontFamily: '"IBM Plex Sans Arabic", sans-serif',
              }}
            >
              {title}
            </span>
            {badge && (
              <span
                className="text-[11px] px-2.5 py-0.5 rounded-full font-bold tracking-wide flex-shrink-0"
                style={{ background: `${accentColor}30`, color: accentColor, border: `1px solid ${accentColor}50` }}
              >
                {badge}
              </span>
            )}
          </div>
          {/* Subtitle — Pure White 90% opacity, Medium weight, 15px */}
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.90)',
              fontSize: '15px',
              fontWeight: 500,
              lineHeight: 1.6,
              fontFamily: '"IBM Plex Sans Arabic", sans-serif',
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Action tag */}
        <span
          className="flex-shrink-0 font-bold rounded-md tracking-widest
                     opacity-60 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            fontSize: '10px',
            padding: '4px 10px',
            background: `${accentColor}25`,
            color: accentColor,
            border: `1px solid ${accentColor}50`,
            fontFamily: '"IBM Plex Sans Arabic", sans-serif',
          }}
        >
          {actionLabel}
        </span>
      </div>
    </motion.button>
  )
}

// ─── Dashboard page ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div dir="rtl" className="min-h-screen font-arabic" style={{ background: '#007CB1' }}>
      <WatermarkBackground />
      <Header />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-14">

        {/* ── Hero ── */}
        <div className="text-center mb-14">
          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ lineHeight: 1.5 }}
          >
            نظام التحقق الموحد للمنتجات الطبية
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="text-base max-w-lg mx-auto"
            style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}
          >
            اختر الخدمة المناسبة للبدء في عملية التحقق الفوري
          </motion.p>
        </div>

        {/* ── Service Cards Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ─ Medicine Services — Active ─ */}
          <motion.div
            {...fadeUp(0.3)}
            className="rounded-card border border-white/15 overflow-hidden flex flex-col"
            style={{
              background: 'rgba(0, 30, 55, 0.55)',
              backdropFilter: 'blur(14px)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.20)',
              fontFamily: '"IBM Plex Sans Arabic", sans-serif',
            }}
          >

            {/* Card header */}
            <div className="p-7 border-b border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(0,178,89,0.15)', border: '1px solid rgba(0,178,89,0.30)' }}
                  >
                    <SyringeIcon size={22} primaryColor="#00B259" secondaryColor="#AFB5BF" />
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-xl" style={{ lineHeight: 1.5 }}>
                      خدمات الدواء
                    </h2>
                    <p className="text-[11px] tracking-widest font-semibold" style={{ color: 'rgba(255,255,255,0.65)' }}>
                      MEDICINE SERVICES
                    </p>
                  </div>
                </div>

                {/* Active badge */}
                <span
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(0,178,89,0.12)', border: '1px solid rgba(0,178,89,0.25)', color: '#00B259' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                  فعّال
                </span>
              </div>

              <p
                style={{
                  color: 'rgba(255,255,255,0.90)',
                  fontSize: '15px',
                  fontWeight: 500,
                  lineHeight: 1.6,
                  fontFamily: '"IBM Plex Sans Arabic", sans-serif',
                }}
              >
                اختر نوع الدواء المراد التحقق منه. تدعم المنصة الطب البشري عبر الباركود
                والطب البيطري والعشبي عبر رفع الصور.
              </p>
            </div>

            {/* Sub-cards */}
            <div className="p-7 space-y-3 flex-1">
              <SubCard
                icon={SyringeIcon}
                title="الطب البشري"
                subtitle="مسح الباركود للتحقق الفوري من الدواء ومعلومات المصنّع والوكيل"
                badge="باركود"
                accentColor="#F15A31"
                actionLabel="SCAN"
                delay={0.45}
                onClick={() => navigate('/human-scan')}
              />
              <SubCard
                icon={DropperIcon}
                title="الطب البيطري"
                subtitle="رفع صورة الدواء البيطري للتعرف الضوئي والتحقق من بيانات التسجيل"
                badge="OCR"
                accentColor="#007CB1"
                actionLabel="UPLOAD"
                delay={0.55}
                onClick={() => navigate('/upload-medicine')}
              />
              <SubCard
                icon={HerbalLeafIcon}
                title="الطب العشبي"
                subtitle="تحليل صور المستحضرات العشبية والتحقق من بيانات المصدر والمصنّع"
                badge="OCR"
                accentColor="#C3A067"
                actionLabel="UPLOAD"
                delay={0.65}
                onClick={() => navigate('/upload-medicine')}
              />
            </div>

            {/* Footer */}
            <div className="px-7 pb-7">
              <div
                className="flex items-center gap-2 text-xs pt-4"
                style={{ borderTop: '1px solid rgba(255,255,255,0.10)', color: '#AFB5BF' }}
              >
                <CheckCircle2 size={13} className="text-brand-green flex-shrink-0" />
                <span>متصل بقاعدة البيانات الطبية</span>
              </div>
            </div>
          </motion.div>

          {/* ─ Cosmetic Services — Disabled placeholder ─ */}
          <motion.div
            {...fadeUp(0.35)}
            className="rounded-card border border-white/10 overflow-hidden relative flex flex-col"
            style={{
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
              opacity: 0.6,
              filter: 'grayscale(100%)',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            {/* Coming soon badge — top-left (RTL = physical left) */}
            <div className="absolute top-5 left-5 z-10">
              <ComingSoonBadge />
            </div>

            {/* Card header */}
            <div className="p-7 border-b border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(175,181,191,0.10)', border: '1px solid rgba(175,181,191,0.20)' }}
                  >
                    <CosmeticsIcon size={22} primaryColor="#AFB5BF" secondaryColor="#AFB5BF" />
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-xl" style={{ lineHeight: 1.5 }}>
                      خدمات التجميل
                    </h2>
                    <p className="text-[11px] tracking-widest" style={{ color: '#AFB5BF' }}>
                      COSMETIC SERVICES
                    </p>
                  </div>
                </div>

                <span
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(175,181,191,0.10)', border: '1px solid rgba(175,181,191,0.20)', color: '#AFB5BF' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-slate" />
                  غير متاح
                </span>
              </div>

              <p className="text-sm" style={{ color: 'rgba(175,181,191,0.7)', lineHeight: 1.5 }}>
                التحقق من مستحضرات التجميل والعناية بالبشرة — قيد التطوير.
              </p>
            </div>

            {/* Skeleton rows — mirrors Medicine layout for symmetry */}
            <div className="p-7 space-y-3 flex-1">
              {[
                { title: 'w-28', sub: 'w-44' },
                { title: 'w-36', sub: 'w-52' },
                { title: 'w-24', sub: 'w-40' },
              ].map((s, i) => (
                <div
                  key={i}
                  className="w-full p-5 rounded-2xl border border-white/10 bg-white/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                    />
                    <div className="flex-1 space-y-2">
                      <div className={`h-3 rounded-full bg-white/10 ${s.title}`} />
                      <div className={`h-2.5 rounded-full bg-white/6 ${s.sub}`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-7 pb-7">
              <div
                className="flex items-center gap-2 text-xs pt-4"
                style={{ borderTop: '1px solid rgba(255,255,255,0.10)', color: '#AFB5BF' }}
              >
                <ArrowLeft size={13} className="flex-shrink-0" />
                <span>سيتم الإطلاق قريباً</span>
              </div>
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  )
}
