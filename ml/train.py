import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib
import json

from sklearn.datasets import fetch_openml

def download_and_prepare_data():
    print("Fetching OpenML 'house_prices' dataset (Real-World Data)...")
    housing = fetch_openml(name="house_prices", version=1, as_frame=True, parser='auto')
    df_raw = housing.frame
    
    # Feature Mapping from Ames Housing Data to our UI format
    # GrLivArea: Above grade (ground) living area square feet
    # BedroomAbvGr: Bedrooms above grade
    # FullBath / HalfBath: Bathrooms
    # MSZoning: Identifies the general zoning classification of the sale.
    
    df = pd.DataFrame()
    df['Area'] = df_raw['GrLivArea']
    df['Bedrooms'] = df_raw['BedroomAbvGr']
    df['Bathrooms'] = df_raw['FullBath'] + (0.5 * df_raw['HalfBath'].fillna(0))
    df['Price'] = df_raw['SalePrice']
    
    # Map MSZoning to our UI Location concept
    # RL = Residential Low Density (Suburban)
    # RM = Residential Medium Density (Urban)
    # RH = Residential High Density (Urban)
    # C (all) = Commercial (Downtown)
    # FV = Floating Village Residential (Rural)
    def map_zoning(z):
        if pd.isna(z): return 'Suburban'
        if 'RL' in z: return 'Suburban'
        if 'RM' in z or 'RH' in z: return 'Urban'
        if 'C' in z: return 'Downtown'
        if 'FV' in z: return 'Rural'
        return 'Suburban'
        
    df['Location'] = df_raw['MSZoning'].apply(map_zoning)
    
    # Drop rows without a price to have a clean supervised dataset
    df = df.dropna(subset=['Price'])
    
    # Save a local cache of the real dataset
    df.to_csv('housing_dataset.csv', index=False)
    return df

def main():
    print("1. Generating and Loading Dataset...")
    df = download_and_prepare_data()
    print(f"Dataset Shape: {df.shape}")
    
    # Split features and target
    X = df.drop('Price', axis=1)
    y = df['Price']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # 2. Preprocessing Setup
    numeric_features = ['Area', 'Bedrooms', 'Bathrooms']
    numeric_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler())
    ])

    categorical_features = ['Location']
    categorical_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='most_frequent')),
        ('onehot', OneHotEncoder(handle_unknown='ignore'))
    ])

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, numeric_features),
            ('cat', categorical_transformer, categorical_features)
        ])
    
    # 3. Define Models
    models = {
        'Linear Regression': LinearRegression(),
        'Random Forest': RandomForestRegressor(n_estimators=100, random_state=42),
        'XGBoost': XGBRegressor(random_state=42, n_estimators=100, learning_rate=0.1)
    }
    
    best_model = None
    best_r2 = -float('inf')
    best_name = ""
    best_pipeline = None
    
    print("\n2. Training & Evaluating Models...")
    for name, model in models.items():
        pipeline = Pipeline(steps=[('preprocessor', preprocessor),
                                  ('regressor', model)])
        
        pipeline.fit(X_train, y_train)
        preds = pipeline.predict(X_test)
        
        mae = mean_absolute_error(y_test, preds)
        rmse = np.sqrt(mean_squared_error(y_test, preds))
        r2 = r2_score(y_test, preds)
        
        print(f"--- {name} ---")
        print(f"  MAE:  ${mae:,.2f}")
        print(f"  RMSE: ${rmse:,.2f}")
        print(f"  R2:   {r2:.4f}\n")
        
        if r2 > best_r2:
            best_r2 = r2
            best_model = model
            best_name = name
            best_pipeline = pipeline
            
    print(f"Selected Best Model: {best_name} with R2: {best_r2:.4f}")
    
    # 4. Save Best Model using Joblib
    joblib.dump(best_pipeline, 'model.pkl')
    print("\nSaved best pipeline to model.pkl")
    
    # 5. Export Linear Regression logic to JSON for JavaScript Front-end (Netlify)
    # We always export LR because its formula is easily convertible into JS code
    print("\nExporting Model Logic for JavaScript (Web Use)...")
    lr_pipeline = Pipeline(steps=[('preprocessor', preprocessor),
                                  ('regressor', models['Linear Regression'])])
    lr_pipeline.fit(X_train, y_train)
    
    num_imp = lr_pipeline.named_steps['preprocessor'].transformers_[0][1].named_steps['imputer']
    scaler = lr_pipeline.named_steps['preprocessor'].transformers_[0][1].named_steps['scaler']
    cat_imp = lr_pipeline.named_steps['preprocessor'].transformers_[1][1].named_steps['imputer']
    encoder = lr_pipeline.named_steps['preprocessor'].transformers_[1][1].named_steps['onehot']
    lr_model = lr_pipeline.named_steps['regressor']
    
    js_export = {
        'numeric_features': numeric_features,
        'categorical_features': categorical_features,
        'imputation_medians': {
            'Area': float(num_imp.statistics_[0]),
            'Bedrooms': float(num_imp.statistics_[1]),
            'Bathrooms': float(num_imp.statistics_[2])
        },
        'scaler_mean': scaler.mean_.tolist(),
        'scaler_scale': scaler.scale_.tolist(),
        'categorical_mode': cat_imp.statistics_[0],
        'encoder_categories': encoder.categories_[0].tolist(),
        'intercept': float(lr_model.intercept_),
        'coefficients': lr_model.coef_.tolist()
    }
    
    with open('model_js_export.json', 'w') as f:
        json.dump(js_export, f, indent=4)
    print("Exported Linear Regression weights/logic to model_js_export.json")

if __name__ == "__main__":
    main()
