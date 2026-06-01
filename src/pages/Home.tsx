import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, Cpu, CheckCircle, Flower2 } from 'lucide-react';

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">Iris Flower</span>
            <br />Classification
          </h1>
          <p className="hero-subtitle">
            Machine Learning powered species prediction using Random Forest Classifier
          </p>

          <div className="hero-stats">
            <div className="stat-card glass-card">
              <div className="stat-value">150</div>
              <div className="stat-label">Training Samples</div>
            </div>
            <div className="stat-card glass-card">
              <div className="stat-value">3</div>
              <div className="stat-label">Species</div>
            </div>
            <div className="stat-card glass-card">
              <div className="stat-value">4</div>
              <div className="stat-label">Features</div>
            </div>
          </div>

          <div className="hero-buttons">
            <Link to="/prediction" className="btn btn-primary">
              <span>Start Prediction</span>
              <ArrowRight size={20} />
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              View Dashboard
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="iris-illustration glass-card">
            <Flower2 size={150} className="flower-icon" strokeWidth={1} />
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">How It Works</h2>

        <div className="features-grid">
          <div className="feature-card glass-card">
            <div className="feature-icon gradient-bg-teal">
              <BarChart2 size={28} />
            </div>
            <h3>Input Features</h3>
            <p>Enter sepal and petal measurements in centimeters</p>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon gradient-bg-blue">
              <Cpu size={28} />
            </div>
            <h3>ML Analysis</h3>
            <p>Random Forest model processes your input data</p>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon gradient-bg-green">
              <CheckCircle size={28} />
            </div>
            <h3>Get Results</h3>
            <p>View predicted species with confidence score</p>
          </div>
        </div>
      </section>

      <section className="species-section">
        <h2 className="section-title">Iris Species</h2>

        <div className="species-grid">
          <div className="species-card glass-card">
            <div className="species-badge setosa">Setosa</div>
            <p>Small flowers with distinctive characteristics. Found in northern temperate regions.</p>
          </div>

          <div className="species-card glass-card">
            <div className="species-badge versicolor">Versicolor</div>
            <p>Medium-sized flowers native to North America. Blue to purple coloring.</p>
          </div>

          <div className="species-card glass-card">
            <div className="species-badge virginica">Virginica</div>
            <p>Largest flowers of the three species. Native to eastern North America.</p>
          </div>
        </div>
      </section>
    </>
  );
}
