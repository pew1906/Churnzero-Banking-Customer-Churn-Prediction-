import clsx from 'clsx'

const STYLES = {
  Critical: 'bg-red-50 text-red-700 border border-red-200',
  High:     'bg-orange-50 text-orange-700 border border-orange-200',
  Medium:   'bg-amber-50 text-amber-700 border border-amber-200',
  Low:      'bg-green-50 text-green-700 border border-green-200',
}

export default function RiskBadge({ level, className }) {
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold', STYLES[level] || STYLES.Low, className)}>
      {level}
    </span>
  )
}
