import { useTheme } from '../context/ThemeContext'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle({ className = '' }) {
  const { dark, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`relative w-10 h-10 flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-tertiary)] hover:border-brand-500 hover:text-brand-500 text-[var(--text-secondary)] transition-all duration-200 ${className}`}
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
