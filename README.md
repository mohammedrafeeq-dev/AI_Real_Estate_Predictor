# RealEstate.AI - Real Estate Price Prediction System

**"AI system that predicts real estate prices with high accuracy"**

RealEstate.AI is a modern, responsive, and portfolio-ready machine learning application that predicts housing prices based on user inputs. The project combines a robust Python-based Machine Learning pipeline with a visually stunning, backend-free web application capable of being deployed seamlessly on standard static hosts like Netlify.

## ✨ Features
*   **Accurate Predictions**: Uses Machine Learning models (evaluated amongst XGBoost, Random Forest, and Linear Regression) to analyze and predict property values.
*   **Standalone Frontend Architecture**: The prediction model runs entirely locally in the browser utilizing pre-computed model weights and statistical imputation parameters. This makes the tool ultra-fast, entirely private, and 100% free to host statically.
*   **Market Insights UI**: Embedded real-time data visualization built with Chart.js to explain Feature Importance and broader market Price Distribution trends.
*   **Premium Design**: Dark/Light mode toggle, sleek glassmorphism UI, smooth micro-animations, and full mobile responsiveness.

## 🛠️ Technologies Used
*   **Machine Learning (Backend Scripting)**: Python, Scikit-Learn, XGBoost, Pandas, Numpy.
*   **Frontend Web Application**: HTML5, Vanilla CSS3 (Advanced custom variables), ECMAScript 6.
*   **Data Visualizations**: Chart.js.

## 📂 Project Structure
```text
AI_Real_Estate_Predictor/
│
├── frontend/                     # Standalone frontend ready for Netlify
│   ├── index.html                # App layout
│   ├── style.css                 # Dark/light glassmorphism styles
│   └── script.js                 # Prediction logic & Chart.js rendering
│
├── ml/                           # Python Data Science Workspace
│   ├── housing_dataset.csv       # Synthetic dataset generated
│   ├── create_notebook.py        # Generates `.ipynb` notebook dynamically
│   ├── model_training.ipynb      # EDA and ML process overview notebook
│   ├── train.py                  # End-to-end ML training pipeline
│   ├── model.pkl                 # Best exported pipeline (Joblib)
│   ├── model_js_export.json      # LR weights extracted for Javascript usage
│   └── requirements.txt          # Python dependencies
│
└── README.md                     # You are here!
```

## 🚀 How It Works
1.  **The Data Pipeline (`ml/`)**: 
    The processing logic successfully simulates a rich dataset reflecting property trends, handles missing values synthetically, applies Standard Scalers, and executes OneHot Encoding. It subsequently trains three competing models (Linear Regression, Random Forest, XGBoost) using Scikit-Learn pipelines.
2.  **Export Strategy**: 
    It exports both the absolute strongest computational model (`model.pkl`) and constructs a modular configuration of the linear combinations directly mapped to JSON format (`model_js_export.json`).
3.  **The Frontend Application (`frontend/`)**: 
    The extracted machine learning weights are seamlessly mapped to the vanilla JavaScript codebase. When users input housing properties, the JS mirrors the backend preprocessing scaling functions internally, computes the dot products securely locally, and instantly visualizes the accurate calculation matrix.

## 🌍 Live Demo & Deployment (Netlify)
This project is engineered intentionally for zero-config Netlify static deployment—obviating the necessity of complex WSGI Python server backends completely.
1.  Sign up algorithms on [Netlify](https://www.netlify.com/).
2.  Simply drag and drop the `frontend/` folder into the site deployment zone.
3.  Your Real Estate AI platform is instantly live and fully operational worldwide.

## 📸 Screenshots
*(Upload images to your `/frontend` directory or a CMS and link them here to showcase the stunning dark mode and prediction insights charts).*

---

*Authored cleanly and efficiently as a robust portfolio project demonstrating full-stack data science capabilities combined with premium modern frontend engineering.*
