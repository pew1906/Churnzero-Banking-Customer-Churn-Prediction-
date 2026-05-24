"""
ChurnZero AI - Model Training Script
Trains XGBoost, LightGBM, Random Forest, and Logistic Regression
on ChurnZero_dataset_v1.csv (8,101 customers, 97 features)

Usage:
    python ml/train_models.py

Output:
    ml/models/trained_models.pkl   - All trained models + encoders
    ml/data/predictions.csv        - Full dataset with predictions
    ml/metadata.json               - Model metrics + feature importance
"""

import pandas as pd
import numpy as np
import pickle
import json
import warnings
warnings.filterwarnings('ignore')

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    roc_auc_score, f1_score, precision_score,
    recall_score, confusion_matrix, precision_recall_curve, auc
)
import xgboost as xgb
import lightgbm as lgb
import shap

DATA_PATH   = 'datasets/ChurnZero_dataset_v1.csv'
OUTPUT_PKL  = 'ml/models/trained_models.pkl'
OUTPUT_CSV  = 'ml/data/predictions.csv'
OUTPUT_META = 'ml/metadata.json'

def main():
    print("Loading data...")
    df = pd.read_csv(DATA_PATH)
    print(f"  {len(df):,} rows × {df.shape[1]} cols  |  churn rate: {df['churn'].mean()*100:.1f}%")

    cat_cols = df.select_dtypes(include=['object']).columns.tolist()
    num_cols = [c for c in df.select_dtypes(include=[np.number]).columns
                if c not in ('customer_id', 'churn')]

    print("\nPreprocessing...")
    df_enc   = df.copy()
    le_dict  = {}
    for col in cat_cols:
        df_enc[col] = df_enc[col].fillna('Unknown')
        le = LabelEncoder()
        df_enc[col] = le.fit_transform(df_enc[col])
        le_dict[col] = le
    for col in num_cols:
        df_enc[col] = df_enc[col].fillna(df_enc[col].median())

    feature_cols = cat_cols + num_cols
    X = df_enc[feature_cols]
    y = df_enc['churn']

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y)

    scaler    = StandardScaler()
    X_train_s = scaler.fit_transform(X_train)
    X_test_s  = scaler.transform(X_test)

    results  = {}
    models   = {}

    # 1. XGBoost
    print("\nTraining XGBoost...")
    m = xgb.XGBClassifier(n_estimators=200, max_depth=6, learning_rate=0.1,
                           scale_pos_weight=5, random_state=42,
                           eval_metric='logloss', verbosity=0)
    m.fit(X_train, y_train)
    y_prob  = m.predict_proba(X_test)[:,1]
    y_pred  = m.predict(X_test)
    pr, rc, _ = precision_recall_curve(y_test, y_prob)
    results['XGBoost'] = {
        'roc_auc':   round(roc_auc_score(y_test, y_prob),    4),
        'f1':        round(f1_score(y_test, y_pred),         4),
        'precision': round(precision_score(y_test, y_pred),  4),
        'recall':    round(recall_score(y_test, y_pred),     4),
        'pr_auc':    round(auc(rc, pr),                      4),
        'cm':        confusion_matrix(y_test, y_pred).tolist(),
    }
    models['xgb'] = m
    print(f"  ROC-AUC {results['XGBoost']['roc_auc']}  F1 {results['XGBoost']['f1']}")

    # 2. LightGBM
    print("Training LightGBM...")
    m = lgb.LGBMClassifier(n_estimators=200, num_leaves=63, learning_rate=0.05,
                            class_weight='balanced', random_state=42, verbose=-1)
    m.fit(X_train, y_train)
    y_prob = m.predict_proba(X_test)[:,1]
    y_pred = m.predict(X_test)
    pr, rc, _ = precision_recall_curve(y_test, y_prob)
    results['LightGBM'] = {
        'roc_auc':   round(roc_auc_score(y_test, y_prob),   4),
        'f1':        round(f1_score(y_test, y_pred),        4),
        'precision': round(precision_score(y_test, y_pred), 4),
        'recall':    round(recall_score(y_test, y_pred),    4),
        'pr_auc':    round(auc(rc, pr),                     4),
        'cm':        confusion_matrix(y_test, y_pred).tolist(),
    }
    models['lgb'] = m
    print(f"  ROC-AUC {results['LightGBM']['roc_auc']}  F1 {results['LightGBM']['f1']}")

    # 3. Random Forest
    print("Training Random Forest...")
    m = RandomForestClassifier(n_estimators=200, max_depth=10,
                                class_weight='balanced', random_state=42, n_jobs=-1)
    m.fit(X_train, y_train)
    y_prob = m.predict_proba(X_test)[:,1]
    y_pred = m.predict(X_test)
    pr, rc, _ = precision_recall_curve(y_test, y_prob)
    results['RandomForest'] = {
        'roc_auc':   round(roc_auc_score(y_test, y_prob),   4),
        'f1':        round(f1_score(y_test, y_pred),        4),
        'precision': round(precision_score(y_test, y_pred), 4),
        'recall':    round(recall_score(y_test, y_pred),    4),
        'pr_auc':    round(auc(rc, pr),                     4),
        'cm':        confusion_matrix(y_test, y_pred).tolist(),
    }
    models['rf'] = m
    print(f"  ROC-AUC {results['RandomForest']['roc_auc']}  F1 {results['RandomForest']['f1']}")

    # 4. Logistic Regression
    print("Training Logistic Regression...")
    m = LogisticRegression(class_weight='balanced', max_iter=500, random_state=42)
    m.fit(X_train_s, y_train)
    y_prob = m.predict_proba(X_test_s)[:,1]
    y_pred = m.predict(X_test_s)
    pr, rc, _ = precision_recall_curve(y_test, y_prob)
    results['LogisticRegression'] = {
        'roc_auc':   round(roc_auc_score(y_test, y_prob),   4),
        'f1':        round(f1_score(y_test, y_pred),        4),
        'precision': round(precision_score(y_test, y_pred), 4),
        'recall':    round(recall_score(y_test, y_pred),    4),
        'pr_auc':    round(auc(rc, pr),                     4),
        'cm':        confusion_matrix(y_test, y_pred).tolist(),
    }
    models['lr'] = m
    print(f"  ROC-AUC {results['LogisticRegression']['roc_auc']}  F1 {results['LogisticRegression']['f1']}")

    # SHAP
    print("\nComputing SHAP values...")
    explainer  = shap.TreeExplainer(models['xgb'])
    shap_vals  = explainer.shap_values(X_test.iloc[:200])
    mean_shap  = np.abs(shap_vals).mean(axis=0)
    shap_df    = pd.DataFrame({'feature': feature_cols, 'shap': mean_shap})
    shap_df    = shap_df.sort_values('shap', ascending=False).head(15)

    # Feature importance
    fi_df = pd.DataFrame({
        'feature': feature_cols,
        'importance': models['xgb'].feature_importances_
    }).sort_values('importance', ascending=False).head(20)

    # Score all customers
    print("\nScoring all customers...")
    all_probs    = models['xgb'].predict_proba(X)[:,1]
    df['churn_probability'] = all_probs
    df['predicted_churn']   = (all_probs > 0.5).astype(int)
    df['risk_level']        = pd.cut(
        all_probs, bins=[0,.3,.6,.8,1.0001],
        labels=['Low','Medium','High','Critical']
    )
    save_cols = ['customer_id','age','gender','tenure_months','annual_income',
                 'churn','churn_probability','predicted_churn','risk_level',
                 'satisfaction_score','total_complaints','nps_score',
                 'region','customer_segment']
    save_cols = [c for c in save_cols if c in df.columns]
    df[save_cols].to_csv(OUTPUT_CSV, index=False)
    print(f"  Saved {len(df):,} predictions → {OUTPUT_CSV}")

    # Save pickle
    artifact = {
        'xgb': models['xgb'], 'lgb': models['lgb'],
        'rf': models['rf'],   'lr': models['lr'],
        'scaler': scaler, 'le_dict': le_dict,
        'feature_cols': feature_cols,
        'cat_cols': cat_cols, 'num_cols': num_cols,
    }
    with open(OUTPUT_PKL, 'wb') as f:
        pickle.dump(artifact, f)
    print(f"  Saved models → {OUTPUT_PKL}")

    # Save metadata
    metadata = {
        'model_results':     results,
        'feature_importance': fi_df.to_dict('records'),
        'shap_importance':    shap_df.to_dict('records'),
        'dataset_stats': {
            'total': int(len(df)), 'churned': int(df['churn'].sum()),
            'churn_rate': round(df['churn'].mean()*100, 2),
        }
    }
    with open(OUTPUT_META, 'w') as f:
        json.dump(metadata, f, indent=2, default=str)
    print(f"  Saved metadata → {OUTPUT_META}")

    print("\n✅ Training complete!\n")
    for name, m in results.items():
        print(f"  {name:20s}  ROC-AUC={m['roc_auc']}  F1={m['f1']}  Prec={m['precision']}  Recall={m['recall']}")

if __name__ == '__main__':
    main()
