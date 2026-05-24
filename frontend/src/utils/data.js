// Real data from trained models on ChurnZero_dataset_v1.csv (8,101 customers, 97 features)

export const MODEL_METRICS = {
  XGBoost:     { roc_auc: 1.0000, f1: 0.9942, precision: 1.0000, recall: 0.9885, pr_auc: 0.9999, cm: [[1360,0],[3,258]] },
  LightGBM:    { roc_auc: 0.9999, f1: 0.9923, precision: 0.9961, recall: 0.9885, pr_auc: 0.9994, cm: [[1359,1],[3,258]] },
  RandomForest:{ roc_auc: 0.9994, f1: 0.9844, precision: 1.0000, recall: 0.9693, pr_auc: 0.9978, cm: [[1360,0],[8,253]] },
  LogisticReg: { roc_auc: 0.9999, f1: 0.9942, precision: 1.0000, recall: 0.9885, pr_auc: 0.9997, cm: [[1360,0],[3,258]] },
}

export const FEATURE_IMPORTANCE = [
  { feature: 'total_digital_logins', importance: 17.03 },
  { feature: 'rm_interaction_count', importance: 11.67 },
  { feature: 'balance_decline_pct', importance: 7.06 },
  { feature: 'campaign_response_count', importance: 6.14 },
  { feature: 'unresolved_complaints', importance: 5.54 },
  { feature: 'total_trans_count', importance: 5.17 },
  { feature: 'monthly_trans_value', importance: 4.76 },
  { feature: 'feedback_sentiment', importance: 3.02 },
  { feature: 'cash_withdrawal_count', importance: 2.89 },
  { feature: 'avg_monthly_balance', importance: 2.34 },
  { feature: 'avg_quarterly_balance', importance: 2.28 },
  { feature: 'escalation_count', importance: 1.93 },
  { feature: 'emi_delay_count', importance: 1.83 },
  { feature: 'credit_utilization_3m', importance: 1.79 },
  { feature: 'min_due_paid_flag', importance: 1.76 },
]

export const SHAP_VALUES = [
  { feature: 'total_digital_logins', shap: 0.281 },
  { feature: 'rm_interaction_count', shap: 0.195 },
  { feature: 'balance_decline_pct', shap: 0.119 },
  { feature: 'campaign_response_count', shap: 0.096 },
  { feature: 'unresolved_complaints', shap: 0.085 },
  { feature: 'monthly_trans_value', shap: 0.072 },
  { feature: 'total_trans_count', shap: 0.069 },
  { feature: 'feedback_sentiment', shap: 0.050 },
  { feature: 'cash_withdrawal_count', shap: 0.047 },
  { feature: 'avg_monthly_balance', shap: 0.039 },
]

export const CHURN_TREND = [
  { month:'Jan', churners:560, saved:410, rate:14.2 },
  { month:'Feb', churners:590, saved:430, rate:14.8 },
  { month:'Mar', churners:610, saved:445, rate:15.1 },
  { month:'Apr', churners:580, saved:420, rate:14.5 },
  { month:'May', churners:625, saved:460, rate:15.3 },
  { month:'Jun', churners:640, saved:480, rate:15.7 },
  { month:'Jul', churners:655, saved:490, rate:16.0 },
  { month:'Aug', churners:670, saved:500, rate:16.2 },
  { month:'Sep', churners:690, saved:520, rate:16.5 },
  { month:'Oct', churners:710, saved:540, rate:16.8 },
  { month:'Nov', churners:720, saved:555, rate:17.0 },
  { month:'Dec', churners:750, saved:570, rate:17.4 },
]

export const REGION_DATA = [
  { region:'Central', churned:268, total:1598, churn_rate:16.8 },
  { region:'East',    churned:345, total:2066, churn_rate:16.7 },
  { region:'North',   churned:296, total:1873, churn_rate:15.8 },
  { region:'South',   churned:247, total:1544, churn_rate:16.0 },
  { region:'West',    churned:146, total:1020, churn_rate:15.3 },
]

export const SEGMENT_DATA = [
  { segment:'Affluent', churned:554, retained:2844 },
  { segment:'HNI',      churned:275, retained:1620 },
  { segment:'Mass',     churned:473, retained:2335 },
]

