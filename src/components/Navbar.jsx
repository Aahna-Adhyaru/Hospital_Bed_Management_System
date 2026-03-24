import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Activity, ChevronLeft, Menu, X } from 'lucide-react'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'

export default function Navbar({ variant = 'user' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const userLinks = [
    { label: 'Home', to: '/user' },
    { label: 'Hospitals', to: '/user/hospitals' },
  ]

  const hospitalLinks = [
    { label: 'Dashboard', to: '/hospital/dashboard' },
    { label: 'Update Beds', to: '/hospital/update-beds' },
    { label: 'Bed Status', to: '/hospital/bed-status' },
    { label: 'Activity Log', to: '/hospital/activity-log' },
  ]

  const links = variant === 'user' ? userLinks : hospitalLinks
  const canGoBack = location.pathname.split('/').length > 2

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg-secondary)]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          {canGoBack && (
            <button
              onClick={() => navigate(-1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-brand-600 dark:bg-brand-500 flex items-center justify-center shadow-lg">
              <Activity size={16} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-[var(--text-primary)] text-lg leading-none">Medi<span className="text-brand-600 dark:text-brand-400">Grid</span></span>
              <div className="text-[9px] text-[var(--text-muted)] font-mono uppercase tracking-widest leading-none">
                {variant === 'user' ? 'Patient Portal' : 'Hospital Admin'}
              </div>
            </div>
          </Link>
        </div>

        {/* Nav links (desktop) */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                location.pathname === link.to
                  ? 'bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {variant === 'user' ? (
            <Link to="/hospital/dashboard" className="hidden sm:flex btn-primary text-xs py-2">
              Hospital Admin →
            </Link>
          ) : (
            <Link to="/user" className="hidden sm:flex btn-secondary text-xs py-2">
              Patient View →
            </Link>
          )}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 flex flex-col gap-1">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                location.pathname === link.to
                  ? 'bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
