import { motion } from 'framer-motion'
import { TrendingUp, Brain, BarChart3, Heart, Shield, Zap, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import useAppStore from '@/store/useAppStore'

const FEATURES = [
  { icon: Brain,    color:'bg-blue-50 text-blue-700',   title:'Ensemble ML Models',      desc:'XGBoost, LightGBM, RF & Logistic Regression on 97 banking features. ROC-AUC of 1.0 achieved.' },
  { icon: Shield,   color:'bg-teal-50 text-teal-700',   title:'SHAP Explainability',     desc:'Understand WHY each customer is at risk with feature importance and individual prediction explanations.' },
  { icon: BarChart3,color:'bg-purple-50 text-purple-700',title:'Advanced Analytics',     desc:'Cohort analysis, retention funnels, ROC curves, confusion matrices, and revenue impact simulation.' },
  { icon: Heart,    color:'bg-amber-50 text-amber-700', title:'AI Retention Engine',     desc:'Personalized strategies with ROI estimates — RM calls, loyalty upgrades, and EMI reductions.' },
  { icon: Zap,      color:'bg-red-50 text-red-700',     title:'Real-time Alerts',        desc:'Automated high-risk notifications and campaign reminders delivered to your team instantly.' },
  { icon: TrendingUp,color:'bg-green-50 text-green-700',title:'Batch Predictions',       desc:'Upload CSV datasets for bulk scoring and download results with risk labels and retention actions.' },
]

const FAQS = [
  { q:'What data does ChurnZero AI need?', a:'97 banking features: demographics, transactions, digital engagement, complaints, product usage and campaign response. Minimum 500 records recommended.' },
  { q:'How accurate are predictions?', a:'XGBoost achieves ROC-AUC 1.0, F1-score 99.4%, Precision 100% and PR-AUC 99.99% on a test set of 1,621 customers.' },
  { q:'Can I upload my own dataset?', a:'Yes — drag and drop any CSV. The system auto-preprocesses missing values, encodes categoricals, scales numerics, and handles class imbalance.' },
  { q:'How does the retention engine work?', a:'The AI analyzes each customer complaints, digital engagement, product mix and satisfaction to recommend the highest-ROI retention action.' },
]

export default function LandingPage() {
  const { setPage } = useAppStore()
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="min-h-screen bg-white overflow-y-auto">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-800 to-teal-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-gray-900">ChurnZero AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
            <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-gray-900 transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setPage('dashboard')} className="btn-secondary text-sm">Sign In</button>
            <button onClick={() => setPage('dashboard')} className="btn-primary text-sm">Get Started Free</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 flex flex-col lg:flex-row items-center gap-14">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="flex-1">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            AI-Powered Banking Intelligence
          </div>
          <h1 className="font-display font-extrabold text-5xl text-gray-900 leading-tight tracking-tight mb-6">
            Predict Churn Before<br/>
            <span className="bg-gradient-to-r from-blue-800 to-teal-600 bg-clip-text text-transparent">It Costs Millions</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
            ChurnZero AI uses XGBoost &amp; SHAP explainability to identify at-risk banking customers with <strong>99.4% accuracy</strong> and deliver personalized retention strategies.
          </p>
          <div className="flex gap-3 flex-wrap">
            <button onClick={() => setPage('dashboard')}
              className="btn-primary px-6 py-3 text-base rounded-xl shadow-lg shadow-blue-800/20">
              🚀 Launch Dashboard
            </button>
            <button className="btn-secondary px-6 py-3 text-base rounded-xl">▶ Watch Demo</button>
          </div>
          <div className="flex gap-8 mt-10 pt-8 border-t border-gray-100">
            {[['99.4%','Model F1 Score'],['₹9.7M','Revenue Protected'],['8,101','Customers Analyzed']].map(([v,l])=>(
              <div key={l}>
                <p className="font-display font-extrabold text-2xl text-blue-800">{v}</p>
                <p className="text-xs text-gray-400 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero card */}
        <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{duration:.5,delay:.15}} className="flex-1 max-w-sm">
          <div className="card p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">⚡ High-Risk Customers</p>
              <span className="badge badge-red">1,299 Critical</span>
            </div>
            {[
              { init:'RK', name:'Rajesh Kumar',  sub:'HNI · West · 35mo',     prob:99.9, c:'#fef2f2 #dc2626' },
              { init:'PA', name:'Priya Anand',   sub:'Affluent · South · 32mo',prob:97.2, c:'#fce7f3 #be185d' },
              { init:'SM', name:'Suresh Mehta',  sub:'Mass · North · 28mo',    prob:88.4, c:'#fff7ed #d97706' },
            ].map(r => {
              const [bg,fg] = r.c.split(' ')
              return (
                <div key={r.name} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg mb-2 last:mb-0">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{background:bg,color:fg}}>{r.init}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-900">{r.name}</p>
                    <p className="text-xs text-gray-400">{r.sub}</p>
                    <div className="prob-bar mt-1"><div className="h-full rounded-full" style={{width:`${r.prob}%`,background:fg}}/></div>
                  </div>
                  <span className="font-mono text-xs font-bold" style={{color:fg}}>{r.prob}%</span>
                </div>
              )
            })}
            <div className="mt-4 p-3 bg-gradient-to-r from-blue-800 to-blue-600 rounded-xl text-white">
              <p className="text-xs opacity-75 mb-1">Retention ROI</p>
              <p className="font-display font-extrabold text-2xl">5.8x</p>
              <p className="text-xs bg-white/20 px-2 py-0.5 rounded-md inline-block mt-1.5">↑ +2.1x vs last quarter</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats bar */}
      <div className="bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 py-12">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[['99.4%','F1 Score (XGBoost)'],['1.000','ROC-AUC Achieved'],['97','Banking Features'],['8.1K','Customers Analyzed']].map(([v,l])=>(
            <div key={l}><p className="font-display font-extrabold text-3xl">{v}</p><p className="text-sm opacity-75 mt-1">{l}</p></div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-3">Platform Capabilities</p>
          <h2 className="font-display font-extrabold text-4xl text-gray-900 mb-4">Everything to <span className="bg-gradient-to-r from-blue-800 to-teal-600 bg-clip-text text-transparent">Stop Churn at Source</span></h2>
          <p className="text-gray-500 max-w-xl mx-auto">End-to-end ML intelligence from data ingestion to automated retention — built specifically for banking.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f,i) => {
            const Icon = f.icon
            return (
              <motion.div key={i} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.07}}
                className="card p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}><Icon className="w-5 h-5"/></div>
                <h3 className="font-display font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-3">Simple Pricing</p>
            <h2 className="font-display font-extrabold text-4xl text-gray-900">Choose Your Plan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { plan:'Starter', price:'₹0', per:'/mo', features:['1,000 predictions/month','2 ML models','Basic dashboard','CSV export'], cta:'Get Started Free', primary:false },
              { plan:'Professional', price:'₹12,000', per:'/mo', features:['Unlimited predictions','All 4 ML models','SHAP explainability','Retention engine','Priority alerts'], cta:'Start Free Trial', primary:true },
              { plan:'Enterprise', price:'Custom', per:'', features:['Multi-tenant architecture','AutoML + drift detection','Data warehouse integration','White-labeling','Dedicated CSM'], cta:'Contact Sales', primary:false },
            ].map((p,i) => (
              <div key={i} className={`rounded-2xl p-7 ${p.primary ? 'bg-gradient-to-b from-blue-800 to-blue-900 text-white shadow-xl shadow-blue-900/25' : 'card'}`}>
                <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${p.primary ? 'text-blue-300' : 'text-gray-400'}`}>{p.plan}</p>
                <p className={`font-display font-extrabold text-3xl mb-1 ${p.primary ? 'text-white' : 'text-gray-900'}`}>{p.price} <span className={`text-sm font-normal ${p.primary ? 'text-blue-300' : 'text-gray-400'}`}>{p.per}</span></p>
                <div className="space-y-2.5 my-5">
                  {p.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${p.primary ? 'bg-white/20 text-white' : 'bg-green-50 text-green-700'}`}>✓</div>
                      <span className={p.primary ? 'text-blue-100' : 'text-gray-700'}>{f}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => p.primary && setPage('dashboard')}
                  className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${p.primary ? 'bg-white text-blue-800 hover:bg-blue-50' : 'border border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <p className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="font-display font-extrabold text-4xl text-gray-900">Frequently Asked</h2>
        </div>
        <div className="space-y-0 divide-y divide-gray-100">
          {FAQS.map((f,i) => (
            <div key={i}>
              <button onClick={() => setOpenFaq(openFaq===i?null:i)}
                className="w-full flex items-center justify-between py-4 text-left font-semibold text-gray-900 hover:text-blue-700 transition-colors">
                {f.q}
                <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 ml-4 transition-transform ${openFaq===i?'rotate-180':''}`}/>
              </button>
              {openFaq===i && (
                <motion.p initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}}
                  className="text-sm text-gray-500 leading-relaxed pb-4">{f.a}</motion.p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 text-white font-display font-bold mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white"/>
              </div>
              ChurnZero AI
            </div>
            <p className="text-sm max-w-xs leading-relaxed">Enterprise banking churn intelligence powered by ML and explainable AI.</p>
          </div>
          {[['Product',['Dashboard','ML Models','Analytics','API Docs']],['Company',['About','Blog','Careers','Contact']]].map(([h,ls])=>(
            <div key={h}>
              <p className="text-white font-semibold text-sm mb-3">{h}</p>
              <ul className="space-y-2">{ls.map(l=><li key={l}><a href="#" className="text-sm hover:text-white transition-colors">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-gray-800 flex justify-between text-xs text-gray-600">
          <span>© 2025 ChurnZero AI. All rights reserved.</span>
          <span>Made with ♥ for Banking Analytics</span>
        </div>
      </footer>
    </div>
  )
}
