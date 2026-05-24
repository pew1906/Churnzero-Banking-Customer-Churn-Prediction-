import Modal from '@/components/ui/Modal'
import RiskBadge from '@/components/ui/RiskBadge'
import { RETENTION_ACTIONS } from '@/utils/data'

export default function CustomerModal({ customer: c, onClose }) {
  if (!c) return null
  const prob = (c.prob * 100).toFixed(1)
  const riskColor = c.risk === 'Critical' ? '#dc2626' : c.risk === 'High' ? '#ea580c' : c.risk === 'Medium' ? '#d97706' : '#16a34a'
  const avatarBg = c.gender === 'Male' ? '#dbeafe' : '#fce7f3'
  const avatarColor = c.gender === 'Male' ? '#1e40af' : '#be185d'
  const actions = RETENTION_ACTIONS.slice(0, 4)

  return (
    <Modal open={!!c} onClose={onClose} title={`Customer #${c.id} — ${c.risk} Risk`} size="lg">
      {/* Profile Header */}
      <div className="flex gap-4 p-4 bg-gray-50 rounded-xl mb-5">
        <div className="w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-lg flex-shrink-0"
          style={{ background: avatarBg, color: avatarColor }}>
          {c.gender[0]}{String(c.id).slice(-2)}
        </div>
        <div className="flex-1">
          <p className="font-display font-bold text-gray-900 text-lg">Customer {c.id}</p>
          <p className="font-mono text-xs text-gray-400 mt-0.5">ID: {c.id} · {c.gender} · Age {c.age}</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            <span className="badge badge-blue">{c.seg}</span>
            <span className="badge badge-purple">{c.region}</span>
            <span className={c.tenure >= 36 ? 'badge badge-green' : 'badge badge-amber'}>{c.tenure}m tenure</span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="font-display font-extrabold text-3xl" style={{ color: riskColor }}>{prob}%</p>
          <p className="text-xs text-gray-400 mt-0.5">Churn Probability</p>
          <div className="w-20 h-2 bg-gray-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${prob}%`, background: riskColor }} />
          </div>
          <RiskBadge level={c.risk} className="mt-2" />
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-gray-50 rounded-xl p-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">📊 Financial Profile</h4>
          {[['Annual Income', `₹${c.income.toLocaleString()}`], ['Segment', c.seg], ['Tenure', `${c.tenure} months`], ['Region', c.region]].map(([k, v]) => (
            <div key={k} className="flex justify-between items-center py-1.5 border-b border-gray-100 last:border-0 text-sm">
              <span className="text-gray-500">{k}</span>
              <span className="font-semibold text-gray-900">{v}</span>
            </div>
          ))}
        </div>
        <div className="bg-gray-50 rounded-xl p-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">😊 Engagement Signals</h4>
          {[
            ['Satisfaction', `⭐ ${c.sat}`, c.sat < 3 ? 'text-red-600' : 'text-green-600'],
            ['NPS Score', c.nps, c.nps < 0 ? 'text-red-600' : c.nps > 50 ? 'text-green-600' : 'text-gray-900'],
            ['Complaints', c.complaints, c.complaints > 2 ? 'text-red-600' : 'text-gray-900'],
            ['Churn Status', c.churn ? 'Churned' : 'Retained', c.churn ? 'text-red-600' : 'text-green-600'],
          ].map(([k, v, color]) => (
            <div key={k} className="flex justify-between items-center py-1.5 border-b border-gray-100 last:border-0 text-sm">
              <span className="text-gray-500">{k}</span>
              <span className={`font-semibold ${color}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Retention Actions */}
      {c.prob > 0.5 && (
        <div className="bg-gray-50 rounded-xl p-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">🎯 AI Retention Recommendations</h4>
          <div className="grid grid-cols-2 gap-3">
            {actions.map(a => (
              <button key={a.id} className="p-3 bg-white border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all text-left">
                <div className="text-lg mb-2">{a.icon}</div>
                <p className="font-semibold text-sm text-gray-900">{a.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">Effectiveness: {a.eff}%</p>
                <p className="text-xs font-bold text-green-600 mt-1">ROI: {a.roi}x</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </Modal>
  )
}
