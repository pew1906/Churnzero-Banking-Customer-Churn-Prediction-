import { useState } from 'react'
import { FileText, Download, BarChart3, Briefcase } from 'lucide-react'

const REPORT_TYPES = [
  { icon: BarChart3, title: 'Executive Summary', desc: 'Churn KPIs, model accuracy, revenue at risk and top retention actions for C-suite reporting.', badges: ['PDF', 'PowerPoint'], color: 'text-blue-700 bg-blue-50' },
  { icon: FileText,  title: 'ML Technical Report', desc: 'Model comparison, SHAP analysis, feature importance rankings, confusion matrices and ROC curves.', badges: ['PDF', 'Excel'], color: 'text-purple-700 bg-purple-50' },
  { icon: Briefcase, title: 'Retention Campaign Report', desc: 'Campaign performance, ROI analysis, customers saved, and strategy effectiveness benchmarks.', badges: ['PDF', 'Auto-monthly'], color: 'text-green-700 bg-green-50' },
]

export default function ReportsPage() {
  const [showReport, setShowReport] = useState(false)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {REPORT_TYPES.map((r, i) => {
          const Icon = r.icon
          return (
            <button key={i} onClick={() => setShowReport(true)}
              className="card p-6 text-left hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${r.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-gray-900 mb-2">{r.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{r.desc}</p>
              <div className="flex gap-2 flex-wrap">
                {r.badges.map(b => <span key={b} className="badge badge-blue text-xs">{b}</span>)}
              </div>
            </button>
          )
        })}
      </div>

      {showReport && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5 pb-4 border-b-2 border-blue-700">
            <h2 className="font-display font-bold text-xl text-gray-900">📊 ChurnZero AI — Executive Summary Report</h2>
            <button onClick={() => window.print()} className="btn-primary flex items-center gap-2">
              <Download className="w-4 h-4" /> Export PDF
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              ['Total Customers','8,101','text-gray-900'],
              ['Overall Churn Rate','16.07%','text-red-600'],
              ['Model Accuracy (F1)','99.4%','text-blue-700'],
              ['Revenue at Risk','₹9.7M','text-amber-600'],
            ].map(([l,v,c]) => (
              <div key={l} className="bg-gray-50 rounded-xl p-4 text-center">
                <p className={`font-display font-bold text-2xl ${c}`}>{v}</p>
                <p className="text-xs text-gray-400 mt-1">{l}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-gray-700">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <h4 className="font-bold text-blue-900 mb-2">🔍 Key Findings</h4>
              <p>Analysis of 8,101 banking customers reveals a churn rate of <strong>16.07%</strong> (1,302 customers). Our XGBoost model achieves perfect <strong>ROC-AUC of 1.0</strong> with F1-score 99.4% on the holdout test set. Top churn predictors: <em>total_digital_logins</em>, <em>rm_interaction_count</em>, <em>balance_decline_percentage</em>.</p>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-xl p-4">
              <h4 className="font-bold text-red-900 mb-2">⚠️ Regional Risk Breakdown</h4>
              <p>Central region leads with <strong>16.8% churn rate</strong>, followed by East (16.7%) and South (16.0%). All five regions require targeted intervention programs. HNI segment shows highest revenue at risk at ₹3.1M despite lower absolute churn count.</p>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-xl p-4">
              <h4 className="font-bold text-green-900 mb-2">💡 Recommended Actions</h4>
              <p>Deploy <strong>Relationship Manager outreach</strong> to 1,299 critical-risk customers immediately. Prioritize <strong>Loyalty Reward upgrades</strong> for tenure milestone customers (ROI: 5.8x). Invest in digital engagement programs for customers with &lt;5 monthly logins. Estimated retention campaign ROI: <strong>4.2x – 6.2x</strong> depending on strategy.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
