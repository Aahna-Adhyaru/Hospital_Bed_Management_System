import { activityLog } from '../../data/hospitals'
import { Activity, AlertTriangle, Info, RefreshCw, Filter, Download } from 'lucide-react'

const typeConfig = {
  update: { icon: RefreshCw, color: 'bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 border-brand-200 dark:border-brand-800', dot: 'bg-brand-500', label: 'Update' },
  alert: { icon: AlertTriangle, color: 'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800', dot: 'bg-red-500', label: 'Alert' },
  info: { icon: Info, color: 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800', dot: 'bg-slate-400', label: 'Info' },
}

const extendedLog = [
  ...activityLog,
  { id: 9, hospital: 'Apollo Hospitals', action: 'Bed request received for General ward', time: '4 hrs ago', user: 'System', type: 'info' },
  { id: 10, hospital: 'Zydus Hospital', action: 'ICU patient discharged — bed freed', time: '5 hrs ago', user: 'Dr. Joshi', type: 'update' },
  { id: 11, hospital: 'Sterling Hospital', action: 'ALERT: General capacity below 5%', time: '6 hrs ago', user: 'System', type: 'alert' },
  { id: 12, hospital: 'Apollo Hospitals', action: 'Monthly capacity report generated', time: '1 day ago', user: 'Admin', type: 'info' },
]

export default function ActivityLogPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-up">
        <div className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-widest mb-1">Hospital Admin</div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)]">
          Activity Log
        </h1>
        <p className="text-[var(--text-secondary)] mt-2 text-sm">
          Timeline of all bed availability updates and system events
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mb-6 flex-wrap animate-fade-up animate-delay-100">
        <div className="flex items-center gap-2 flex-wrap">
          {['All', 'Updates', 'Alerts', 'Info'].map(f => (
            <button key={f} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${f === 'All' ? 'bg-brand-600 dark:bg-brand-500 text-white border-brand-600' : 'border-[var(--border)] text-[var(--text-muted)] hover:border-brand-400 bg-[var(--bg-secondary)]'}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[var(--border)] text-xs text-[var(--text-secondary)] hover:border-brand-400 bg-[var(--bg-secondary)] transition-all">
            <Filter size={11} /> Filter
          </button>
          <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[var(--border)] text-xs text-[var(--text-secondary)] hover:border-brand-400 bg-[var(--bg-secondary)] transition-all">
            <Download size={11} /> Export
          </button>
        </div>
      </div>

      {/* Summary badges */}
      <div className="flex gap-3 mb-8 flex-wrap animate-fade-up animate-delay-200">
        {[
          { type: 'update', count: extendedLog.filter(l => l.type === 'update').length },
          { type: 'alert', count: extendedLog.filter(l => l.type === 'alert').length },
          { type: 'info', count: extendedLog.filter(l => l.type === 'info').length },
        ].map(({ type, count }) => {
          const cfg = typeConfig[type]
          return (
            <div key={type} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${cfg.color}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
              {count} {cfg.label}s
            </div>
          )
        })}
        <div className="px-3 py-1.5 rounded-full border border-[var(--border)] text-xs text-[var(--text-muted)] bg-[var(--bg-secondary)]">
          {extendedLog.length} total events
        </div>
      </div>

      {/* Timeline */}
      <div className="relative animate-fade-up animate-delay-300">
        {/* Vertical line */}
        <div className="absolute left-[18px] top-0 bottom-0 w-px bg-[var(--border)]" />

        <div className="flex flex-col gap-0">
          {extendedLog.map((entry, i) => {
            const cfg = typeConfig[entry.type]
            const Icon = cfg.icon

            return (
              <div key={entry.id} className="relative pl-12 pb-6 group animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                {/* Dot */}
                <div className={`absolute left-2.5 top-1.5 w-5 h-5 rounded-full border-2 border-[var(--bg-secondary)] ${cfg.dot} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon size={9} className="text-white" />
                </div>

                {/* Card */}
                <div className="card p-4 hover:shadow-md transition-all duration-200 group-hover:border-[var(--text-muted)]/30">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${cfg.color}`}>
                          {cfg.label}
                        </span>
                        <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">{entry.hospital}</span>
                      </div>
                      <div className="text-sm text-[var(--text-primary)] font-medium">{entry.action}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-1">By: {entry.user}</div>
                    </div>
                    <div className="text-xs text-[var(--text-muted)] whitespace-nowrap font-mono flex-shrink-0">{entry.time}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* End */}
        <div className="pl-12 pt-2">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Activity size={11} />
            End of activity log — Load more to view older events
          </div>
        </div>
      </div>
    </div>
  )
}
