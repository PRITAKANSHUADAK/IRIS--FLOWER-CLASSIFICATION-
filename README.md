# IRIS FLOWER CLASSIFICATION

## Internship Information

| Detail | Info |
|--------|------|
| **Intern ID** | CITS354 |
| **Company** | Codtech IT Solutions Private Limited |
| **Project** | Iris Flower Classification using Machine Learning |

---

## About The Project

This project is a modern, production-ready web application that classifies Iris flower species using Machine Learning. Built as part of my internship at **Codtech IT Solutions Private Limited**, the application leverages a **Random Forest Classifier** trained on the classic Iris dataset to predict flower species based on four key measurements: Sepal Length, Sepal Width, Petal Length, and Petal Width.

The application features a premium SaaS-style user interface with glassmorphism design, smooth animations, and a fully responsive layout. Users can input flower measurements through an intuitive form and receive instant predictions with confidence scores and probability distributions. The dashboard provides comprehensive insights into model performance, dataset statistics, and feature analysis through interactive charts.

---

## Problem Statement

The Iris flower dataset is one of the most well-known datasets in machine learning. The challenge is to build a classification model that can accurately predict the species of an Iris flower (Setosa, Versicolor, or Virginica) based on its sepal and petal measurements. This project demonstrates the complete ML pipeline — from data loading and model training to deployment as a web application with a professional user interface.

---

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and build
- **Tailwind CSS** for utility-first styling
- **Chart.js** with react-chartjs-2 for data visualization
- **Lucide React** for modern icons
- **React Router** for client-side navigation

### Backend
- **Python Flask** — REST API server
- **Scikit-Learn** — Machine Learning model training and prediction
- **Random Forest Classifier** — Classification algorithm
- **Pandas** — Data manipulation and analysis
- **NumPy** — Numerical computing
- **Joblib** — Model serialization

---

## Features

### Home Page
- Hero section with project overview and key metrics
- How It Works section explaining the ML pipeline
- Iris species information cards (Setosa, Versicolor, Virginica)

### Prediction Page
- Input form for Sepal Length, Sepal Width, Petal Length, and Petal Width
- Real-time species prediction via Flask API
- Confidence score with animated progress bar
- Probability distribution across all three species
- Feature reference guide for understanding measurements

### Dashboard
- Model accuracy display (90%)
- Total training samples count
- Species distribution doughnut chart
- Feature statistics table (Mean, Std, Min, Max)
- Feature analysis bar charts for all four measurements

### UI/UX
- Premium glassmorphism design with gradient backgrounds
- Smooth animations and micro-interactions
- Fully responsive layout (mobile, tablet, desktop)
- Animated floating gradient spheres in background
- Modern card-based layout with hover effects

---

## Project Structure

```
IRIS--FLOWER-CLASSIFICATION-/
├── app.py                      # Flask backend server with API endpoints
├── train_model.py              # ML model training script
├── requirements.txt            # Python dependencies
├── package.json                # Node.js dependencies
├── vite.config.ts              # Vite configuration with proxy
├── model/
│   ├── iris_model.pkl          # Trained Random Forest model
│   └── model_metadata.pkl      # Model metadata (accuracy, feature names)
├── src/
│   ├── App.tsx                 # Main React app with routing
│   ├── main.tsx                # React entry point
│   ├── index.css               # Global styles (glassmorphism, animations)
│   ├── components/
│   │   └── Navbar.tsx           # Responsive navigation bar
│   └── pages/
│       ├── Home.tsx             # Landing page
│       ├── Prediction.tsx       # Species prediction page
│       └── Dashboard.tsx        # Model dashboard page
├── templates/                   # Flask HTML templates (fallback)
├── static/                      # Flask static assets (fallback)
└── README.md                    # Project documentation
```

---

## Model Details

