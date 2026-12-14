# LeadMind AI

An explainable AI-powered lead scoring and customer conversion prediction system built using Machine Learning, FastAPI and React.

## Project Overview

LeadMind AI predicts the likelihood of customer conversion and helps marketing teams prioritize potential leads. It also explains individual predictions using SHAP feature contributions.

## Key Features

- Customer conversion prediction
- Intelligent lead prioritization
- Explainable AI using SHAP
- Real-time predictions
- Interactive React dashboard
- FastAPI REST API
- Customer input validation
- Automated data preprocessing

## Technology Stack

| Component | Technology |
|---|---|
| Programming | Python, JavaScript |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn, XGBoost |
| Explainable AI | SHAP |
| Backend | FastAPI, Pydantic |
| Frontend | React, Vite, CSS |
| Model Storage | Joblib |
| Version Control | Git, GitHub |

## System Architecture

```mermaid
flowchart TD
    A[React Dashboard] --> B[FastAPI]
    B --> C[Input Validation]
    C --> D[Data Preprocessing]
    D --> E[XGBoost Model]
    E --> F[Conversion Score]
    E --> G[SHAP Explanation]
    F --> H[Lead Priority]
    H --> I[Prediction Dashboard]
    G --> I
```

## Dataset

UCI Bank Marketing Dataset

- Original records: 41,188
- Cleaned records: 41,176
- Problem type: Binary Classification
- Target: Customer subscription to a bank term deposit
- Call duration excluded to prevent data leakage

## Machine Learning Models Evaluated

- Logistic Regression
- Random Forest
- XGBoost

XGBoost was selected based on validation performance.

## Final Model Performance

| Metric | Result |
|---|---:|
| Accuracy | 88% |
| Precision | 47% |
| Recall | 59% |
| F1 Score | 0.52 |
| Average Precision | 0.4793 |
| Decision Threshold | 0.20 |

## Installation

Clone the repository:

```bash
git clone https://github.com/Aniket8191/LeadMind-AI.git
cd LeadMind-AI
```

### Backend Setup

Python 3.12 is recommended.

```bash
cd backend
python3.12 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

On macOS, XGBoost may require:

```bash
brew install libomp
```

API documentation:
http://127.0.0.1:8000/docs

### Frontend Setup

Open another terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Dashboard:
http://localhost:5173

## Limitations

- Trained on historical banking campaign data.
- Conversion scores are uncalibrated probability estimates.
- SHAP contributions explain model predictions, not causal relationships.
- Independent external evaluation is required to establish real-world performance.
- The test set was previously used for baseline evaluation.

## Future Improvements

- Cloud deployment
- Bulk customer prediction
- CSV file upload
- Database integration
- CRM integration
- Model monitoring
- Probability calibration

## Author

Aniket Sulane

AI/ML Engineering | Python | Machine Learning | Full Stack Development

GitHub: https://github.com/Aniket8191
