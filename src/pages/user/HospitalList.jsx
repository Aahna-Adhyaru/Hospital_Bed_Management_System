import { useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import HospitalCard from '../../components/HospitalCard'
import SearchBar from '../../components/SearchBar'
import StatusIndicator from '../../components/StatusIndicator'
import { hospitals, cities } from '../../data/hospitals'
import { useNavigate } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'

export default function HospitalList() {
  const [search, setSearch] = useState('')
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [view, setView] = useState('grid')
  const navigate = useNavigate()

  const filtered = hospitals.filter(h => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.city.toLowerCase().includes(search.toLowerCase())
    const matchCity = selectedCity === 'All Cities' || h.city === selectedCity
    return matchSearch && matchCity
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8 animate-fade-up">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)]">
          All Hospitals
        </h1>
        <p className="text-[var(--text-secondary)] mt-2 text-sm">
          Browse all registered hospitals with live bed availability
        </p>
      </div>

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6 animate-fade-up animate-delay-100">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <div className="flex items-center gap-2">
          {cities.map(c => (
            <button
              key={c}
              onClick={() => setSelectedCity(c)}
              className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap ${
                selectedCity === c
                  ? 'bg-brand-600 dark:bg-brand-500 text-white border-brand-600'
                  : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-brand-400 bg-[var(--bg-secondary)]'
              }`}
            >
              {c === 'All Cities' ? 'All' : c}
            </button>
          ))}
          <div className="flex items-center border border-[var(--border)] rounded-xl overflow-hidden">
            <button onClick={() => setView('grid')} className={`p-2.5 transition-colors ${view === 'grid' ? 'bg-brand-600 text-white' : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'}`}>
              <LayoutGrid size={14} />
            </button>
            <button onClick={() => setView('list')} className={`p-2.5 transition-colors ${view === 'list' ? 'bg-brand-600 text-white' : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'}`}>
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="text-sm text-[var(--text-muted)] mb-4">{filtered.length} hospitals</div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((h, i) => (
            <div key={h.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
              <HospitalCard hospital={h} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((h, i) => (
            <div
              key={h.id}
              className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-lg transition-all duration-200 animate-fade-up cursor-pointer"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h3 className="font-display font-bold text-[var(--text-primary)]">{h.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mt-0.5">
                      <MapPin size={11} /> {h.city} — {h.address}
                    </div>
                  </div>
                  <StatusIndicator status={h.status} />
                </div>
                <div className="flex flex-wrap gap-4 mt-3 text-xs">
                  {[
                    { label: 'General', value: h.beds.general.available, total: h.beds.general.total },
                    { label: 'ICU', value: h.beds.icu.available, total: h.beds.icu.total },
                    { label: 'Oxygen', value: h.beds.oxygen.available, total: h.beds.oxygen.total },
                    { label: 'Ventilator', value: h.beds.ventilator.available, total: h.beds.ventilator.total },
                  ].map(b => (
                    <div key={b.label} className="flex items-center gap-1.5">
                      <span className="text-[var(--text-muted)]">{b.label}:</span>
                      <span className="font-semibold text-[var(--text-primary)]">{b.value}</span>
                      <span className="text-[var(--text-muted)]">/ {b.total}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="btn-primary text-xs py-2" onClick={() => navigate(`/user/hospital/${h.id}`)}>
                  View Details
                </button>
                <a href={`tel:${h.emergency}`} className="btn-secondary text-xs py-2 flex items-center gap-1">
                  <Phone size={12} /> Emergency
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