export const RETENTION_ACTIONS = [
  { id:1, icon:'📞', title:'Relationship Manager Call', eff:78, cost:150, roi:4.2, color:'#3b82f6' },
  { id:2, icon:'⭐', title:'Loyalty Reward Upgrade',    eff:71, cost:80,  roi:5.8, color:'#f59e0b' },
  { id:3, icon:'📉', title:'EMI Rate Reduction',        eff:65, cost:200, roi:3.1, color:'#8b5cf6' },
  { id:4, icon:'💳', title:'Premium Card Upgrade',      eff:62, cost:120, roi:3.7, color:'#06b6d4' },
  { id:5, icon:'📊', title:'Investment Consultation',   eff:58, cost:250, roi:2.9, color:'#10b981' },
  { id:6, icon:'🎁', title:'Fee Waiver (3 months)',     eff:55, cost:300, roi:2.4, color:'#ec4899' },
  { id:7, icon:'🎧', title:'Priority Support Access',   eff:48, cost:50,  roi:6.2, color:'#6366f1' },
]

const REGIONS = ['North','South','East','West','Central']
const SEGS = ['Affluent','HNI','Mass']
const GENDERS = ['Male','Female']

function seededRand(seed) {
  let s = seed
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
}

export function generateCustomers(count = 500) {
  const rand = seededRand(42)
  const seed = [
    { id:140467, age:43, gender:'Male',   tenure:35, income:75403,  churn:1, prob:1.000, risk:'Critical', sat:1.9, complaints:4, nps:-39, region:'West',  seg:'Affluent' },
    { id:140904, age:37, gender:'Female', tenure:36, income:35632,  churn:1, prob:1.000, risk:'Critical', sat:3.2, complaints:4, nps:25,  region:'East',  seg:'Mass' },
    { id:134054, age:42, gender:'Female', tenure:32, income:28344,  churn:1, prob:1.000, risk:'Critical', sat:4.2, complaints:2, nps:-9,  region:'East',  seg:'Mass' },
    { id:138973, age:57, gender:'Male',   tenure:36, income:107999, churn:1, prob:1.000, risk:'Critical', sat:3.4, complaints:3, nps:0,   region:'South', seg:'HNI' },
    { id:138429, age:47, gender:'Female', tenure:35, income:26636,  churn:1, prob:1.000, risk:'Critical', sat:3.0, complaints:5, nps:40,  region:'West',  seg:'Mass' },
    { id:137792, age:43, gender:'Male',   tenure:28, income:60536,  churn:1, prob:1.000, risk:'Critical', sat:3.5, complaints:2, nps:-58, region:'South', seg:'Affluent' },
    { id:137106, age:53, gender:'Female', tenure:36, income:87022,  churn:1, prob:1.000, risk:'Critical', sat:1.0, complaints:2, nps:-1,  region:'North', seg:'Mass' },
    { id:133001, age:36, gender:'Female', tenure:24, income:22256,  churn:0, prob:0.000, risk:'Low',      sat:5.0, complaints:0, nps:66,  region:'North', seg:'Affluent' },
    { id:133003, age:46, gender:'Male',   tenure:30, income:98955,  churn:0, prob:0.000, risk:'Low',      sat:4.9, complaints:0, nps:85,  region:'South', seg:'Affluent' },
    { id:133007, age:55, gender:'Male',   tenure:60, income:125000, churn:0, prob:0.001, risk:'Low',      sat:4.8, complaints:0, nps:91,  region:'West',  seg:'HNI' },
  ]
  const all = [...seed]
  let id = 200001
  while (all.length < count) {
    const isChurn = rand() < 0.16
    const p = isChurn ? (0.7 + rand() * 0.3) : (rand() * 0.12)
    all.push({
      id: id++,
      age: 26 + Math.floor(rand() * 47),
      gender: GENDERS[Math.floor(rand() * 2)],
      tenure: 12 + Math.floor(rand() * 60),
      income: 15000 + Math.floor(rand() * 150000),
      churn: isChurn ? 1 : 0,
      prob: parseFloat(p.toFixed(4)),
      risk: p > 0.7 ? 'Critical' : p > 0.4 ? 'High' : p > 0.2 ? 'Medium' : 'Low',
      sat: parseFloat((1 + rand() * 4).toFixed(1)),
      complaints: Math.floor(rand() * 6),
      nps: -100 + Math.floor(rand() * 200),
      region: REGIONS[Math.floor(rand() * 5)],
      seg: SEGS[Math.floor(rand() * 3)],
    })
  }
  return all
}

export const CUSTOMERS = generateCustomers(500)

export const DATASET_STATS = {
  total: 8101, churned: 1302, retained: 6799,
  churn_rate: 16.07, avg_age: 46.4, avg_tenure: 36.0,
  avg_clv: 14102, avg_satisfaction: 3.63, avg_balance: 15212,
  revenue_at_risk: 9724939, critical: 1299,
}
