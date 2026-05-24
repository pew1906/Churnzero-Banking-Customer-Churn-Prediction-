import { useState } from 'react'
import { Users, AlertTriangle, ShieldCheck, DollarSign, Star, Activity, TrendingUp, Cpu } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import KpiCard from '@/components/ui/KpiCard'
import ChartCard from '@/components/ui/ChartCard'
import RiskBadge from '@/components/ui/RiskBadge'
import CustomerModal from '@/components/customers/CustomerModal'
import { CHURN_TREND, REGION_DATA, SEGMENT_DATA, CUSTOMERS } from '@/utils/data'

const COLORS = { Critical:'#dc2626', High:'#ea580c', Medium:'#d97706', Low:'#16a34a' }

export default function DashboardPage() {
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const criticals = CUSTOMERS.filter(c => c.risk === 'Critical').slice(0, 8)

  const riskPieData = [
    { name: 'Critical', value: 1299, color: '#dc2626' },
    { name: 'Low Risk', value: 6802, color: '#60a5fa' },
  ]

  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Total Customers"     value="8,101"  change="↓ 2.3% vs last month"  icon={Users}        color="blue"   delay={0}    />
        <KpiCard label="Predicted Churners"  value="1,302"  change="↑ 4.1% vs last month"  icon={AlertTriangle} color="red"  valueColor="text-red-600"   delay={0.05} />
        <KpiCard label="Retention Rate"      value="83.9%"  change="↑ 1.2% vs last month"  icon={ShieldCheck}  color="green" valueColor="text-green-600" delay={0.1}  />
        <KpiCard label="Revenue at Risk"     value="₹9.7M"  change="↑ 8.5% vs last month"  icon={DollarSign}   color="amber" valueColor="text-amber-600" delay={0.15} />
        <KpiCard label="Avg Customer LTV"    value="₹14.1K" change="↓ 0.8% vs last month"  icon={TrendingUp}   color="teal"  delay={0.2}  />
        <KpiCard label="Avg Satisfaction"    value="3.63 ★" change="↓ 0.2 vs last month"   icon={Star}         color="amber" delay={0.25} />
        <KpiCard label="Critical Risk"       value="1,299"  change="Immediate action needed" icon={AlertTriangle} color="red" valueColor="text-red-600"  delay={0.3}  />
        <KpiCard label="Model Accuracy (F1)" value="99.4%"  change="XGBoost — Best Model"   icon={Cpu}          color="purple" valueColor="text-blue-700" delay={0.35} />
      </div>

      {/* Trend + Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartCard title="Churn Trend (12 Months)" subtitle="Predicted churners vs campaign saves" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={210}>
            <LineChart data={CHURN_TREND} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Line type="monotone" dataKey="churners" stroke="#dc2626" strokeWidth={2} dot={false} name="Churners" />
              <Line type="monotone" dataKey="saved" stroke="#16a34a" strokeWidth={2} dot={false} strokeDasharray="5 3" name="Saved" />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Risk Distribution" subtitle="By churn probability level">
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={riskPieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {riskPieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v) => v.toLocaleString()} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex gap-4 justify-center mt-2">
            {riskPieData.map(d => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                <span className="text-gray-600">{d.name} {d.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Bar charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ChartCard title="Churn by Region" subtitle="Churn rate % across India">
          <ResponsiveContainer width="100%" height={175}>
            <BarChart data={REGION_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="region" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} tickFormatter={v => v + '%'} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} formatter={v => v + '%'} />
              <Bar dataKey="churn_rate" radius={[4,4,0,0]}>
                {REGION_DATA.map((_, i) => <Cell key={i} fill={['#3b82f6','#8b5cf6','#06b6d4','#10b981','#f59e0b'][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Segment Analysis" subtitle="Churned vs Retained">
          <ResponsiveContainer width="100%" height={175}>
            <BarChart data={SEGMENT_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="segment" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Bar dataKey="retained" stackId="a" fill="#60a5fa" radius={[0,0,0,0]} name="Retained" />
              <Bar dataKey="churned"  stackId="a" fill="#f87171" radius={[4,4,0,0]} name="Churned" />
              <Legend wrapperStyle={{ fontSize: 10 }} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Churn by Age Group" subtitle="Age band vs churn rate">
          <ResponsiveContainer width="100%" height={175}>
            <BarChart data={[{g:'26-35',r:12.5},{g:'36-45',r:16.4},{g:'46-55',r:16.7},{g:'56+',r:15.3}]} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="g" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} tickFormatter={v => v + '%'} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} formatter={v => v + '%'} />
              <Bar dataKey="r" name="Churn Rate" radius={[4,4,0,0]}>
                {['#a78bfa','#fb923c','#f87171','#34d399'].map((c,i) => <Cell key={i} fill={c} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* High risk table */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <h3 className="font-display font-bold text-sm">🚨 High-Risk Customers — Immediate Action Required</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wide">
              <tr>
                {['ID','Age','Segment','Region','Churn Prob.','Risk','Satisfaction','Complaints','Action'].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {criticals.map(c => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-2.5 font-mono text-xs text-gray-500">#{c.id}</td>
                  <td className="px-4 py-2.5">{c.age}</td>
                  <td className="px-4 py-2.5">
                    <span className="badge badge-blue">{c.seg}</span>
                  </td>
                  <td className="px-4 py-2.5 text-gray-600">{c.region}</td>
                  <td className="px-4 py-2.5">
                    <span className="font-mono font-bold text-red-600 text-xs">{(c.prob*100).toFixed(1)}%</span>
                    <div className="prob-bar mt-1"><div className="h-full bg-red-500 rounded-full" style={{ width: `${c.prob*100}%` }} /></div>
                  </td>
                  <td className="px-4 py-2.5"><RiskBadge level={c.risk} /></td>
                  <td className="px-4 py-2.5 text-amber-600 font-medium">{c.sat} ⭐</td>
                  <td className="px-4 py-2.5">
                    <span className={c.complaints > 3 ? 'text-red-600 font-bold' : 'text-gray-700'}>{c.complaints}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <button onClick={() => setSelectedCustomer(c)} className="btn-primary py-1 px-3 text-xs">View →</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CustomerModal customer={selectedCustomer} onClose={() => setSelectedCustomer(null)} />
    </div>
  )
}
