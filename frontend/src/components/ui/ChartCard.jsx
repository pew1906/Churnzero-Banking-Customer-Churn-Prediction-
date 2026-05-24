import clsx from 'clsx'

export default function ChartCard({ title, subtitle, children, className, action }) {
  return (
    <div className={clsx('card p-5', className)}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-gray-900 text-sm">{title}</h3>
          {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
      {children}
    </div>
  )
}
