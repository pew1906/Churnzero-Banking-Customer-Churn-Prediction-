import { useState } from 'react'
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { TrendingUp, Users, DollarSign } from 'lucide-react'
import ChartCard from '@/components/ui/ChartCard'
import KpiCard from '@/components/ui/KpiCard'
import { RETENTION_ACTIONS } from '@/utils/data'

const STRATEGY_MAP = {
  'Relationship Manager Call': {eff:.78, cost:150},
  'Loyalty Reward Upgrade':    {eff:.71, cost:80},
  'EMI Rate Reduction':        {eff:.65, cost:200},
  'Premium Card Upgrade':      {eff:.62, cost:120},
}

export default function RetentionPage() {
  const [budget, setBudget] = useState(15)
  const [strategy, setStrategy] = useState('Relationship Manager Call')

  const s = STRATEGY_MAP[strategy] || {eff:.70, cost:130}
  const budgetINR = budget * 100000
  const targeted = Math.min(Math.floor(budgetINR / s.cost), 1302)
  const saved = Math.floor(targeted * s.eff)
  const revProtected = ((saved * 14102) / 1000000).toFixed(1)
  const roi = budgetINR > 0 ? ((saved * 14102) / budgetINR).toFixed(1) : 0

  const bubbleData = RETENTION_ACTIONS.map(r => ({ x: r.cost, y: r.eff, z: r.roi * 8, name: r.title, roi: r.roi, color: r.color }))

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard label="Avg Retention ROI"     value="5.8x"  change="Loyalty reward programs"  icon={TrendingUp} color="green" valueColor="text-green-600" />
        <KpiCard label="Customers Saved (MTD)" value="184"   change="Active campaigns running"  icon={Users}      color="blue"  valueColor="text-blue-700"  />
        <KpiCard label="Revenue Saved (MTD)"   value="₹2.6M" change="Since campaign launch"    icon={DollarSign} color="teal"  valueColor="text-teal-600"  />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Strategy Effectiveness vs Cost" subtitle="Bubble size = ROI multiplier. Best = top-left.">
          <ResponsiveContainer width="100%" height={270}>
            <ScatterChart margin={{top:10,right:20,bottom:20,left:-10}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="x" name="Cost (₹)" type="number" domain={[0,350]} tick={{fontSize:10}} label={{value:'Cost per Intervention (₹)',position:'insideBottom',offset:-8,fontSize:10}}/>
              <YAxis dataKey="y" name="Effectiveness" type="number" domain={[40,85]} tick={{fontSize:10}} tickFormatter={v=>v+'%'} label={{value:'Effectiveness %',angle:-90,position:'insideLeft',fontSize:10}}/>
              <Tooltip cursor={{strokeDasharray:'3 3'}} contentStyle={{fontSize:11,borderRadius:8}}
                formatter={(v,name,props) => {
                  if(name==='Cost (₹)') return [`₹${v}`, name]
                  if(name==='Effectiveness') return [`${v}%`, name]
                  return [v, name]
                }}
                content={({active,payload}) => {
                  if(active&&payload&&payload.length){
                    const d=payload[0].payload
                    return <div className="bg-white border border-gray-200 rounded-lg p-2 text-xs shadow-lg">
                      <p className="font-bold text-gray-900">{d.name}</p>
                      <p className="text-gray-600">Cost: ₹{d.x} · Eff: {d.y}%</p>
                      <p className="text-green-600 font-bold">ROI: {d.roi}x</p>
                    </div>
                  }
                  return null
                }}
              />
              <Scatter data={bubbleData} fill="#3b82f6">
                {bubbleData.map((entry,i) => <Cell key={i} fill={entry.color} fillOpacity={0.75}/>)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="🎯 Top Retention Actions" subtitle="Ranked by ROI — click to apply in simulator">
          <div className="space-y-0 divide-y divide-gray-50 max-h-72 overflow-y-auto">
            {[...RETENTION_ACTIONS].sort((a,b) => b.roi-a.roi).map(r => (
              <div key={r.id} className="flex items-center gap-3 py-2.5 px-1">
                <span className="text-xl flex-shrink-0">{r.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{r.title}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-gray-400">Eff: {r.eff}%</span>
                    <span className="text-xs text-gray-400">Cost: ₹{r.cost}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-mono font-extrabold text-green-600">{r.roi}x</p>
                  <p className="text-xs text-gray-400">ROI</p>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Simulator */}
      <ChartCard title="Retention Scenario Simulator" subtitle="Adjust parameters to forecast campaign impact in real time">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-2 mb-5">
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-2">Budget Allocated (₹ Lakhs)</label>
            <input type="range" min="1" max="50" value={budget} onChange={e => setBudget(+e.target.value)} className="w-full accent-blue-700"/>
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>₹1L</span>
              <span className="font-bold text-blue-700">₹{budget}L</span>
              <span>₹50L</span>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-2">Target Segment</label>
            <select className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 text-gray-700">
              <option>All At-Risk (1,302)</option>
              <option>Critical Only (1,299)</option>
              <option>Top 25% by Probability</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-2">Primary Strategy</label>
            <select value={strategy} onChange={e => setStrategy(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 text-gray-700">
              {Object.keys(STRATEGY_MAP).map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label:'Customers Targeted', value: targeted.toLocaleString(), color:'text-blue-700' },
            { label:'Est. Customers Saved', value: saved.toLocaleString(), color:'text-green-600' },
            { label:'Revenue Protected', value:`₹${revProtected}M`, color:'text-teal-600' },
            { label:'Projected ROI', value:`${roi}x`, color:'text-green-600' },
          ].map(m => (
            <div key={m.label} className="bg-gray-50 rounded-xl p-4 text-center">
              <p className={`font-display font-extrabold text-2xl ${m.color}`}>{m.value}</p>
              <p className="text-xs text-gray-400 mt-1">{m.label}</p>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  )
}
