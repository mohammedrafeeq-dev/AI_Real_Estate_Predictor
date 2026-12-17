<div align="center">
  <h1>🏡 AI-Powered Real Estate Price Predictor</h1>
  <p><strong>An educational home-price estimator that runs an exported linear regression model in the browser.</strong></p>

  <p>
    <a href="https://rafeeq-real-estate-predictor.vercel.app/" target="_blank"><img src="https://img.shields.io/badge/Live_Demo-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Demo"></a>
    <a href="https://youtu.be/PfcptNP0IUg?si=znZOxlKXJpP9L7Zt" target="_blank"><img src="https://img.shields.io/badge/YouTube_Overview-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube"></a>
  </p>
</div>

<hr/>

## 🎯 Project Overview

The **AI-Powered Real Estate Price Predictor** estimates home sale prices from floor area, bedrooms, bathrooms and location. The demo uses one **browser-side linear regression** model exported from the Python pipeline. The Python training pipeline compares it with Random Forest and XGBoost, but neither tree model runs in the demo.

### 🌟 Key Highlights
- **In-Browser Predictions**: JavaScript applies the exported linear regression weights locally without a prediction server.
- **Advanced Predictive Modeling**: Comparative evaluation between XGBoost, Random Forest, and Linear Regression to establish the statistical baseline. 
- **Model and data charts**: Normalized absolute coefficients from the browser model, and historical sale-price counts from the full 1,460-row Ames dataset. Neither chart measures feature importance or describes the current housing market.
- **Premium User Interface**: Implemented a responsive, glassmorphic UI with dark/light mode toggles and micro-animations to create a top-tier user experience.

### Browser Model Results

On the repository's Ames Housing data (`ml/housing_dataset.csv`, 1,460 records), the browser predictor scored **R² 0.667**, with a **mean absolute error of $33,286** and an **RMSE of $50,523** on 292 held-out sales. This uses the same 80/20 split as `ml/train.py` (1,168 training records, `random_state=42`). It calls the actual `frontend/script.js` prediction function with its embedded weights and $50,000 price floor, before display rounding. It does not use the full-precision JSON export or a score from another model.

This evaluates the function on all held-out rows, including inputs the current form cannot accept (such as half baths). The benchmark covers this historical split only; it does not measure performance in other housing markets.

To reproduce from the repository root with Node.js and the Python ML dependencies installed, run `python ml/evaluate_browser.py`.

---

## 📺 Project Walkthrough

Gain a deeper look into the architecture, model training process, and application deployment in my comprehensive video walkthrough:

> **[▶️ Watch the Full Explanation on YouTube](https://youtu.be/PfcptNP0IUg?si=znZOxlKXJpP9L7Zt)**

---

## 🛠️ Technology Stack

### Machine Learning & Data Pipeline
- **Python 3.10+**: Core programming language.
- **Scikit-Learn & XGBoost**: Pipeline creation, feature engineering, and predictive modeling.
- **Pandas & NumPy**: Data manipulation, synthetic data generation, and matrix operations.
- **Jupyter Notebook**: Interactive EDA and model evaluation visualization.

### Frontend Application
- **Vanilla JavaScript (ES6)**: In-browser model execution and scaling simulations.
- **HTML5 & CSS3**: Advanced CSS variables, glassmorphism, responsive grid/flexbox layouts.
- **Chart.js**: Dynamic, real-time data visualization.

---

## 📂 Repository Structure

```text
AI_Real_Estate_Predictor/
│
├── frontend/                     # Client-side web application
│   ├── index.html                # Main application interface
│   ├── style.css                 # Advanced styling (Dark/Light mode)
│   ├── script.js                 # Prediction logic and chart calculations
│   └── ames-sale-prices.json     # Price column from the full Ames dataset
│
├── ml/                           # Data Science & Model Training Workspace
│   ├── housing_dataset.csv       # Dataset used for training/testing
│   ├── train.py                  # End-to-end Python ML training pipeline
│   ├── model_training.ipynb      # EDA and model selection notebook
│   ├── model.pkl                 # Best exported pipeline (Joblib)
│   └── model_js_export.json      # ML Weights optimized for browser usage
│
└── README.md                     # Project documentation
```

---

## 🚀 Getting Started

### Access the App
Simply visit the **[Live Demo](https://rafeeq-real-estate-predictor.vercel.app/)** to use the platform immediately. 

### Running Locally
To test the web application locally without running the ML pipeline:
1. Clone this repository: `git clone https://github.com/mohammedrafeeq-dev/AI_Real_Estate_Predictor.git`
2. Navigate to the frontend directory: `cd AI_Real_Estate_Predictor/frontend`
3. Run `python -m http.server 8000` and open `http://localhost:8000` to serve the chart data along with the page.

### Re-training the Models
To process the data and retrain the models:
1. Navigate to the ML directory: `cd ml`
2. Install dependencies: `pip install -r requirements.txt`
3. Run the training script: `python train.py`
4. Use the generated `model_js_export.json` to update frontend weights if data changes. If `housing_dataset.csv` changes, refresh the browser's price data from the repository root:
   ```bash
   python -c 'import csv,json; print(json.dumps([int(row["Price"]) for row in csv.DictReader(open("ml/housing_dataset.csv"))], separators=(",", ":")))' > frontend/ames-sale-prices.json
   ```

---

<div align="center">
  <i>Developed by <b>Mohammed Rafeeq</b> — Transforming Data into Intelligent Solutions.</i>
</div>
