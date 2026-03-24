import { useNavigate } from 'react-router-dom'
import { MapPin, Phone, Clock, Bed } from 'lucide-react'
import StatusIndicator from './StatusIndicator'
import { getTotalBeds } from '../data/hospitals'

function BedMini({ label, available, total, color }) {
  const pct = total > 0 ? (available / total) * 100 : 0
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-wider">{label}</span>
        <span className="text-xs font-semibold text-[var(--text-primary)]">{available}<span className="text-[var(--text-muted)] font-normal">/{total}</span></span>
      </div>
      <div className="h-1 rounded-full bg-[var(--bg-tertiary)]">
        <div className={`h-1 rounded-full ${color} transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function HospitalCard({ hospital, compact = false }) {
  const navigate = useNavigate()
  const { total, available } = getTotalBeds(hospital)

  return (
    <div
      className="card p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col gap-4"
      onClick={() => navigate(`/user/hospital/${hospital.id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-[var(--text-primary)] text-base leading-tight truncate group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
            {hospital.name}
          </h3>
          <div className="flex items-center gap-1 mt-1 text-[var(--text-muted)]">
            <MapPin size={11} />
            <span className="text-xs truncate">{hospital.city}</span>
          </div>
        </div>
        <StatusIndicator status={hospital.status} />
      </div>

      {/* Bed Progress */}
      <div className="grid grid-cols-2 gap-2">
        <BedMini label="General" available={hospital.beds.general.available} total={hospital.beds.general.total} color="bg-blue-500" />
        <BedMini label="ICU" available={hospital.beds.icu.available} total={hospital.beds.icu.total} color="bg-purple-500" />
        <BedMini label="Oxygen" available={hospital.beds.oxygen.available} total={hospital.beds.oxygen.total} color="bg-cyan-500" />
        <BedMini label="Ventilator" available={hospital.beds.ventilator.available} total={hospital.beds.ventilator.total} color="bg-amber-500" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
        <div className="flex items-center gap-1 text-[var(--text-muted)]">
          <Clock size={11} />
          <span className="text-[11px]">{hospital.lastUpdated}</span>
        </div>
        <div className="flex items-center gap-1 text-[var(--text-muted)]">
          <Bed size={11} />
          <span className="text-[11px] font-medium">
            <span className="text-[var(--text-primary)] font-semibold">{available}</span>/{total} available
          </span>
        </div>
      </div>

      {!compact && (
        <div className="flex gap-2 pt-1" onClick={e => e.stopPropagation()}>
          <button className="btn-primary flex-1 text-xs py-2" onClick={() => navigate(`/user/hospital/${hospital.id}`)}>
            View Details
          </button>
          <a href={`tel:${hospital.emergency}`} className="btn-secondary flex-1 text-xs py-2 text-center">
            Emergency
          </a>
        </div>
      )}
    </div>
  )
}