| Parameter | Value |
|-----------|-------|
| **Algorithm** | Random Forest Classifier |
| **Number of Estimators** | 100 Decision Trees |
| **Max Depth** | 10 |
| **Training Samples** | 120 |
| **Testing Samples** | 30 |
| **Test Accuracy** | 90.00% |
| **Features Used** | Sepal Length, Sepal Width, Petal Length, Petal Width |
| **Target Classes** | Setosa, Versicolor, Virginica |

### Classification Report

| Species | Precision | Recall | F1-Score |
|---------|-----------|--------|----------|
| Setosa | 1.00 | 1.00 | 1.00 |
| Versicolor | 0.82 | 0.90 | 0.86 |
| Virginica | 0.89 | 0.80 | 0.84 |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/predict` | Predict Iris species from measurements |
| `GET` | `/api/model-info` | Get model accuracy and metadata |
| `GET` | `/api/dataset-stats` | Get dataset statistics and distributions |

### Prediction Request Example

```json
POST /api/predict
{
  "sepal_length": 5.1,
  "sepal_width": 3.5,
  "petal_length": 1.4,
  "petal_width": 0.2
}
```

### Prediction Response Example

```json
{
  "success": true,
  "species": "setosa",
  "confidence": 0.95,
  "probabilities": {
    "setosa": 0.95,
    "versicolor": 0.04,
    "virginica": 0.01
  }
}
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.10+

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PRITAKANSHUADAK/IRIS--FLOWER-CLASSIFICATION-.git
   cd IRIS--FLOWER-CLASSIFICATION-
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Train the ML model**
   ```bash
   python train_model.py
   ```

4. **Install Node.js dependencies**
   ```bash
   npm install
   ```

### Running the Application

**Terminal 1 — Start Flask Backend:**
```bash
python app.py
```
The Flask API runs on `http://localhost:5000`

**Terminal 2 — Start React Frontend:**
```bash
npm run dev
```
The React app runs on `http://localhost:5173`

Open `http://localhost:5173` in your browser to use the application.

---

## Sample Predictions

Try these input values to test the application:

| Sepal Length | Sepal Width | Petal Length | Petal Width | Expected Species |
|-------------|-------------|-------------|-------------|-----------------|
| 5.1 | 3.5 | 1.4 | 0.2 | Setosa |
| 4.9 | 3.0 | 1.4 | 0.2 | Setosa |
| 6.0 | 2.7 | 4.2 | 1.3 | Versicolor |
| 5.9 | 3.0 | 4.2 | 1.5 | Versicolor |
| 7.7 | 3.0 | 6.1 | 2.3 | Virginica |
| 6.3 | 3.3 | 6.0 | 2.5 | Virginica |

---

## Screenshots

### Home Page
The landing page provides an overview of the project with key metrics, a step-by-step explanation of how the ML pipeline works, and information about the three Iris species.

### Prediction Page
Users can input sepal and petal measurements to get instant species predictions. Results include the predicted species, confidence score, and probability distribution across all three classes.

### Dashboard Page
The dashboard displays model performance metrics, dataset statistics in a tabular format, species distribution chart, and feature analysis visualizations.

---

## What I Learned

- Building a complete ML pipeline from data loading to web deployment
- Training and evaluating a Random Forest Classifier using Scikit-Learn
- Creating a REST API with Flask for serving ML predictions
- Building a modern React frontend with TypeScript
- Implementing data visualizations with Chart.js
- Designing a premium UI with glassmorphism and responsive layouts
- Integrating a Python backend with a React frontend using API proxy

---

## Acknowledgements

- **Codtech IT Solutions Private Limited** — For providing the internship opportunity and project guidance
- **Scikit-Learn** — For the machine learning library and Iris dataset
- **Flask** — For the lightweight web framework
- **React** — For the frontend library
- **Chart.js** — For the data visualization library

---

## License

This project is created as part of an internship at Codtech IT Solutions Private Limited. All rights reserved.

---

**Intern ID:** CITS354
**Company:** Codtech IT Solutions Private Limited
**Project:** Iris Flower Classification using Machine Learning
