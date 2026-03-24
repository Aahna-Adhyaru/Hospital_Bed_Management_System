import { MapPin, Navigation } from 'lucide-react'

export default function MapPlaceholder({ height = 'h-64', label = 'Interactive Map' }) {
  return (
    <div className={`${height} rounded-2xl overflow-hidden relative border border-[var(--border)] bg-[var(--bg-tertiary)]`}>
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      {/* Fake map roads */}
      <svg className="absolute inset-0 w-full h-full opacity-10 dark:opacity-20" viewBox="0 0 400 300">
        <line x1="0" y1="150" x2="400" y2="150" stroke="currentColor" strokeWidth="6" />
        <line x1="200" y1="0" x2="200" y2="300" stroke="currentColor" strokeWidth="6" />
        <line x1="0" y1="80" x2="400" y2="80" stroke="currentColor" strokeWidth="3" />
        <line x1="0" y1="220" x2="400" y2="220" stroke="currentColor" strokeWidth="3" />
        <line x1="100" y1="0" x2="100" y2="300" stroke="currentColor" strokeWidth="3" />
        <line x1="300" y1="0" x2="300" y2="300" stroke="currentColor" strokeWidth="3" />
        <circle cx="200" cy="150" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="80" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="300" cy="220" r="25" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      {/* Center pin */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-brand-600 dark:bg-brand-500 flex items-center justify-center shadow-xl shadow-brand-600/30">
          <MapPin size={24} className="text-white" />
        </div>
        <div className="text-center">
          <div className="font-display font-bold text-[var(--text-primary)] text-sm">{label}</div>
          <div className="text-xs text-[var(--text-muted)] mt-0.5">Map integration available via API</div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)] hover:border-brand-500 hover:text-brand-600 transition-all">
          <Navigation size={12} /> Open in Maps
        </button>
      </div>
    </div>
  )
}
