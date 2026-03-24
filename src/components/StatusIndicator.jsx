import { getStatusLabel } from '../data/hospitals'

export default function StatusIndicator({ status, showLabel = true }) {
  const configs = {
    available: {
      dot: 'bg-emerald-500',
      badge: 'badge-green',
      label: 'Available',
    },
    limited: {
      dot: 'bg-amber-500',
      badge: 'badge-yellow',
      label: 'Limited',
    },
    full: {
      dot: 'bg-red-500',
      badge: 'badge-red',
      label: 'Full',
    },
  }
  const config = configs[status] || configs.full

  return (
    <span className={config.badge}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} ${status === 'available' ? 'animate-pulse' : ''}`} />
      {showLabel && getStatusLabel(status)}
    </span>
  )
}
