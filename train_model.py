"""
Iris Flower Classification Model Training Script
Trains a Random Forest Classifier on the Iris dataset and saves the model.
"""

import numpy as np
import pandas as pd
import joblib
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import os

# Create model directory if it doesn't exist
os.makedirs('model', exist_ok=True)

# Load the Iris dataset
print("Loading Iris dataset...")
iris = load_iris()
X = iris.data
y = iris.target
feature_names = iris.feature_names
target_names = iris.target_names

print(f"Dataset loaded: {len(X)} samples")
print(f"Features: {feature_names}")
print(f"Species: {target_names}")

# Split the dataset into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"\nTraining set: {len(X_train)} samples")
print(f"Testing set: {len(X_test)} samples")

# Create and train the Random Forest Classifier
print("\nTraining Random Forest Classifier...")
model = RandomForestClassifier(
    n_estimators=100,
    max_depth=10,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

# Make predictions on the test set
y_pred = model.predict(X_test)

# Calculate accuracy
accuracy = accuracy_score(y_test, y_pred)
print(f"\nModel Accuracy: {accuracy:.4f} ({accuracy*100:.2f}%)")

# Print classification report
print("\nClassification Report:")
print(classification_report(y_test, y_pred, target_names=target_names))

# Save the trained model
model_path = 'model/iris_model.pkl'
joblib.dump(model, model_path)
print(f"\nModel saved to: {model_path}")

# Save feature names and target names for later use
metadata = {
    'feature_names': feature_names,
    'target_names': target_names,
    'accuracy': accuracy
}
metadata_path = 'model/model_metadata.pkl'
joblib.dump(metadata, metadata_path)
print(f"Model metadata saved to: {metadata_path}")

print("\nTraining complete!")
