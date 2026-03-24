import { useNavigate } from 'react-router-dom'
import { Activity, Users, Building2, ArrowRight, Shield, Zap, Globe } from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'

const stats = [
  { label: 'Hospitals Tracked', value: '240+' },
  { label: 'Real-time Updates', value: '< 5 min' },
  { label: 'Cities Covered', value: '18' },
  { label: 'Beds Monitored', value: '12,000+' },
]

const features = [
  { icon: Zap, title: 'Real-time Availability', desc: 'Live bed counts updated every 5 minutes across all departments.' },
  { icon: Shield, title: 'Emergency Ready', desc: 'Quick access to emergency contacts and rapid admission requests.' },
  { icon: Globe, title: 'City-wide Coverage', desc: 'Search and filter hospitals across all major cities.' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] overflow-hidden relative">
      {/* Ambient blobs */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-brand-500/10 dark:bg-brand-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-500/10 dark:bg-accent-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid background */}
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-600 dark:bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-600/30">
            <Activity size={18} className="text-white" />
          </div>
          <div>
            <div className="font-display font-bold text-xl text-[var(--text-primary)] leading-none">
              Medi<span className="text-brand-600 dark:text-brand-400">Grid</span>
            </div>
            <div className="text-[9px] text-[var(--text-muted)] font-mono uppercase tracking-widest">Bed Availability System</div>
          </div>
        </div>
        <ThemeToggle />
      </div>

      {/* Hero */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-xs font-medium mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
          Live System — Real-time Hospital Bed Tracking
        </div>

        <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl text-[var(--text-primary)] leading-[1.05] tracking-tight mb-6 animate-fade-up">
          Find Hospital Beds<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-700 dark:from-brand-300 dark:to-brand-500">
            When Every Second
          </span>
          <br />Counts
        </h1>

        <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto mb-14 animate-fade-up animate-delay-100 leading-relaxed">
          MediGrid connects patients with real-time hospital bed availability across Gujarat — General, ICU, Oxygen, and Ventilator beds.
        </p>

        {/* THE TWO MODULE BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center animate-fade-up animate-delay-200">
          {/* User Module Button */}
          <button
            onClick={() => navigate('/user')}
            className="group relative w-full sm:w-auto"
          >
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 opacity-60 blur group-hover:opacity-100 transition-all duration-300" />
            <div className="relative flex items-center gap-4 bg-[var(--bg-secondary)] dark:bg-[var(--bg-tertiary)] border border-brand-200 dark:border-brand-800 rounded-2xl px-8 py-5 text-left hover:bg-brand-50 dark:hover:bg-brand-950/50 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-600 dark:bg-brand-500 flex items-center justify-center shadow-lg flex-shrink-0">
                <Users size={22} className="text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-[var(--text-primary)] text-lg leading-tight">
                  View User Module
                </div>
                <div className="text-[var(--text-muted)] text-sm mt-0.5">
                  Find beds · Hospital info · Emergency
                </div>
              </div>
              <ArrowRight size={20} className="text-brand-500 ml-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Hospital Module Button */}
          <button
            onClick={() => navigate('/hospital/dashboard')}
            className="group relative w-full sm:w-auto"
          >
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent-500 to-accent-600 opacity-40 blur group-hover:opacity-80 transition-all duration-300" />
            <div className="relative flex items-center gap-4 bg-[var(--bg-secondary)] dark:bg-[var(--bg-tertiary)] border border-[var(--border)] rounded-2xl px-8 py-5 text-left hover:border-accent-400 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent-500 flex items-center justify-center shadow-lg flex-shrink-0">
                <Building2 size={22} className="text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-[var(--text-primary)] text-lg leading-tight">
                  View Hospital Module
                </div>
                <div className="text-[var(--text-muted)] text-sm mt-0.5">
                  Dashboard · Bed management · Logs
                </div>
              </div>
              <ArrowRight size={20} className="text-accent-500 ml-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-10">
        <div className="card grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[var(--border)]">
          {stats.map(s => (
            <div key={s.label} className="flex flex-col items-center py-6 px-4 text-center">
              <div className="font-display font-extrabold text-2xl text-brand-600 dark:text-brand-400">{s.value}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map(f => (
            <div key={f.title} className="card p-6 flex flex-col gap-3 hover:border-brand-200 dark:hover:border-brand-800 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950 flex items-center justify-center text-brand-600 dark:text-brand-400">
                <f.icon size={18} />
              </div>
              <div className="font-display font-bold text-[var(--text-primary)] text-sm">{f.title}</div>
              <div className="text-xs text-[var(--text-muted)] leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center pb-8 text-xs text-[var(--text-muted)]">
        MediGrid © 2025 · Frontend Application Development Project · Built with React + Vite + Tailwind CSS
      </div>
    </div>
  )
}
