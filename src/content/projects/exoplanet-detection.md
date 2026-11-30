---
title: "Exoplanet Detection"
year: 2024
domain: "research"
order: 3
featured: true
summary: "Springer paper (primary author). Feature selection and supervised learning flag likely exoplanets in NASA Kepler data."
role: "Primary author · Springer, ICCIS 2023"
pipeline: ["Kepler archive", "Imputation", "49 → 8 features", "6 models", "Flask + React"]
stack: ["scikit-learn", "Keras MLP", "XGBoost", "Feature selection", "Flask", "React"]
paper: "https://link.springer.com/chapter/10.1007/978-981-97-2079-8_29"
paperLabel: "Springer paper"
metrics:
  - { value: "98.99%", label: "accuracy" }
  - { value: "0.992", label: "ROC AUC" }
  - { value: "9,564", label: "observations" }
---
## The question

Confirming an exoplanet candidate traditionally takes expert review of telescope data. Can a well-chosen set of features and standard supervised models separate real candidates from false positives reliably?

## Data

9,564 observations with 49 features from the **NASA Exoplanet Archive** (Kepler Objects of Interest). Missing numeric values were filled with regression imputation, categorical gaps by hand, and features were scaled.

## Feature selection: 49 → 8

1. **Quasi-constant filter** (99.9% threshold) dropped 5 features.
2. **Mutual information gain** dropped features below 0.025.
3. **Correlation pruning** removed features correlated above 0.85.
4. **Forward feature selection** with logistic regression picked the final 8, including disposition score, transit depth, planetary radius, insolation flux and several false-positive flags.

## Models & results

We benchmarked a Keras **MLP** (3 hidden layers, ReLU, sigmoid output, Adam) against Logistic Regression, Random Forest, Decision Tree, Naive Bayes and XGBoost, with 20-fold cross-validation to check for overfitting.

- **Random Forest: 98.99% accuracy, 0.992 ROC AUC**, beating the previously published pipeline's best of 98.96%.
- Logistic Regression was the most consistent across all tests (98.70% accuracy).
- The MLP gave the fewest false negatives, which matters when missing a real planet is the costly mistake.

## Deployment

The best model was pickled and served behind a **Flask API**, with a **React + Material UI** front end where users enter observation parameters and get a prediction.
