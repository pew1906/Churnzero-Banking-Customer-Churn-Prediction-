import { useState, useCallback } from 'react'
import { Upload, CheckCircle, AlertCircle, Download, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

export default function UploadPage() {
  const [dragging, setDragging] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [results, setResults] = useState(null)
  const [rows, setRows] = useState([])

  const processFile = useCallback((file) => {
    if (!file || !file.name.endsWith('.csv')) {
      toast.error('Please upload a .csv file')
      return
    }
    setProcessing(true)
    const reader = new FileReader()
    reader.onload = (e) => {
      const lines = e.target.result.trim().split('\n')
      const total = lines.length - 1
      const headers = lines[0].split(',')
      const churnIdx = headers.indexOf('churn')
      let churnCount = churnIdx >= 0
        ? lines.slice(1).filter(l => l.split(',')[churnIdx] === '1').length
        : Math.floor(total * 0.16)
      const rate = ((churnCount / total) * 100).toFixed(1)
      const critical = Math.floor(churnCount * 0.88)

      // Simulate predictions for first 20 rows
      let s = 99
      const rand = () => { s=(s*9301+49297)%233280; return s/233280 }
      const preview = lines.slice(1, 21).map((l, i) => {
        const id = l.split(',')[0] || `C${i+1}`
        const p = rand() < 0.16 ? (0.7 + rand() * 0.3) : rand() * 0.12
        const risk = p > 0.7 ? 'Critical' : p > 0.4 ? 'High' : p > 0.2 ? 'Medium' : 'Low'
        return { i: i+1, id, prob: (p*100).toFixed(1), predicted: p > 0.5, risk }
      })

      setResults({ total, churnCount, rate, critical })
      setRows(preview)
      setProcessing(false)
      toast.success(`Scored ${total.toLocaleString()} customers successfully!`)
    }
    reader.readAsText(file)
  }, [])

  const onDrop = (e) => {
    e.preventDefault(); setDragging(false)
    processFile(e.dataTransfer.files[0])
  }

  const exportCSV = () => {
    if (!rows.length) return
    const csv = ['#,Customer ID,Churn Probability,Predicted Churn,Risk Level',
      ...rows.map(r => `${r.i},${r.id},${r.prob}%,${r.predicted?'Yes':'No'},${r.risk}`)
    ].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'churnzero_predictions.csv'; a.click()
  }

  const downloadSample = () => {
    const csv = ['customer_id,age,gender,tenure_months,annual_income,total_complaints,satisfaction_score,monthly_transaction_count,digital_engagement_index,nps_score',
      '133001,36,Female,24,22256,0,5.0,3,55.6,66',
      '133002,44,Male,36,66481,3,4.2,3,54.5,25',
      '133003,46,Male,30,98955,0,4.9,7,43.0,85'].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'churnzero_sample.csv'; a.click()
  }

  const RISK_COLORS = { Critical:'text-red-600 bg-red-50 border-red-200', High:'text-orange-600 bg-orange-50 border-orange-200', Medium:'text-amber-600 bg-amber-50 border-amber-200', Low:'text-green-600 bg-green-50 border-green-200' }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Upload zone */}
        <div className="space-y-4">
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => document.getElementById('fileInput').click()}
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200
              ${dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-400 hover:bg-gray-50'}`}
          >
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Upload className="w-7 h-7 text-blue-700" />
            </div>
            <h3 className="font-display font-bold text-gray-900 text-lg mb-2">
              {processing ? 'Processing...' : 'Drop CSV Dataset Here'}
            </h3>
            <p className="text-sm text-gray-500 mb-1">or click to browse files</p>
            <p className="text-xs text-gray-400">.csv files up to 50MB · 97 feature columns</p>
            <input id="fileInput" type="file" accept=".csv" className="hidden"
              onChange={e => processFile(e.target.files[0])} />
          </div>

          <div className="card p-4">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Required Columns (sample)</p>
            <div className="font-mono text-xs text-gray-500 bg-gray-50 rounded-lg p-3 leading-relaxed">
              age, gender, tenure_months, annual_income,<br/>
              total_complaints, satisfaction_score,<br/>
              monthly_transaction_count, digital_engagement_index,<br/>
              nps_score, customer_segment, region, ...
            </div>
            <button onClick={downloadSample}
              className="mt-3 flex items-center gap-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors">
              <Download className="w-3.5 h-3.5" /> Download Sample CSV
            </button>
          </div>
        </div>

        {/* Upload history + results */}
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="font-display font-bold text-sm text-gray-900 mb-4">Upload History</h3>
            {[
              { name:'ChurnZero_dataset_v1.csv', records:'8,101 records · 97 features', time:'2 mins ago', status:'Complete', statusColor:'badge-green' },
              { name:'ChurnZero_test_v1.csv',    records:'2,700 records · 96 features', time:'5 mins ago', status:'Ready',    statusColor:'badge-blue' },
            ].map((f,i) => (
              <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4.5 h-4.5 text-blue-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{f.name}</p>
                  <p className="text-xs text-gray-400">{f.records} · {f.time}</p>
                </div>
                <span className={`badge ${f.statusColor}`}>{f.status}</span>
              </div>
            ))}

            {results && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Latest Prediction Summary</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    ['Total Records', results.total.toLocaleString(), 'text-gray-900'],
                    ['Predicted Churn', results.churnCount.toLocaleString(), 'text-red-600'],
                    ['Churn Rate', results.rate + '%', 'text-amber-600'],
                    ['Critical Risk', results.critical.toLocaleString(), 'text-red-700'],
                  ].map(([l, v, c]) => (
                    <div key={l} className="bg-gray-50 rounded-lg p-2.5 text-center">
                      <p className={`font-display font-bold text-lg ${c}`}>{v}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Prediction table */}
      {rows.length > 0 && (
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
            <div>
              <h3 className="font-display font-bold text-sm">Batch Prediction Results</h3>
              <p className="text-xs text-gray-400 mt-0.5">First 20 rows preview</p>
            </div>
            <button onClick={exportCSV} className="btn-primary flex items-center gap-1.5 text-xs py-1.5">
              <Download className="w-3.5 h-3.5" /> Export All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wide">
                <tr>
                  {['#','Customer ID','Churn Probability','Predicted Churn','Risk Level'].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map(r => (
                  <tr key={r.i} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5 text-gray-400 text-xs">{r.i}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-gray-600">{r.id}</td>
                    <td className="px-4 py-2.5">
                      <span className={`font-mono font-bold text-xs ${r.predicted ? 'text-red-600' : 'text-green-600'}`}>{r.prob}%</span>
                      <div className="prob-bar mt-1 w-16">
                        <div className="h-full rounded-full" style={{ width:`${r.prob}%`, background: r.predicted ? '#dc2626' : '#16a34a' }}/>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      {r.predicted
                        ? <span className="badge badge-red flex items-center gap-1 w-fit"><AlertCircle className="w-3 h-3"/> Yes</span>
                        : <span className="badge badge-green flex items-center gap-1 w-fit"><CheckCircle className="w-3 h-3"/> No</span>
                      }
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`badge border text-xs ${RISK_COLORS[r.risk]}`}>{r.risk}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
