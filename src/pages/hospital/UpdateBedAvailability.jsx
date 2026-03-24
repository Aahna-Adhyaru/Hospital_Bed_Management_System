import { useState } from 'react'
import { Save, CheckCircle, Bed, AlertCircle } from 'lucide-react'
import { hospitals } from '../../data/hospitals'

const demoHospital = hospitals[0]

function BedInput({ label, icon, color, available, total, onChange, description }) {
  const pct = total > 0 ? Math.round((available / total) * 100) : 0
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
            <span className="font-display font-bold text-[var(--text-primary)] text-sm">{label}</span>
          </div>
          <div className="text-xs text-[var(--text-muted)]">{description}</div>
        </div>
        <div className="text-right">
          <div className="font-mono text-xs text-[var(--text-muted)]">{pct}% free</div>
          <div className="text-xs text-[var(--text-muted)]">Total: {total}</div>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <button
          onClick={() => onChange(Math.max(0, available - 1))}
          className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-tertiary)] hover:border-red-400 hover:text-red-500 text-[var(--text-secondary)] font-bold text-lg flex items-center justify-center transition-all duration-200"
        >
          −
        </button>
        <input
          type="number"
          min={0}
          max={total}
          value={available}
          onChange={e => onChange(Math.min(total, Math.max(0, Number(e.target.value))))}
          className="input-field text-center font-display font-bold text-xl flex-1"
        />
        <button
          onClick={() => onChange(Math.min(total, available + 1))}
          className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-tertiary)] hover:border-emerald-400 hover:text-emerald-500 text-[var(--text-secondary)] font-bold text-lg flex items-center justify-center transition-all duration-200"
        >
          +
        </button>
      </div>

      <div className="h-2 rounded-full bg-[var(--bg-tertiary)]">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between mt-1.5">
        <span className="text-[10px] text-[var(--text-muted)]">0</span>
        <span className="text-[10px] text-[var(--text-muted)] font-semibold">{available} available</span>
        <span className="text-[10px] text-[var(--text-muted)]">{total}</span>
      </div>
    </div>
  )
}

export default function UpdateBedAvailability() {
  const b = demoHospital.beds
  const [beds, setBeds] = useState({
    general: b.general.available,
    icu: b.icu.available,
    oxygen: b.oxygen.available,
    ventilator: b.ventilator.available,
  })
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleUpdate = (field) => (val) => {
    setBeds(prev => ({ ...prev, [field]: val }))
    setSaved(false)
  }

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }, 1000)
  }

  const bedConfigs = [
    { key: 'general', label: 'General Ward', color: 'bg-blue-500', total: b.general.total, description: 'Standard hospital beds for general patients' },
    { key: 'icu', label: 'ICU', color: 'bg-purple-500', total: b.icu.total, description: 'Intensive Care Unit beds with monitoring' },
    { key: 'oxygen', label: 'Oxygen Beds', color: 'bg-cyan-500', total: b.oxygen.total, description: 'Beds with oxygen supply support' },
    { key: 'ventilator', label: 'Ventilator Beds', color: 'bg-amber-500', total: b.ventilator.total, description: 'Ventilator-equipped critical care beds' },
  ]

  const totalAvailable = Object.values(beds).reduce((a, b) => a + b, 0)
  const totalBeds = b.general.total + b.icu.total + b.oxygen.total + b.ventilator.total

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-up">
        <div className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-widest mb-1">Bed Management</div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)]">
          Update Bed Availability
        </h1>
        <p className="text-[var(--text-secondary)] mt-2 text-sm">
          Manage real-time bed counts for {demoHospital.name}
        </p>
      </div>

      {/* Summary card */}
      <div className="card p-5 mb-6 flex items-center justify-between flex-wrap gap-4 animate-fade-up animate-delay-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950 flex items-center justify-center text-brand-600 dark:text-brand-400">
            <Bed size={18} />
          </div>
          <div>
            <div className="font-display font-bold text-[var(--text-primary)]">
              {totalAvailable} <span className="text-[var(--text-muted)] font-normal text-sm">/ {totalBeds} beds available</span>
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">
              {Math.round((totalAvailable / totalBeds) * 100)}% occupancy free across all wards
            </div>
          </div>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold animate-fade-in">
            <CheckCircle size={14} /> Changes saved successfully!
          </div>
        )}
      </div>

      {/* Bed inputs grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 animate-fade-up animate-delay-200">
        {bedConfigs.map(cfg => (
          <BedInput
            key={cfg.key}
            label={cfg.label}
            color={cfg.color}
            available={beds[cfg.key]}
            total={cfg.total}
            onChange={handleUpdate(cfg.key)}
            description={cfg.description}
          />
        ))}
      </div>

      {/* Warning */}
      {(beds.icu === 0 || beds.ventilator === 0) && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 mb-6 animate-fade-in">
          <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-red-700 dark:text-red-300">Critical Alert</div>
            <div className="text-xs text-red-600 dark:text-red-400 mt-0.5">
              {beds.icu === 0 && 'ICU beds are fully occupied. '}
              {beds.ventilator === 0 && 'No ventilator beds available. '}
              Emergency services have been notified.
            </div>
          </div>
        </div>
      )}

      {/* Save button */}
      <div className="flex gap-3 animate-fade-up animate-delay-300">
        <button
          onClick={handleSave}
          disabled={loading}
          className="btn-primary flex items-center gap-2 px-8 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Updating...</>
          ) : (
            <><Save size={15} /> Update Availability</>
          )}
        </button>
        <button
          onClick={() => {
            setBeds({ general: b.general.available, icu: b.icu.available, oxygen: b.oxygen.available, ventilator: b.ventilator.available })
            setSaved(false)
          }}
          className="btn-secondary px-6 py-3"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
