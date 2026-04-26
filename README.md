<div align="center">
  <h1>🏡 AI-Powered Real Estate Price Predictor</h1>
  <p><strong>A production-ready machine learning system predicting property valuations with high accuracy.</strong></p>

  <p>
    <a href="https://ai-real-estate-predictior.netlify.app" target="_blank"><img src="https://img.shields.io/badge/Live_Demo-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Demo"></a>
    <a href="https://youtu.be/PfcptNP0IUg?si=znZOxlKXJpP9L7Zt" target="_blank"><img src="https://img.shields.io/badge/YouTube_Overview-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube"></a>
  </p>
</div>

<hr/>

## 🎯 Project Overview

As an AI Engineer, I architected this end-to-end Machine Learning solution to bridge the gap between complex predictive modeling and seamless user experience. The **AI-Powered Real Estate Price Predictor** analyzes critical property features to generate accurate, real-time market valuations.

This repository demonstrates my capability to build full-stack data science solutions: moving from raw data preprocessing and exploratory data analysis (EDA), through training advanced regression models (XGBoost, Random Forest), right up to deploying a highly optimized, backend-free web application.

### 🌟 Key Highlights
- **Ultra-Fast & Serverless Architecture**: Machine learning model weights are extracted and mapped to Vanilla JavaScript, allowing predictions to run entirely locally in the browser. ZERO delay, 100% private, and incredibly scalable.
- **Advanced Predictive Modeling**: Comparative evaluation between XGBoost, Random Forest, and Linear Regression to establish the statistical baseline. 
- **Dynamic Market Insights**: Embedded, interactive charting (via Chart.js) that explains feature importance and broader market distributions.
- **Premium User Interface**: Implemented a responsive, glassmorphic UI with dark/light mode toggles and micro-animations to create a top-tier user experience.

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
│   └── script.js                 # Prediction matrix logic & visualizations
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
Simply visit the **[Live Demo](https://ai-real-estate-predictior.netlify.app)** to use the platform immediately. 

### Running Locally
To test the web application locally without running the ML pipeline:
1. Clone this repository: `git clone https://github.com/mohammedrafeeq-dev/AI_Real_Estate_Predictor.git`
2. Navigate to the frontend directory: `cd "AI_Real_Estate_Predictor (ML)/frontend"`
3. Open `index.html` in your favorite modern browser (or use VS Code Live Server).

### Re-training the Models
To process the data and retrain the models:
1. Navigate to the ML directory: `cd ml`
2. Install dependencies: `pip install -r requirements.txt`
3. Run the training script: `python train.py`
4. Use the generated `model_js_export.json` to update frontend weights if data changes.

---

<div align="center">
  <i>Developed by <b>Mohammed Rafeeq</b> — Transforming Data into Intelligent Solutions.</i>
</div>
