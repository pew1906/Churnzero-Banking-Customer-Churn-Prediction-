import { Activity, Users, Cpu, Clock } from 'lucide-react'
import KpiCard from '@/components/ui/KpiCard'
import ChartCard from '@/components/ui/ChartCard'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const apiCallData = Array.from({length:12},(_,i)=>({hour:`${i*2}:00`,calls:Math.floor(200+Math.random()*400)}))

const USERS_DATA = [
  { name:'Analyst Kumar', email:'admin@churnzero.ai', role:'Admin',   last:'Just now',  status:'Online', statusColor:'badge-green' },
  { name:'Priya Sharma',  email:'priya@hdfc.com',     role:'Analyst', last:'2h ago',    status:'Online', statusColor:'badge-green' },
  { name:'Rahul Mehta',   email:'rahul@icici.com',    role:'RM',      last:'Yesterday', status:'Away',   statusColor:'badge-amber' },
  { name:'Sneha Patel',   email:'sneha@axis.com',     role:'Viewer',  last:'3 days ago',status:'Offline',statusColor:'bg-gray-100 text-gray-500' },
]
const AUDIT = [
  { ts:'2025-01-21 14:32:01', user:'Analyst Kumar', action:'BATCH_PREDICT', resource:'ChurnZero_dataset_v1.csv', status:'Success' },
  { ts:'2025-01-21 14:28:14', user:'Priya Sharma',  action:'MODEL_COMPARE', resource:'XGBoost vs LightGBM',      status:'Success' },
  { ts:'2025-01-21 13:45:09', user:'Rahul Mehta',   action:'EXPORT_CSV',   resource:'high_risk_customers.csv',  status:'Success' },
  { ts:'2025-01-21 12:12:55', user:'System',         action:'MODEL_RETRAIN',resource:'XGBoost v2.4.1',           status:'Scheduled' },
  { ts:'2025-01-21 09:01:22', user:'Analyst Kumar', action:'LOGIN',         resource:'Dashboard',                status:'Success' },
]
const HEALTH = [
  { label:'ML Model Latency', value:'12ms',   pct:12,  color:'bg-green-500' },
  { label:'Database Load',    value:'34%',    pct:34,  color:'bg-blue-500' },
  { label:'Memory Usage',     value:'68%',    pct:68,  color:'bg-amber-500' },
  { label:'API Uptime',       value:'99.98%', pct:99.98,color:'bg-green-500'},
]

export default function AdminPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard label="Active Users"    value="12"    change="3 online now"         icon={Users}    color="blue"   />
        <KpiCard label="Model Version"   value="v2.4.1" change="Last trained today" icon={Cpu}      color="teal"   />
        <KpiCard label="API Calls (24h)" value="4,219" change="↑ 12% vs yesterday"  icon={Activity} color="purple" valueColor="text-purple-700" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* User management */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
            <h3 className="font-display font-bold text-sm">👥 User Management</h3>
            <button className="btn-primary text-xs py-1.5">+ Add User</button>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wide">
              <tr>{['Name','Role','Last Login','Status','Action'].map(h=><th key={h} className="px-4 py-2.5 text-left">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {USERS_DATA.map((u,i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-2.5"><p className="font-semibold text-gray-900 text-xs">{u.name}</p><p className="text-xs text-gray-400">{u.email}</p></td>
                  <td className="px-4 py-2.5"><span className="badge badge-blue text-xs">{u.role}</span></td>
                  <td className="px-4 py-2.5 text-xs text-gray-400">{u.last}</td>
                  <td className="px-4 py-2.5"><span className={`badge text-xs ${u.statusColor}`}>{u.status}</span></td>
                  <td className="px-4 py-2.5"><button className="text-xs text-blue-700 font-semibold hover:underline">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* System health */}
        <ChartCard title="System Health" subtitle="Real-time monitoring">
          <div className="space-y-4 mt-2">
            {HEALTH.map(h => (
              <div key={h.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-600 font-medium">{h.label}</span>
                  <span className="font-bold text-gray-900">{h.value}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-700 ${h.color}`} style={{ width:`${h.pct}%` }}/>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* API calls chart */}
      <ChartCard title="API Call Volume (24h)" subtitle="Requests per 2-hour window">
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={apiCallData} margin={{top:4,right:8,bottom:0,left:-20}}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
            <XAxis dataKey="hour" tick={{fontSize:10}}/>
            <YAxis tick={{fontSize:10}}/>
            <Tooltip contentStyle={{fontSize:11,borderRadius:8}}/>
            <Line type="monotone" dataKey="calls" stroke="#3b82f6" strokeWidth={2} dot={false} name="API Calls"/>
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Audit logs */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-100">
          <h3 className="font-display font-bold text-sm">📋 Audit Logs</h3>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wide">
            <tr>{['Timestamp','User','Action','Resource','Status'].map(h=><th key={h} className="px-4 py-2.5 text-left whitespace-nowrap">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {AUDIT.map((a,i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-400 whitespace-nowrap">{a.ts}</td>
                <td className="px-4 py-2.5 font-medium text-xs">{a.user}</td>
                <td className="px-4 py-2.5 font-mono text-xs text-blue-700">{a.action}</td>
                <td className="px-4 py-2.5 text-xs text-gray-600 truncate max-w-xs">{a.resource}</td>
                <td className="px-4 py-2.5">
                  <span className={`badge text-xs ${a.status==='Success'?'badge-green':a.status==='Scheduled'?'badge-blue':'badge-amber'}`}>{a.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
