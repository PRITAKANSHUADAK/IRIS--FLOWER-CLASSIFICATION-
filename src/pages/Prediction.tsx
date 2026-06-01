import { useState } from 'react';
import { Info, CircleSlash, Loader2, BarChart2, Clock, ArrowRight } from 'lucide-react';

interface PredictionResult {
  success: boolean;
  species: string;
  confidence: number;
  probabilities: {
    setosa: number;
    versicolor: number;
    virginica: number;
  };
}

export default function Prediction() {
  const [formData, setFormData] = useState({
    sepal_length: '',
    sepal_width: '',
    petal_length: '',
    petal_width: '',
  });
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sepal_length: parseFloat(formData.sepal_length),
          sepal_width: parseFloat(formData.sepal_width),
          petal_length: parseFloat(formData.petal_length),
          petal_width: parseFloat(formData.petal_width),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'An error occurred');
      }
    } catch {
      setError('Failed to connect to the server');
    } finally {
      setLoading(false);
    }
  };

  const getSpeciesIcon = (species: string) => {
    const icons: Record<string, string> = {
      setosa: '🌸',
      versicolor: '🌺',
      virginica: '🌷',
    };
    return icons[species.toLowerCase()] || '🌸';
  };

  return (
    <section className="prediction-section">
      <div className="prediction-header">
        <h1 className="page-title">Species Prediction</h1>
        <p className="page-subtitle">Enter flower measurements to predict the Iris species</p>
      </div>

      <div className="prediction-container">
        <div className="input-panel glass-card">
          <h2 className="card-title">Input Features</h2>
          <p className="card-description">Provide measurements in centimeters</p>

          <form onSubmit={handleSubmit} className="prediction-form">
            <div className="feature-group">
              <h3 className="feature-group-title">
                <BarChart2 size={18} />
                Sepal Measurements
              </h3>

              <div className="input-grid">
                <div className="input-wrapper">
                  <label htmlFor="sepal_length">Sepal Length (cm)</label>
                  <div className="input-field">
                    <input
                      type="number"
                      id="sepal_length"
                      name="sepal_length"
                      step="0.1"
                      min="0"
                      max="10"
                      placeholder="4.0 - 8.0"
                      value={formData.sepal_length}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="input-unit">cm</span>
                  </div>
                </div>

                <div className="input-wrapper">
                  <label htmlFor="sepal_width">Sepal Width (cm)</label>
                  <div className="input-field">
                    <input
                      type="number"
                      id="sepal_width"
                      name="sepal_width"
                      step="0.1"
                      min="0"
                      max="5"
                      placeholder="2.0 - 5.0"
                      value={formData.sepal_width}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="input-unit">cm</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="feature-group">
              <h3 className="feature-group-title">
                <Clock size={18} />
                Petal Measurements
              </h3>

              <div className="input-grid">
                <div className="input-wrapper">
                  <label htmlFor="petal_length">Petal Length (cm)</label>
                  <div className="input-field">
                    <input
                      type="number"
                      id="petal_length"
                      name="petal_length"
                      step="0.1"
                      min="0"
                      max="10"
                      placeholder="1.0 - 7.0"
                      value={formData.petal_length}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="input-unit">cm</span>
                  </div>
                </div>

                <div className="input-wrapper">
                  <label htmlFor="petal_width">Petal Width (cm)</label>
                  <div className="input-field">
                    <input
                      type="number"
                      id="petal_width"
                      name="petal_width"
                      step="0.1"
                      min="0"
                      max="3"
                      placeholder="0.1 - 3.0"
                      value={formData.petal_width}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="input-unit">cm</span>
                  </div>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="spinner" size={20} />
                  <span>Predicting...</span>
                </>
              ) : (
                <>
                  <span>Predict Species</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="result-panel glass-card">
          <h2 className="card-title">Prediction Result</h2>

          {!result && !error && (
            <div className="result-placeholder">
              <CircleSlash size={64} strokeWidth={1.5} />
              <p>Enter measurements and click predict to see results</p>
            </div>
          )}

          {error && (
            <div className="error-content">
              <CircleSlash size={48} />
              <p>{error}</p>
            </div>
          )}

          {result && (
            <div className="result-content">
              <div className="species-result">
                <div className={`species-icon ${result.species.toLowerCase()}`}>
                  {getSpeciesIcon(result.species)}
                </div>
                <div className="species-name">
                  {result.species.charAt(0).toUpperCase() + result.species.slice(1)}
                </div>
              </div>

              <div className="confidence-section">
                <div className="confidence-header">
                  <span>Confidence Score</span>
                  <span className="confidence-value">
                    {(result.confidence * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="confidence-bar">
                  <div
                    className="confidence-fill"
                    style={{ width: `${result.confidence * 100}%` }}
                  />
                </div>
              </div>

              <div className="probabilities-section">
                <h3>Probability Distribution</h3>
                <div className="probability-bars">
                  {Object.entries(result.probabilities).map(([species, prob]) => (
                    <div key={species} className="prob-item">
                      <span className="prob-label">
                        {species.charAt(0).toUpperCase() + species.slice(1)}
                      </span>
                      <div className="prob-bar-container">
                        <div
                          className={`prob-bar ${species}-color`}
                          style={{ width: `${prob * 100}%` }}
                        />
                      </div>
                      <span className="prob-value">{(prob * 100).toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="info-panel glass-card">
        <h3 className="info-title">
          <Info size={20} />
          Feature Reference Guide
        </h3>
        <div className="info-grid">
          <div className="info-item">
            <strong>Sepal:</strong> The outer protective part of the flower
          </div>
          <div className="info-item">
            <strong>Petal:</strong> The colorful inner part of the flower
          </div>
          <div className="info-item">
            <strong>Length:</strong> Measurement from base to tip
          </div>
          <div className="info-item">
            <strong>Width:</strong> Measurement at the widest point
          </div>
        </div>
      </div>
    </section>
  );
}
