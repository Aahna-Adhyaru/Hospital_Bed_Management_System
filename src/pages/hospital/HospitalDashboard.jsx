import { useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
import { Bed, Activity, TrendingUp, Users, AlertCircle, Clock } from 'lucide-react'
import { hospitals } from '../../data/hospitals'

Chart.register(...registerables)

const demoHospital = hospitals[0]

function StatCard({ icon: Icon, label, value, sub, color, trend }) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={18} className="text-white" />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' : 'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400'}`}>
            <TrendingUp size={10} className={trend < 0 ? 'rotate-180' : ''} />
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <div className="font-display font-extrabold text-3xl text-[var(--text-primary)]">{value}</div>
        <div className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mt-0.5">{label}</div>
        {sub && <div className="text-xs text-[var(--text-muted)] mt-0.5">{sub}</div>}
      </div>
    </div>
  )
}

function DonutChart({ id, available, total, color, label }) {
  const ref = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy()
    const ctx = ref.current.getContext('2d')
    chartRef.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Available', 'Occupied'],
        datasets: [{
          data: [available, total - available],
          backgroundColor: [color, 'rgba(148,163,184,0.15)'],
          borderColor: ['transparent', 'transparent'],
          borderRadius: 4,
          spacing: 2,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.parsed} beds`
            }
          }
        }
      }
    })
    return () => chartRef.current?.destroy()
  }, [available, total, color])

  const pct = Math.round((available / total) * 100)

  return (
    <div className="card p-4 flex flex-col items-center gap-2">
      <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{label}</div>
      <div className="relative w-24 h-24">
        <canvas ref={ref} />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="font-display font-extrabold text-lg text-[var(--text-primary)]">{pct}%</div>
        </div>
      </div>
      <div className="text-xs text-[var(--text-muted)]">
        <span className="font-semibold text-[var(--text-primary)]">{available}</span> / {total}
      </div>
    </div>
  )
}

function LineChartPanel() {
  const ref = useRef(null)
  const chartRef = useRef(null)
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy()
    const ctx = ref.current.getContext('2d')
    const gradient = ctx.createLinearGradient(0, 0, 0, 200)
    gradient.addColorStop(0, 'rgba(13, 148, 136, 0.3)')
    gradient.addColorStop(1, 'rgba(13, 148, 136, 0)')
    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'General',
            data: [40, 55, 38, 62, 45, 70, 45],
            borderColor: '#3b82f6',
            backgroundColor: 'transparent',
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#3b82f6',
            borderWidth: 2,
          },
          {
            label: 'ICU',
            data: [10, 8, 12, 6, 8, 5, 8],
            borderColor: '#a855f7',
            backgroundColor: 'transparent',
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#a855f7',
            borderWidth: 2,
          },
          {
            label: 'Oxygen',
            data: [20, 25, 18, 30, 22, 35, 22],
            borderColor: '#06b6d4',
            backgroundColor: 'transparent',
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#06b6d4',
            borderWidth: 2,
          },
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              borderRadius: 5,
              useBorderRadius: true,
              color: 'rgb(148,163,184)',
              font: { family: 'DM Sans', size: 11 }
            }
          },
          tooltip: { mode: 'index', intersect: false }
        },
        scales: {
          x: {
            grid: { color: 'rgba(148,163,184,0.08)' },
            ticks: { color: 'rgb(148,163,184)', font: { family: 'DM Sans', size: 11 } }
          },
          y: {
            grid: { color: 'rgba(148,163,184,0.08)' },
            ticks: { color: 'rgb(148,163,184)', font: { family: 'DM Sans', size: 11 } }
          }
        }
      }
    })
    return () => chartRef.current?.destroy()
  }, [])

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="font-display font-bold text-[var(--text-primary)]">Weekly Availability Trend</div>
          <div className="text-xs text-[var(--text-muted)] mt-0.5">Available beds by type — this week</div>
        </div>
        <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
          <Clock size={11} /> Last 7 days
        </div>
      </div>
      <div className="h-52">
        <canvas ref={ref} />
      </div>
    </div>
  )
}

export default function HospitalDashboard() {
  const b = demoHospital.beds
  const totalBeds = b.general.total + b.icu.total + b.oxygen.total + b.ventilator.total
  const totalAvailable = b.general.available + b.icu.available + b.oxygen.available + b.ventilator.available

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between flex-wrap gap-4 animate-fade-up">
        <div>
          <div className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-widest mb-1">Dashboard</div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)]">
            {demoHospital.name}
          </h1>
          <p className="text-[var(--text-secondary)] mt-1 text-sm">{demoHospital.address}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            System Live
          </div>
          <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] px-3 py-2 card">
            <Clock size={11} /> Updated {demoHospital.lastUpdated}
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fade-up animate-delay-100">
        <StatCard icon={Bed} label="Total Beds" value={totalBeds} sub="All departments" color="bg-brand-600 dark:bg-brand-500" trend={2} />
        <StatCard icon={Activity} label="Available" value={totalAvailable} sub="Ready for patients" color="bg-emerald-500" trend={8} />
        <StatCard icon={AlertCircle} label="ICU Available" value={b.icu.available} sub={`of ${b.icu.total} total`} color="bg-purple-500" trend={-5} />
        <StatCard icon={Users} label="Ventilator" value={b.ventilator.available} sub={`of ${b.ventilator.total} total`} color="bg-amber-500" trend={0} />
      </div>

      {/* Donut charts row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 animate-fade-up animate-delay-200">
        <DonutChart label="General" available={b.general.available} total={b.general.total} color="#3b82f6" />
        <DonutChart label="ICU" available={b.icu.available} total={b.icu.total} color="#a855f7" />
        <DonutChart label="Oxygen" available={b.oxygen.available} total={b.oxygen.total} color="#06b6d4" />
        <DonutChart label="Ventilator" available={b.ventilator.available} total={b.ventilator.total} color="#f59e0b" />
      </div>

      {/* Line chart */}
      <div className="animate-fade-up animate-delay-300">
        <LineChartPanel />
      </div>
    </div>
  )
}
