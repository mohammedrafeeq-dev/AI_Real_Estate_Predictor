<div align="center">
  <img src="https://img.shields.io/badge/AI%20Engineer-Portfolio%20Project-blue?style=for-the-badge&logo=openai" alt="Portfolio Badge"/>
  <h1>🏠 RealEstate.AI</h1>
  <h3>Enterprise-Grade Real Estate Price Prediction System</h3>
  <i>Leveraging Machine Learning & Modern Edge Architecture to Deliver Instant Real Estate Valuations</i>
  <br /><br />

  <a href="https://youtu.be/PfcptNP0IUg?si=znZOxlKXJpP9L7Zt">
    <img src="https://img.shields.io/badge/YouTube-Watch%20Video%20Breakdown-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Watch Demo On YouTube"/>
  </a>
  <br/><br/>
</div>

<hr/>

## 🎯 Project Overview

RealEstate.AI is a highly optimized, dual-stack Machine Learning application built to forecast property values dynamically. By fusing a robust Python-based Data Science pipeline with an ultra-lightweight, backend-free web architectural model, this project completely eliminates server latency and infrastructure bottlenecks. 

It is designed to demonstrate full-stack AI engineering proficiency—bridging the gap between raw statistical modeling and a premium, consumer-ready edge application.

### 🎥 Video Demonstration
Want to see how it was built and how it runs? Dive deep into the architecture, codebase, and a live walkthrough of the project:  
👉 **[Watch the full explanation and demo on YouTube](https://youtu.be/PfcptNP0IUg?si=znZOxlKXJpP9L7Zt)**

---

## ✨ Key Features & Technical Highlights

- **Predictive Intelligence Engine**: Benchmarked against algorithms like `XGBoost`, `Random Forest`, and `Linear Regression` to pinpoint the optimal balance between accuracy and computational portability.
- **Serverless Predictor Architecture (Edge AI)**: The optimal model's weights are extracted into compressed structural matrices (JSON), enabling the Vanilla JavaScript frontend to execute raw dot-product linear algebra natively in the browser. *Zero backend server costs or latency.*
- **Actionable Analytics Dashboards**: Implements real-time `Chart.js` integrations, dynamically mapping feature importance (Lot Area, Year Built, etc.) and live distribution charts alongside your generated predictions.
- **Top-Tier UI/UX Design**: Engineered with a custom responsive Glassmorphism design system. It includes seamless Dark/Light context switching, sleek micro-interactions, and flawless mobile responsiveness.

---

## 🛠️ Technology Stack

**Machine Learning & Data Engineering**
*  **Core**: `Python 3`, `Jupyter`
*  **Modeling Pipeline**: `Scikit-Learn`, `XGBoost`
*  **Data Manipulation**: `Pandas`, `Numpy`

**Frontend & Data Visualization**
*   **Architecture**: `HTML5`, `Vanilla CSS3` (Advanced Custom Variables), `ES6 JavaScript`
*   **Visualizations**: `Chart.js`

---

## 📂 System Architecture

```text
AI_Real_Estate_Predictor/
│
├── frontend/                     # Edge execution frontend (Netlify Ready)
│   ├── index.html                # Application layout
│   ├── style.css                 # Dark/light glassmorphism styles
│   └── script.js                 # Local ML prediction logic & Chart.js rendering
│
├── ml/                           # Python Data Science Workspace
│   ├── housing_dataset.csv       # Dataset
│   ├── create_notebook.py        # Generates `.ipynb` notebook dynamically
│   ├── model_training.ipynb      # EDA and ML process walk-through notebook
│   ├── train.py                  # End-to-end ML training pipeline
│   ├── model.pkl                 # Best exported pipeline (Joblib)
│   ├── model_js_export.json      # ML Weights payload mapped for Javascript execution
│   └── requirements.txt          # Python dependencies
│
└── README.md                     # Documentation
```

---

## 🚀 The Data Science Workflow

1.  **Ingestion & Preprocessing**: The system ingests housing data, autonomously imputes missing segments, and scales distributions using `StandardScaler` alongside rigorous `OneHotEncoding` processing.
2.  **Model Evaluation**: Competing models are trained. The absolute strongest computational model spanning portability and accuracy is preserved. 
3.  **Portability Export**: The system constructs a localized JSON map (`model_js_export.json`) of linear coefficients, effectively translating Python logic into a universal, ultra-light payload format.
4.  **Edge Execution Client-Side**: The JavaScript handler parses the mathematical payload, replicating Scikit-Learn's transformation pipelines natively in the browser to generate instantaneous forecasts entirely offline.

---

## 🌍 Try It Yourself (Netlify Deploy)

This project adopts an advanced Edge computation mindset, engineered intentionally for zero-config static deployment. You don't need a Python WSGI stack to deploy it.

1.  Create a free account on [Netlify](https://www.netlify.com/).
2.  Simply drag and drop the `frontend/` folder into the manual deploy zone.
3.  Your powerful AI platform is instantly globally distributed via Netlify's CDN.

---

<div align="center">
  <b>Developed with precision to push algorithmic performance to the edge.</b><br>
  <i>Demonstrating Full-Stack Data Science & Elite Modern Web Engineering.</i>
</div>
