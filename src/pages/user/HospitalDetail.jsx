import { useParams, useNavigate } from 'react-router-dom'
import { hospitals, getTotalBeds } from '../../data/hospitals'
import StatusIndicator from '../../components/StatusIndicator'
import MapPlaceholder from '../../components/MapPlaceholder'
import { Phone, Mail, MapPin, Bed, AlertTriangle, ArrowLeft, Star, Clock, ChevronRight } from 'lucide-react'

function BedCard({ label, available, total, color, bgColor, icon }) {
  const pct = total > 0 ? Math.round((available / total) * 100) : 0
  const radius = 30
  const circumference = 2 * Math.PI * radius
  const strokeDash = (pct / 100) * circumference

  return (
    <div className={`card p-5 flex flex-col gap-3`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{label}</div>
          <div className="font-display font-extrabold text-2xl text-[var(--text-primary)] mt-1">
            {available}
            <span className="text-sm font-normal text-[var(--text-muted)] ml-1">/ {total}</span>
          </div>
          <div className="text-xs text-[var(--text-muted)] mt-0.5">{pct}% available</div>
        </div>
        <div className="relative w-16 h-16">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle cx="40" cy="40" r={radius} fill="none" stroke="var(--bg-tertiary)" strokeWidth="8" />
            <circle
              cx="40" cy="40" r={radius}
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeDasharray={`${strokeDash} ${circumference}`}
              strokeLinecap="round"
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold" style={{ color }}>{pct}%</div>
        </div>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-tertiary)]">
        <div className="h-1.5 rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

export default function HospitalDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const hospital = hospitals.find(h => h.id === Number(id))

  if (!hospital) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="text-5xl mb-4">🏥</div>
        <div className="font-display font-bold text-2xl text-[var(--text-primary)]">Hospital not found</div>
        <button onClick={() => navigate('/user/hospitals')} className="btn-primary mt-6">
          Back to list
        </button>
      </div>
    )
  }

  const { total, available } = getTotalBeds(hospital)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] mb-6 transition-colors group"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" /> Back
      </button>

      {/* Hospital header */}
      <div className="card p-6 sm:p-8 mb-6 animate-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5 justify-between">
          <div className="flex gap-5 items-start">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-2xl font-display font-bold flex-shrink-0 shadow-lg">
              {hospital.name[0]}
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] leading-tight">
                {hospital.name}
              </h1>
              <div className="flex items-center gap-1.5 text-sm text-[var(--text-muted)] mt-1">
                <MapPin size={13} /> {hospital.address}
              </div>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <StatusIndicator status={hospital.status} />
                <div className="flex items-center gap-1 text-xs text-amber-500">
                  <Star size={12} fill="currentColor" /> {hospital.rating}
                </div>
                <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <Clock size={11} /> Updated {hospital.lastUpdated}
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-[var(--bg-tertiary)] p-4 text-center min-w-[120px]">
            <div className="font-display font-extrabold text-3xl text-brand-600 dark:text-brand-400">{available}</div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">of {total} beds</div>
            <div className="text-xs text-[var(--text-muted)]">available</div>
          </div>
        </div>

        {/* Specialties */}
        <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-[var(--border)]">
          {hospital.specialties.map(s => (
            <span key={s} className="px-3 py-1 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)]">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Bed cards */}
          <div>
            <h2 className="font-display font-bold text-[var(--text-primary)] mb-4">Bed Availability</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <BedCard label="General Ward" available={hospital.beds.general.available} total={hospital.beds.general.total} color="#3b82f6" />
              <BedCard label="ICU" available={hospital.beds.icu.available} total={hospital.beds.icu.total} color="#a855f7" />
              <BedCard label="Oxygen Beds" available={hospital.beds.oxygen.available} total={hospital.beds.oxygen.total} color="#06b6d4" />
              <BedCard label="Ventilator" available={hospital.beds.ventilator.available} total={hospital.beds.ventilator.total} color="#f59e0b" />
            </div>
          </div>

          {/* Map */}
          <div>
            <h2 className="font-display font-bold text-[var(--text-primary)] mb-4">Location</h2>
            <MapPlaceholder height="h-72" label={`${hospital.name} — ${hospital.city}`} />
          </div>
        </div>

        {/* Right sidebar */}
        <div className="flex flex-col gap-4">
          {/* Contact */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-[var(--text-primary)] mb-4">Contact</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--bg-tertiary)] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={14} className="text-[var(--text-muted)]" />
                </div>
                <div>
                  <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">Phone</div>
                  <a href={`tel:${hospital.phone}`} className="text-sm text-[var(--text-primary)] hover:text-brand-600 transition-colors">{hospital.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <AlertTriangle size={14} className="text-red-500" />
                </div>
                <div>
                  <div className="text-[10px] text-red-500 uppercase tracking-wider font-semibold">Emergency</div>
                  <a href={`tel:${hospital.emergency}`} className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors">{hospital.emergency}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--bg-tertiary)] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail size={14} className="text-[var(--text-muted)]" />
                </div>
                <div>
                  <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">Email</div>
                  <a href={`mailto:${hospital.email}`} className="text-sm text-[var(--text-primary)] hover:text-brand-600 transition-colors break-all">{hospital.email}</a>
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="card p-5 flex flex-col gap-3">
            <h3 className="font-display font-bold text-[var(--text-primary)] mb-1">Quick Actions</h3>
            <button className="btn-primary w-full flex items-center justify-between group">
              Request Admission <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a href={`tel:${hospital.emergency}`} className="w-full flex items-center justify-between bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 text-sm group">
              Emergency Call <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <button className="btn-secondary w-full flex items-center justify-between group">
              Get Directions <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Status legend */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-[var(--text-primary)] text-sm mb-3">Status Guide</h3>
            <div className="flex flex-col gap-2">
              {[
                { status: 'available', desc: 'Beds readily available' },
                { status: 'limited', desc: 'Few beds remaining' },
                { status: 'full', desc: 'No beds available' },
              ].map(s => (
                <div key={s.status} className="flex items-center gap-3">
                  <StatusIndicator status={s.status} showLabel={false} />
                  <span className="text-xs text-[var(--text-muted)]">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
