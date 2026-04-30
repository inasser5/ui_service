export default function ComingSoonBadge() {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
      style={{
        background: 'rgba(175, 181, 191, 0.15)',
        border: '1px solid rgba(175, 181, 191, 0.30)',
        color: '#AFB5BF',
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-brand-slate" />
      قريباً
    </span>
  )
}
