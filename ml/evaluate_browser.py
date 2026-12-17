"""Evaluate the shipped browser predictor on the same split as train.py."""

import json
from pathlib import Path
import subprocess

import pandas as pd
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split


HERE = Path(__file__).resolve().parent

# Load the shipped JS unchanged. No DOM is needed to call predictPrice.
RUN_PREDICTOR = """
const fs = require('node:fs');
const vm = require('node:vm');
const sandbox = { document: { addEventListener() {} } };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(process.argv[1], 'utf8'), sandbox);
const rows = JSON.parse(fs.readFileSync(0, 'utf8'));
const inputValue = value => value == null ? '' : String(value);
const preds = rows.map(r => sandbox.predictPrice(
    r.Location, inputValue(r.Area), inputValue(r.Bedrooms), inputValue(r.Bathrooms)));
process.stdout.write(JSON.stringify(preds));
"""


def main():
    data = pd.read_csv(HERE / "housing_dataset.csv")
    train, holdout = train_test_split(data, test_size=0.2, random_state=42)
    script = HERE.parent / "frontend" / "script.js"
    result = subprocess.run(
        ["node", "-e", RUN_PREDICTOR, str(script)],
        input=holdout.drop(columns="Price").to_json(orient="records"),
        capture_output=True,
        check=True,
        text=True,
    )
    predicted = json.loads(result.stdout)
    actual = holdout["Price"]
    print(f"Rows: {len(data)} ({len(train)} train, {len(holdout)} held out)")
    print(f"R²: {r2_score(actual, predicted):.3f}")
    print(f"MAE: ${mean_absolute_error(actual, predicted):,.0f}")
    print(f"RMSE: ${mean_squared_error(actual, predicted)**0.5:,.0f}")


if __name__ == "__main__":
    main()
