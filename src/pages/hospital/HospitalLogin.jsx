import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity, Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react'
import ThemeToggle from '../../components/ThemeToggle'

export default function HospitalLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/hospital/dashboard')
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center relative overflow-hidden p-4">
      {/* Ambient */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />

      {/* Theme toggle */}
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-up">
        {/* Card */}
        <div className="card p-8 sm:p-10">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-brand-600 dark:bg-brand-500 flex items-center justify-center shadow-xl shadow-brand-600/30 mb-4">
              <Activity size={24} className="text-white" />
            </div>
            <div className="font-display font-extrabold text-2xl text-[var(--text-primary)] text-center">
              Medi<span className="text-brand-600 dark:text-brand-400">Grid</span> Admin
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1 font-mono uppercase tracking-widest">Hospital Portal</div>
          </div>

          <h2 className="font-display font-bold text-xl text-[var(--text-primary)] text-center mb-1">Welcome back</h2>
          <p className="text-sm text-[var(--text-muted)] text-center mb-8">Sign in to manage your hospital's bed availability</p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5 block">
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@hospital.com"
                  className="input-field pl-11"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5 block">
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-11 pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-[var(--text-muted)] cursor-pointer">
                <input type="checkbox" className="rounded border-[var(--border)] text-brand-600" />
                Remember me
              </label>
              <button type="button" className="text-xs text-brand-600 dark:text-brand-400 hover:underline">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[var(--border)] text-center">
            <span className="text-xs text-[var(--text-muted)]">Patient looking for beds? </span>
            <button onClick={() => navigate('/user')} className="text-xs text-brand-600 dark:text-brand-400 font-semibold hover:underline">
              Patient Portal →
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-[var(--text-muted)] mt-4">
          Demo: Use any email & password to proceed
        </p>
      </div>
    </div>
  )
}
