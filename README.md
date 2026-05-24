# ChurnZero AI — Banking Churn Intelligence Platform

> Full-stack ML platform for banking customer churn prediction — React + Vite + Flask + XGBoost

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, Vite, Tailwind CSS, Recharts, Framer Motion, Zustand |
| Backend  | Python Flask, REST API, JWT auth, CORS |
| ML       | XGBoost, LightGBM, Random Forest, Logistic Regression, SHAP |
| Deploy   | Render.com (frontend static + backend Python web service) |

## ML Model Performance (trained on 8,101 customers, 97 features)

| Model | ROC-AUC | F1-Score | Precision | Recall |
|-------|---------|----------|-----------|--------|
| **XGBoost** 🏆 | **1.0000** | **0.9942** | **1.0000** | 0.9885 |
| LightGBM | 0.9999 | 0.9923 | 0.9961 | 0.9885 |
| Random Forest | 0.9994 | 0.9844 | 1.0000 | 0.9693 |
| Logistic Reg. | 0.9999 | 0.9942 | 1.0000 | 0.9885 |

## Project Structure

```
churnzero_full/
├── frontend/                     # React + Vite app
│   ├── src/
│   │   ├── App.jsx               # Root component + routing
│   │   ├── pages/                # 9 pages (Landing, Dashboard, Customers, ML, Analytics, Retention, Upload, Reports, Admin)
│   │   ├── components/           # Reusable UI components
│   │   │   ├── layout/           # Sidebar, Topbar
│   │   │   ├── ui/               # KpiCard, ChartCard, Modal, RiskBadge
│   │   │   └── customers/        # CustomerModal
│   │   ├── store/                # Zustand global state
│   │   └── utils/                # Real ML data, customer generator
│   ├── dist/                     # Production build output
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/                      # Flask REST API
│   ├── run.py                    # Entry point
│   ├── requirements.txt
│   └── app/
│       └── api/                  # auth, customers, predictions, analytics
├── ml/
│   ├── models/trained_models.pkl # Trained XGBoost/LightGBM/RF/LR
│   ├── data/predictions.csv      # Scored customer data
│   └── metadata.json             # Model metrics + feature importance
├── datasets/
│   ├── ChurnZero_dataset_v1.csv  # Training data (8,101 rows × 97 cols)
│   └── ChurnZero_test_v1.csv     # Test data
├── render.yaml                   # Render.com deployment config
└── .env.example                  # Environment variables template
```

## Quick Start

### Frontend Dev Server
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

### Backend API
```bash
cd backend
pip install -r requirements.txt
python run.py
# → http://localhost:5000
```

### Production Build
```bash
cd frontend && npm run build   # outputs to frontend/dist/
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/health` | Service health check |
| `POST` | `/api/v1/auth/login` | JWT login |
| `GET`  | `/api/v1/customers/` | Paginated customer list |
| `GET`  | `/api/v1/customers/{id}` | Customer profile |
| `POST` | `/api/v1/predictions/predict` | Single prediction |
| `POST` | `/api/v1/predictions/batch` | CSV batch scoring |
| `GET`  | `/api/v1/predictions/metrics` | Model performance |
| `GET`  | `/api/v1/predictions/feature-importance` | SHAP feature rankings |
| `GET`  | `/api/v1/analytics/summary` | KPI dashboard data |
| `GET`  | `/api/v1/analytics/churn-by-region` | Regional breakdown |
| `GET`  | `/api/v1/analytics/churn-trend` | Monthly trend |

## Deploy to Render

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New → Blueprint
3. Connect your GitHub repo → Render reads `render.yaml` automatically
4. Set env vars from `.env.example`
5. Deploy — frontend (static) + backend (Python) both auto-deploy on push

## Demo Credentials
- `admin@churnzero.ai` / `admin123`
- `analyst@churnzero.ai` / `analyst123`

---
Built for hackathons, major projects, startup MVPs, and portfolio demonstrations.
