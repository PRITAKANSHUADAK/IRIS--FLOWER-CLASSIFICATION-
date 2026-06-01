"""
Iris Flower Classification Web Application
Flask backend for serving the ML model and handling predictions.
"""

from flask import Flask, render_template, request, jsonify
import numpy as np
import joblib
import os

app = Flask(__name__)

# Load the trained model and metadata
MODEL_PATH = 'model/iris_model.pkl'
METADATA_PATH = 'model/model_metadata.pkl'

model = None
metadata = None


def load_model():
    """Load the trained model and metadata."""
    global model, metadata
    try:
        if os.path.exists(MODEL_PATH) and os.path.exists(METADATA_PATH):
            model = joblib.load(MODEL_PATH)
            metadata = joblib.load(METADATA_PATH)
            print("Model and metadata loaded successfully!")
        else:
            print("Model files not found. Please run train_model.py first.")
    except Exception as e:
        print(f"Error loading model: {e}")


# Load model on startup
load_model()


@app.route('/')
def home():
    """Render the home page."""
    return render_template('home.html')


@app.route('/prediction')
def prediction_page():
    """Render the prediction page."""
    return render_template('prediction.html')


@app.route('/dashboard')
def dashboard_page():
    """Render the dashboard page."""
    return render_template('dashboard.html')


@app.route('/api/predict', methods=['POST'])
def predict():
    """API endpoint for making predictions."""
    try:
        if model is None:
            return jsonify({
                'success': False,
                'error': 'Model not loaded. Please train the model first.'
            }), 500

        # Get input data from request
        data = request.get_json()

        # Extract features
        sepal_length = float(data.get('sepal_length', 0))
        sepal_width = float(data.get('sepal_width', 0))
        petal_length = float(data.get('petal_length', 0))
        petal_width = float(data.get('petal_width', 0))

        # Validate inputs
        if not all([sepal_length, sepal_width, petal_length, petal_width]):
            return jsonify({
                'success': False,
                'error': 'Please provide all feature values.'
            }), 400

        # Create feature array
        features = np.array([[sepal_length, sepal_width, petal_length, petal_width]])

        # Make prediction
        prediction = model.predict(features)[0]
        probabilities = model.predict_proba(features)[0]

        # Get species name
        species = metadata['target_names'][prediction]
        confidence = float(probabilities[prediction])

        return jsonify({
            'success': True,
            'species': species,
            'confidence': confidence,
            'probabilities': {
                metadata['target_names'][i]: float(probabilities[i])
                for i in range(len(probabilities))
            }
        })

    except ValueError as e:
        return jsonify({
            'success': False,
            'error': f'Invalid input values: {str(e)}'
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Prediction error: {str(e)}'
        }), 500


@app.route('/api/model-info', methods=['GET'])
def model_info():
    """API endpoint to get model information."""
    if model is None or metadata is None:
        return jsonify({
            'success': False,
            'error': 'Model not loaded.'
        }), 500

    return jsonify({
        'success': True,
        'accuracy': metadata['accuracy'],
        'feature_names': list(metadata['feature_names']),
        'target_names': list(metadata['target_names'])
    })


@app.route('/api/dataset-stats', methods=['GET'])
def dataset_stats():
    """API endpoint to get dataset statistics."""
    from sklearn.datasets import load_iris
    import pandas as pd

    try:
        iris = load_iris()
        df = pd.DataFrame(iris.data, columns=iris.feature_names)
        df['species'] = [iris.target_names[i] for i in iris.target]

        stats = {
            'total_samples': len(df),
            'features': {
                'sepal_length': {
                    'mean': float(df['sepal length (cm)'].mean()),
                    'std': float(df['sepal length (cm)'].std()),
                    'min': float(df['sepal length (cm)'].min()),
                    'max': float(df['sepal length (cm)'].max())
                },
                'sepal_width': {
                    'mean': float(df['sepal width (cm)'].mean()),
                    'std': float(df['sepal width (cm)'].std()),
                    'min': float(df['sepal width (cm)'].min()),
                    'max': float(df['sepal width (cm)'].max())
                },
                'petal_length': {
                    'mean': float(df['petal length (cm)'].mean()),
                    'std': float(df['petal length (cm)'].std()),
                    'min': float(df['petal length (cm)'].min()),
                    'max': float(df['petal length (cm)'].max())
                },
                'petal_width': {
                    'mean': float(df['petal width (cm)'].mean()),
                    'std': float(df['petal width (cm)'].std()),
                    'min': float(df['petal width (cm)'].min()),
                    'max': float(df['petal width (cm)'].max())
                }
            },
            'species_distribution': df['species'].value_counts().to_dict()
        }

        return jsonify({
            'success': True,
            'stats': stats
        })

    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error getting dataset stats: {str(e)}'
        }), 500


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
