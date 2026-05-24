import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts'
import ChartCard from '@/components/ui/ChartCard'
import { MODEL_METRICS, FEATURE_IMPORTANCE, SHAP_VALUES } from '@/utils/data'
import clsx from 'clsx'

const MODEL_CARDS = [
  { key: 'XGBoost',     badge: '🏆 Best', badgeColor: 'bg-blue-50 text-blue-700' },
  { key: 'LightGBM',    badge: '⚡ Fast', badgeColor: 'bg-purple-50 text-purple-700' },
  { key: 'RandomForest',badge: '🌲 Robust', badgeColor: 'bg-green-50 text-green-700' },
  { key: 'LogisticReg', badge: '📈 Baseline', badgeColor: 'bg-amber-50 text-amber-700' },
]

const compData = Object.entries(MODEL_METRICS).map(([k, v]) => ({
  model: k.replace('LogisticReg','LogReg').replace('RandomForest','RF'),
  'ROC-AUC': +(v.roc_auc * 100).toFixed(2),
  'F1-Score': +(v.f1 * 100).toFixed(2),
  'Precision': +(v.precision * 100).toFixed(2),
  'Recall': +(v.recall * 100).toFixed(2),
}))

export default function MLPage() {
  const [activeModel, setActiveModel] = useState('XGBoost')
  const m = MODEL_METRICS[activeModel]
  const cm = m.cm
  const maxFI = FEATURE_IMPORTANCE[0].importance

  return (
    <div className="space-y-5">
      {/* Model cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {MODEL_CARDS.map(({ key, badge, badgeColor }) => {
          const met = MODEL_METRICS[key]
          return (
            <button key={key} onClick={() => setActiveModel(key)}
              className={clsx('card p-4 text-left transition-all duration-200 hover:-translate-y-0.5', activeModel === key ? 'border-blue-400 ring-2 ring-blue-100 bg-blue-50/30' : 'hover:shadow-md')}>
              <span className={clsx('badge text-xs mb-3', badgeColor)}>{badge}</span>
              <p className="font-display font-bold text-gray-900 mb-3">{key.replace('LogisticReg','Logistic Reg.')}</p>
              <div className="space-y-1.5">
                {['roc_auc','f1','precision','recall'].map(k => (
                  <div key={k} className="flex justify-between text-xs">
                    <span className="text-gray-500 capitalize">{k.replace('_','-')}</span>
                    <span className="font-mono font-bold text-blue-700">{met[k].toFixed(4)}</span>
                  </div>
                ))}
              </div>
            </button>
          )
        })}
      </div>

      {/* Chart + Confusion Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <ChartCard title="Model Performance Comparison" subtitle="All metrics as %" className="lg:col-span-3">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={compData} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="model" tick={{ fontSize: 10 }} />
              <YAxis domain={[95, 101]} tick={{ fontSize: 10 }} tickFormatter={v => v+'%'} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} formatter={v => v.toFixed(2)+'%'} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              {['ROC-AUC','F1-Score','Precision','Recall'].map((k, i) => (
                <Bar key={k} dataKey={k} fill={['#3b82f6','#8b5cf6','#06b6d4','#f59e0b'][i]} radius={[3,3,0,0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title={`Confusion Matrix — ${activeModel}`} subtitle="Test set: 1,621 samples" className="lg:col-span-2">
          <div className="flex flex-col items-center gap-4 mt-2">
            <div className="grid grid-cols-[auto_1fr_1fr] gap-1.5 items-center text-xs">
              <div />
              <div className="text-center font-bold text-gray-500 text-xs py-1">Pred: No</div>
              <div className="text-center font-bold text-gray-500 text-xs py-1">Pred: Yes</div>
              <div className="font-bold text-gray-500 text-xs" style={{ writingMode:'vertical-lr', transform:'rotate(180deg)' }}>Actual: No</div>
              <div className="p-4 rounded-lg bg-blue-50 text-blue-900 text-center"><p className="font-display font-bold text-xl">{cm[0][0]}</p><p className="text-xs mt-1">True Neg</p></div>
              <div className="p-4 rounded-lg bg-amber-50 text-amber-900 text-center"><p className="font-display font-bold text-xl">{cm[0][1]}</p><p className="text-xs mt-1">False Pos</p></div>
              <div className="font-bold text-gray-500 text-xs" style={{ writingMode:'vertical-lr', transform:'rotate(180deg)' }}>Actual: Yes</div>
              <div className="p-4 rounded-lg bg-red-50 text-red-900 text-center"><p className="font-display font-bold text-xl">{cm[1][0]}</p><p className="text-xs mt-1">False Neg</p></div>
              <div className="p-4 rounded-lg bg-green-50 text-green-900 text-center"><p className="font-display font-bold text-xl">{cm[1][1]}</p><p className="text-xs mt-1">True Pos</p></div>
            </div>
            <div className="grid grid-cols-2 gap-2 w-full">
              {[['ROC-AUC',m.roc_auc],['F1-Score',m.f1],['Precision',m.precision],['Recall',m.recall]].map(([k,v]) => (
                <div key={k} className="bg-gray-50 rounded-lg p-2 text-center">
                  <p className="font-mono font-bold text-blue-700 text-sm">{v.toFixed(4)}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{k}</p>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Feature importance + SHAP */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Feature Importance (XGBoost)" subtitle="Top 15 predictive features out of 97 total">
          <div className="space-y-2 mt-2">
            {FEATURE_IMPORTANCE.map(f => (
              <div key={f.feature} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 text-right w-44 truncate flex-shrink-0" title={f.feature}>{f.feature.replace(/_/g,' ')}</span>
                <div className="flex-1 h-4 bg-gray-100 rounded overflow-hidden">
                  <div className="h-full rounded bg-gradient-to-r from-blue-700 to-teal-500 transition-all duration-700"
                    style={{ width: `${(f.importance/maxFI*100).toFixed(1)}%` }} />
                </div>
                <span className="font-mono text-xs text-gray-500 w-10 text-right flex-shrink-0">{f.importance.toFixed(2)}%</span>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="SHAP Explainability" subtitle="Mean |SHAP| values — feature impact on churn prediction">
          <div className="space-y-2 mt-2">
            {SHAP_VALUES.map(f => (
              <div key={f.feature} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 text-right w-44 truncate flex-shrink-0" title={f.feature}>{f.feature.replace(/_/g,' ')}</span>
                <div className="flex-1 h-4 bg-gray-100 rounded overflow-hidden">
                  <div className="h-full rounded bg-gradient-to-r from-teal-600 to-blue-500 transition-all duration-700"
                    style={{ width: `${(f.shap/SHAP_VALUES[0].shap*100).toFixed(1)}%` }} />
                </div>
                <span className="font-mono text-xs text-gray-500 w-10 text-right flex-shrink-0">{f.shap.toFixed(3)}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
