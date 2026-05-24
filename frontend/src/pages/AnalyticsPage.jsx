import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import ChartCard from '@/components/ui/ChartCard'

const probDist = [
  {range:'0-10%',count:4821,fill:'#60a5fa'},{range:'10-20%',count:1012,fill:'#60a5fa'},
  {range:'20-30%',count:312,fill:'#60a5fa'},{range:'30-40%',count:187,fill:'#60a5fa'},
  {range:'40-50%',count:123,fill:'#60a5fa'},{range:'50-60%',count:89,fill:'#f59e0b'},
  {range:'60-70%',count:74,fill:'#f87171'},{range:'70-80%',count:81,fill:'#ef4444'},
  {range:'80-90%',count:103,fill:'#dc2626'},{range:'90-100%',count:1299,fill:'#b91c1c'},
]
const revenueRisk = [
  {name:'Affluent ₹5.4M',value:5.4,fill:'#3b82f6'},
  {name:'HNI ₹3.1M',value:3.1,fill:'#8b5cf6'},
  {name:'Mass ₹1.2M',value:1.2,fill:'#06b6d4'},
]
const tenureData = [
  {band:'1-2 yr',churned:100,retained:557},
  {band:'2-3 yr',churned:702,retained:3631},
  {band:'3-4 yr',churned:418,retained:2172},
  {band:'4-5 yr',churned:82,retained:439},
]
const digitalData = [
  {logins:'0-5',rate:42.3},{logins:'6-15',rate:28.1},
  {logins:'16-25',rate:18.5},{logins:'26-35',rate:12.4},{logins:'35+',rate:6.2},
]
const complaintData = [
  {complaints:'0',rate:7.2},{complaints:'1',rate:12.4},{complaints:'2',rate:18.9},
  {complaints:'3',rate:28.3},{complaints:'4',rate:45.7},{complaints:'5+',rate:68.1},
]
const cohortColors = ['#3b82f6','#8b5cf6','#06b6d4','#f59e0b','#ef4444','#22c55e','#ec4899','#6366f1']
const months = ['M1','M2','M3','M4','M5','M6','M7','M8','M9','M10','M11','M12']
let s = 42
const rand = () => { s=(s*9301+49297)%233280; return s/233280 }
const cohortData = months.map((m,j) => {
  const obj = {month: m}
  cohortColors.forEach((_,i) => { obj[`Q${Math.floor(i/2)+1}/${i%2===0?'23':'24'}`] = parseFloat(Math.max(55,100-j*4.2-i*1.3-rand()*2).toFixed(1)) })
  return obj
})

export default function AnalyticsPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Churn Probability Distribution" subtitle="Histogram of predicted probabilities across 8,101 customers">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={probDist} margin={{top:4,right:8,bottom:0,left:-20}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="range" tick={{fontSize:9}} angle={-30} textAnchor="end" height={36}/>
              <YAxis tick={{fontSize:10}}/>
              <Tooltip contentStyle={{fontSize:11,borderRadius:8}} formatter={v=>v.toLocaleString()}/>
              <Bar dataKey="count" name="Customers" radius={[4,4,0,0]}>
                {probDist.map((e,i) => <Cell key={i} fill={e.fill}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue at Risk by Segment" subtitle="Estimated CLV loss from predicted churners (₹M)">
          <div className="flex items-center justify-center gap-8">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie data={revenueRisk} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {revenueRisk.map((e,i) => <Cell key={i} fill={e.fill}/>)}
                </Pie>
                <Tooltip contentStyle={{fontSize:11,borderRadius:8}} formatter={v=>`₹${v}M`}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {revenueRisk.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{background:d.fill}}/>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">{d.name}</p>
                    <p className="text-xs text-gray-400">{((d.value/9.7)*100).toFixed(0)}% of total</p>
                  </div>
                </div>
              ))}
              <div className="border-t border-gray-100 pt-2">
                <p className="text-xs text-gray-400">Total at Risk</p>
                <p className="font-display font-bold text-amber-600">₹9.7M</p>
              </div>
            </div>
          </div>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ChartCard title="Churn by Tenure Band" subtitle="Lifecycle stage analysis">
          <ResponsiveContainer width="100%" height={175}>
            <BarChart data={tenureData} margin={{top:4,right:4,bottom:0,left:-24}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="band" tick={{fontSize:10}}/>
              <YAxis tick={{fontSize:10}}/>
              <Tooltip contentStyle={{fontSize:11,borderRadius:8}}/>
              <Bar dataKey="retained" stackId="a" fill="#60a5fa" name="Retained"/>
              <Bar dataKey="churned"  stackId="a" fill="#f87171" name="Churned" radius={[4,4,0,0]}/>
              <Legend wrapperStyle={{fontSize:10}}/>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Digital Logins vs Churn" subtitle="More logins = lower churn risk">
          <ResponsiveContainer width="100%" height={175}>
            <BarChart data={digitalData} margin={{top:4,right:4,bottom:0,left:-24}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="logins" tick={{fontSize:10}}/>
              <YAxis tick={{fontSize:10}} tickFormatter={v=>v+'%'}/>
              <Tooltip contentStyle={{fontSize:11,borderRadius:8}} formatter={v=>v+'%'}/>
              <Bar dataKey="rate" name="Churn Rate" radius={[4,4,0,0]}>
                {digitalData.map((_,i) => <Cell key={i} fill={['#b91c1c','#ef4444','#f59e0b','#22c55e','#16a34a'][i]}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Complaints vs Churn Rate" subtitle="Key churn driver — complaints drive risk">
          <ResponsiveContainer width="100%" height={175}>
            <BarChart data={complaintData} margin={{top:4,right:4,bottom:0,left:-24}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="complaints" tick={{fontSize:10}}/>
              <YAxis tick={{fontSize:10}} tickFormatter={v=>v+'%'}/>
              <Tooltip contentStyle={{fontSize:11,borderRadius:8}} formatter={v=>v+'%'}/>
              <Bar dataKey="rate" name="Churn Rate" radius={[4,4,0,0]}>
                {complaintData.map((_,i) => <Cell key={i} fill={['#22c55e','#86efac','#fbbf24','#f87171','#ef4444','#b91c1c'][i]}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Cohort Retention Analysis" subtitle="Month-by-month retention rate for 8 onboarding cohorts">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={cohortData} margin={{top:4,right:16,bottom:0,left:-20}}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
            <XAxis dataKey="month" tick={{fontSize:10}}/>
            <YAxis domain={[50,100]} tick={{fontSize:10}} tickFormatter={v=>v+'%'}/>
            <Tooltip contentStyle={{fontSize:11,borderRadius:8}} formatter={v=>v+'%'}/>
            <Legend wrapperStyle={{fontSize:10}} iconType="circle"/>
            {cohortColors.map((_,i) => {
              const key = `Q${Math.floor(i/2)+1}/${i%2===0?'23':'24'}`
              return <Line key={key} type="monotone" dataKey={key} stroke={cohortColors[i]} strokeWidth={2} dot={false}/>
            })}
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
