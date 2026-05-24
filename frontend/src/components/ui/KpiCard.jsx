import { motion } from 'framer-motion'
import clsx from 'clsx'

const COLORS = {
  blue:   { icon: 'bg-blue-50',   text: 'text-blue-700' },
  red:    { icon: 'bg-red-50',    text: 'text-red-700' },
  green:  { icon: 'bg-green-50',  text: 'text-green-700' },
  amber:  { icon: 'bg-amber-50',  text: 'text-amber-700' },
  teal:   { icon: 'bg-teal-50',   text: 'text-teal-700' },
  purple: { icon: 'bg-purple-50', text: 'text-purple-700' },
}

export default function KpiCard({ label, value, change, icon: Icon, color = 'blue', valueColor, delay = 0 }) {
  const c = COLORS[color] || COLORS.blue
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className="kpi-card group"
    >
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{label}</p>
      <p className={clsx('font-display font-extrabold text-2xl tracking-tight mb-1', valueColor || 'text-gray-900')}>{value}</p>
      {change && <p className="text-xs text-gray-400 font-medium">{change}</p>}
      {Icon && (
        <div className={clsx('absolute right-4 top-4 w-9 h-9 rounded-lg flex items-center justify-center', c.icon)}>
          <Icon className={clsx('w-4.5 h-4.5', c.text)} />
        </div>
      )}
    </motion.div>
  )
}
