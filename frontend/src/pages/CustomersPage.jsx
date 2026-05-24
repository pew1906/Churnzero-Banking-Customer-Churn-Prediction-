import { useState, useMemo } from 'react'
import { Search, Download, Filter } from 'lucide-react'
import RiskBadge from '@/components/ui/RiskBadge'
import CustomerModal from '@/components/customers/CustomerModal'
import { CUSTOMERS } from '@/utils/data'

const PER_PAGE = 20

export default function CustomersPage() {
  const [search, setSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState('')
  const [regionFilter, setRegionFilter] = useState('')
  const [segFilter, setSegFilter] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    return CUSTOMERS.filter(c => {
      if (search && !String(c.id).includes(search) && !c.region.toLowerCase().includes(search.toLowerCase()) && !c.seg.toLowerCase().includes(search.toLowerCase())) return false
      if (riskFilter && c.risk !== riskFilter) return false
      if (regionFilter && c.region !== regionFilter) return false
      if (segFilter && c.seg !== segFilter) return false
      return true
    })
  }, [search, riskFilter, regionFilter, segFilter])

  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE)
  const totalPages = Math.ceil(filtered.length / PER_PAGE)

  const exportCSV = () => {
    const rows = filtered.map(c => [c.id,c.age,c.gender,c.seg,c.region,c.tenure,c.income,(c.prob*100).toFixed(1)+'%',c.risk,c.sat,c.complaints,c.nps].join(','))
    const blob = new Blob([['ID,Age,Gender,Segment,Region,Tenure,Income,ChurnProb,Risk,Satisfaction,Complaints,NPS', ...rows].join('\n')], { type: 'text/csv' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'churnzero_customers.csv'; a.click()
  }

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
        <div>
          <h2 className="font-display font-bold text-gray-900">Customer Intelligence</h2>
          <p className="text-xs text-gray-400 mt-0.5">{filtered.length} records · 97 ML features</p>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
            <Search className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
              className="bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 w-40"
              placeholder="Search ID, region..." />
          </div>
          {[
            { value: riskFilter, set: setRiskFilter, opts: ['','Critical','High','Medium','Low'], label: 'All Risk' },
            { value: regionFilter, set: setRegionFilter, opts: ['','North','South','East','West','Central'], label: 'All Regions' },
            { value: segFilter, set: setSegFilter, opts: ['','Affluent','HNI','Mass'], label: 'All Segments' },
          ].map((f, i) => (
            <select key={i} value={f.value} onChange={e => { f.set(e.target.value); setPage(1) }}
              className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-gray-50 text-gray-700 cursor-pointer">
              {f.opts.map(o => <option key={o} value={o}>{o || f.label}</option>)}
            </select>
          ))}
          <button onClick={exportCSV} className="btn-primary flex items-center gap-1.5 text-xs py-1.5">
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['ID','Age','Gender','Segment','Region','Tenure','Income','Churn Prob.','Risk','Sat.','Complaints','NPS','Profile'].map(h => (
                <th key={h} className="px-3 py-2.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.map(c => {
              const probColor = c.risk === 'Critical' ? '#dc2626' : c.risk === 'High' ? '#ea580c' : c.risk === 'Medium' ? '#d97706' : '#16a34a'
              return (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 py-2.5 font-mono text-xs text-gray-400">#{c.id}</td>
                  <td className="px-3 py-2.5 text-gray-700">{c.age}</td>
                  <td className="px-3 py-2.5">
                    <span className={`badge text-xs ${c.gender==='Male' ? 'bg-sky-50 text-sky-700' : 'bg-pink-50 text-pink-700'}`}>{c.gender}</span>
                  </td>
                  <td className="px-3 py-2.5"><span className="badge badge-blue">{c.seg}</span></td>
                  <td className="px-3 py-2.5 text-gray-600">{c.region}</td>
                  <td className="px-3 py-2.5 text-gray-600">{c.tenure}m</td>
                  <td className="px-3 py-2.5 text-gray-700">₹{(c.income/1000).toFixed(0)}K</td>
                  <td className="px-3 py-2.5">
                    <span className="font-mono font-bold text-xs" style={{ color: probColor }}>{(c.prob*100).toFixed(1)}%</span>
                    <div className="prob-bar mt-1 w-14"><div className="h-full rounded-full" style={{ width: `${Math.min(c.prob*100,100)}%`, background: probColor }} /></div>
                  </td>
                  <td className="px-3 py-2.5"><RiskBadge level={c.risk} /></td>
                  <td className="px-3 py-2.5 text-amber-600">{c.sat} ⭐</td>
                  <td className="px-3 py-2.5"><span className={c.complaints > 3 ? 'font-bold text-red-600' : 'text-gray-700'}>{c.complaints}</span></td>
                  <td className="px-3 py-2.5"><span className={c.nps < 0 ? 'text-red-600' : c.nps > 50 ? 'text-green-600' : 'text-gray-700'}>{c.nps}</span></td>
                  <td className="px-3 py-2.5">
                    <button onClick={() => setSelected(c)} className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-lg font-semibold hover:bg-blue-100 transition-colors">Profile</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 text-xs text-gray-500">
        <span>Showing {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length}</span>
        <div className="flex gap-1">
          {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i+1).map(p => (
            <button key={p} onClick={() => setPage(p)}
              className={`w-7 h-7 rounded-md text-xs font-medium transition-colors ${p === page ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {p}
            </button>
          ))}
          {totalPages > 7 && <span className="self-center px-1">…{totalPages}</span>}
        </div>
      </div>

      <CustomerModal customer={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
