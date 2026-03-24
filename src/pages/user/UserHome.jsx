import { useState } from 'react'
import { MapPin, Filter, Clock, TrendingUp } from 'lucide-react'
import HospitalCard from '../../components/HospitalCard'
import SearchBar from '../../components/SearchBar'
import MapPlaceholder from '../../components/MapPlaceholder'
import { hospitals, cities, bedTypes } from '../../data/hospitals'

export default function UserHome() {
  const [search, setSearch] = useState('')
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [selectedBedType, setSelectedBedType] = useState('All')

  const filtered = hospitals.filter(h => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.city.toLowerCase().includes(search.toLowerCase())
    const matchCity = selectedCity === 'All Cities' || h.city === selectedCity
    return matchSearch && matchCity
  })

  const available = hospitals.filter(h => h.status === 'available').length
  const limited = hospitals.filter(h => h.status === 'limited').length
  const full = hospitals.filter(h => h.status === 'full').length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Page header */}
      <div className="mb-8 animate-fade-up">
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-2 font-mono uppercase tracking-widest">
          <Clock size={11} /> Last synced: just now
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)]">
          Find Available Beds
        </h1>
        <p className="text-[var(--text-secondary)] mt-2 text-sm">
          Real-time bed availability across hospitals in Gujarat
        </p>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-3 mb-8 animate-fade-up animate-delay-100">
        {[
          { label: 'Available', count: available, color: 'bg-emerald-500', textColor: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950 border-emerald-100 dark:border-emerald-900' },
          { label: 'Limited', count: limited, color: 'bg-amber-500', textColor: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950 border-amber-100 dark:border-amber-900' },
          { label: 'Full', count: full, color: 'bg-red-500', textColor: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950 border-red-100 dark:border-red-900' },
        ].map(s => (
          <div key={s.label} className={`card ${s.bg} p-4 text-center`}>
            <div className={`font-display font-extrabold text-2xl ${s.textColor}`}>{s.count}</div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="card p-4 mb-8 flex flex-col sm:flex-row gap-3 animate-fade-up animate-delay-200">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {cities.map(c => (
            <button
              key={c}
              onClick={() => setSelectedCity(c)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                selectedCity === c
                  ? 'bg-brand-600 dark:bg-brand-500 text-white border-brand-600 dark:border-brand-500'
                  : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-brand-400 bg-[var(--bg-tertiary)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Bed type filter pills */}
      <div className="flex items-center gap-2 mb-6 flex-wrap animate-fade-up animate-delay-300">
        <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mr-2">
          <Filter size={12} /> Bed Type:
        </div>
        {['All', ...bedTypes].map(t => (
          <button
            key={t}
            onClick={() => setSelectedBedType(t)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
              selectedBedType === t
                ? 'bg-brand-100 dark:bg-brand-900 border-brand-400 text-brand-700 dark:text-brand-300'
                : 'border-[var(--border)] text-[var(--text-muted)] hover:border-brand-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Hospital grid */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-[var(--text-secondary)]">
              {filtered.length} hospitals found
            </span>
            <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
              <TrendingUp size={11} /> Sorted by availability
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="card p-12 text-center">
              <div className="text-4xl mb-3">🏥</div>
              <div className="font-display font-bold text-[var(--text-primary)]">No hospitals found</div>
              <div className="text-sm text-[var(--text-muted)] mt-1">Try adjusting your search or filters</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((h, i) => (
                <div key={h.id} className={`animate-fade-up`} style={{ animationDelay: `${i * 60}ms` }}>
                  <HospitalCard hospital={h} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar - Map */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="card p-4">
            <div className="font-display font-bold text-[var(--text-primary)] text-sm mb-3">Hospital Map</div>
            <MapPlaceholder height="h-64" label="Gujarat Hospital Map" />
          </div>
          <div className="card p-4">
            <div className="font-display font-bold text-sm text-[var(--text-primary)] mb-3">Bed Type Legend</div>
            <div className="flex flex-col gap-2">
              {[
                { label: 'General Ward', color: 'bg-blue-500', desc: 'Standard hospital beds' },
                { label: 'ICU', color: 'bg-purple-500', desc: 'Intensive Care Unit' },
                { label: 'Oxygen Beds', color: 'bg-cyan-500', desc: 'Oxygen-supported beds' },
                { label: 'Ventilator', color: 'bg-amber-500', desc: 'Ventilator-equipped beds' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.color} flex-shrink-0`} />
                  <div>
                    <div className="text-xs font-semibold text-[var(--text-primary)]">{item.label}</div>
                    <div className="text-[10px] text-[var(--text-muted)]">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
