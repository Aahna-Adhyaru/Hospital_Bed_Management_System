import { useState } from 'react'
import { Edit2, Check, X, Bed } from 'lucide-react'
import { hospitals } from '../../data/hospitals'
import StatusIndicator from '../../components/StatusIndicator'

const demoHospital = hospitals[0]

function getStatus(available, total) {
  const pct = (available / total) * 100
  if (pct === 0) return 'full'
  if (pct < 20) return 'limited'
  return 'available'
}

const initialRows = [
  { id: 1, ward: 'General Ward', type: 'general', floor: 'Ground Floor', available: demoHospital.beds.general.available, total: demoHospital.beds.general.total, color: 'bg-blue-500' },
  { id: 2, ward: 'ICU — Zone A', type: 'icu', floor: '2nd Floor', available: Math.ceil(demoHospital.beds.icu.available / 2), total: Math.ceil(demoHospital.beds.icu.total / 2), color: 'bg-purple-500' },
  { id: 3, ward: 'ICU — Zone B', type: 'icu', floor: '2nd Floor', available: Math.floor(demoHospital.beds.icu.available / 2), total: Math.floor(demoHospital.beds.icu.total / 2), color: 'bg-purple-500' },
  { id: 4, ward: 'Oxygen Ward', type: 'oxygen', floor: '3rd Floor', available: demoHospital.beds.oxygen.available, total: demoHospital.beds.oxygen.total, color: 'bg-cyan-500' },
  { id: 5, ward: 'Ventilator Suite', type: 'ventilator', floor: '3rd Floor', available: demoHospital.beds.ventilator.available, total: demoHospital.beds.ventilator.total, color: 'bg-amber-500' },
  { id: 6, ward: 'Emergency Ward', type: 'general', floor: 'Ground Floor', available: 3, total: 20, color: 'bg-red-500' },
  { id: 7, ward: 'Post-Op Recovery', type: 'general', floor: '1st Floor', available: 12, total: 30, color: 'bg-emerald-500' },
  { id: 8, ward: 'Pediatric Ward', type: 'general', floor: '4th Floor', available: 8, total: 25, color: 'bg-pink-500' },
]

export default function BedStatusManagement() {
  const [rows, setRows] = useState(initialRows)
  const [editId, setEditId] = useState(null)
  const [editVal, setEditVal] = useState('')

  const startEdit = (row) => {
    setEditId(row.id)
    setEditVal(row.available)
  }

  const saveEdit = (id) => {
    setRows(rows.map(r => r.id === id ? { ...r, available: Math.min(r.total, Math.max(0, Number(editVal))) } : r))
    setEditId(null)
  }

  const cancelEdit = () => setEditId(null)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-up">
        <div className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-widest mb-1">Hospital Admin</div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)]">
          Bed Status Management
        </h1>
        <p className="text-[var(--text-secondary)] mt-2 text-sm">
          View and edit availability for each ward individually
        </p>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 animate-fade-up animate-delay-100">
        {[
          { label: 'Total Wards', value: rows.length, color: 'text-brand-600 dark:text-brand-400' },
          { label: 'Available Wards', value: rows.filter(r => getStatus(r.available, r.total) === 'available').length, color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'Limited Wards', value: rows.filter(r => getStatus(r.available, r.total) === 'limited').length, color: 'text-amber-600 dark:text-amber-400' },
          { label: 'Full Wards', value: rows.filter(r => getStatus(r.available, r.total) === 'full').length, color: 'text-red-600 dark:text-red-400' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <div className={`font-display font-extrabold text-2xl ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden animate-fade-up animate-delay-200">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-tertiary)]">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Ward</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Type</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Floor</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Available</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Capacity</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Utilization</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Edit</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const pct = Math.round((row.available / row.total) * 100)
                const status = getStatus(row.available, row.total)
                const isEditing = editId === row.id

                return (
                  <tr key={row.id} className={`border-b border-[var(--border)] hover:bg-[var(--bg-tertiary)] transition-colors ${i % 2 === 0 ? '' : 'bg-[var(--bg-primary)]/30'}`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${row.color} flex-shrink-0`} />
                        <span className="font-semibold text-[var(--text-primary)]">{row.ward}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-1 rounded-lg bg-[var(--bg-tertiary)] text-[var(--text-muted)] text-xs capitalize font-medium">{row.type}</span>
                    </td>
                    <td className="px-5 py-4 text-[var(--text-muted)] text-xs">{row.floor}</td>
                    <td className="px-5 py-4">
                      {isEditing ? (
                        <input
                          type="number"
                          min={0}
                          max={row.total}
                          value={editVal}
                          onChange={e => setEditVal(e.target.value)}
                          className="input-field w-20 text-center py-1.5 text-sm"
                          autoFocus
                        />
                      ) : (
                        <span className="font-display font-bold text-[var(--text-primary)]">{row.available}</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-muted)]">{row.total}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 w-28">
                        <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-tertiary)]">
                          <div className={`h-1.5 rounded-full ${row.color} transition-all duration-500`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-[var(--text-muted)] w-8 flex-shrink-0">{pct}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <StatusIndicator status={status} />
                    </td>
                    <td className="px-5 py-4">
                      {isEditing ? (
                        <div className="flex items-center gap-1">
                          <button onClick={() => saveEdit(row.id)} className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400 flex items-center justify-center hover:bg-emerald-200 dark:hover:bg-emerald-800 transition-colors">
                            <Check size={13} />
                          </button>
                          <button onClick={cancelEdit} className="w-7 h-7 rounded-lg bg-red-100 dark:bg-red-900 text-red-500 flex items-center justify-center hover:bg-red-200 dark:hover:bg-red-800 transition-colors">
                            <X size={13} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => startEdit(row)}
                          className="w-7 h-7 rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] text-[var(--text-muted)] hover:border-brand-500 hover:text-brand-600 flex items-center justify-center transition-all"
                        >
                          <Edit2 size={12} />
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
