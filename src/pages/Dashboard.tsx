import { useState, useEffect } from 'react';
import { CheckCircle, Users, Cpu, Layers, Loader2 } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

interface ModelInfo {
  success: boolean;
  accuracy: number;
  feature_names: string[];
  target_names: string[];
}

interface DatasetStats {
  success: boolean;
  stats: {
    total_samples: number;
    features: {
      sepal_length: { mean: number; std: number; min: number; max: number };
      sepal_width: { mean: number; std: number; min: number; max: number };
      petal_length: { mean: number; std: number; min: number; max: number };
      petal_width: { mean: number; std: number; min: number; max: number };
    };
    species_distribution: { setosa: number; versicolor: number; virginica: number };
  };
}

export default function Dashboard() {
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);
  const [stats, setStats] = useState<DatasetStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [modelRes, statsRes] = await Promise.all([
          fetch('/api/model-info'),
          fetch('/api/dataset-stats'),
        ]);
        const modelData = await modelRes.json();
        const statsData = await statsRes.json();
        setModelInfo(modelData);
        setStats(statsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <section className="dashboard-section">
        <div className="loading-container">
          <Loader2 className="spinner large" size={48} />
          <p>Loading dashboard data...</p>
        </div>
      </section>
    );
  }

  const speciesChartData = {
    labels: ['Setosa', 'Versicolor', 'Virginica'],
    datasets: [
      {
        data: stats?.stats.species_distribution
          ? [
              stats.stats.species_distribution.setosa,
              stats.stats.species_distribution.versicolor,
              stats.stats.species_distribution.virginica,
            ]
          : [50, 50, 50],
        backgroundColor: [
          'rgba(239, 83, 80, 0.8)',
          'rgba(102, 187, 106, 0.8)',
          'rgba(66, 165, 245, 0.8)',
        ],
        borderColor: [
          'rgba(239, 83, 80, 1)',
          'rgba(102, 187, 106, 1)',
          'rgba(66, 165, 245, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const speciesChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: { color: '#fff', font: { size: 12 }, padding: 20 },
      },
    },
    cutout: '60%',
  };

  const createFeatureBarData = (label: string, data: { mean: number; std: number; min: number; max: number }, color: string) => ({
    labels: ['Mean', 'Std Dev', 'Min', 'Max'],
    datasets: [
      {
        label,
        data: [data.mean, data.std, data.min, data.max],
        backgroundColor: color,
        borderColor: color.replace('0.8', '1'),
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  });

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: '',
        color: '#fff',
        font: { size: 14, weight: '600' as const },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: 'rgba(255, 255, 255, 0.6)', font: { size: 10 } },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
      },
      x: {
        ticks: { color: 'rgba(255, 255, 255, 0.6)', font: { size: 10 } },
        grid: { display: false },
      },
    },
  };

  return (
    <section className="dashboard-section">
      <div className="dashboard-header">
        <h1 className="page-title">Model Dashboard</h1>
        <p className="page-subtitle">Performance metrics and dataset insights</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card glass-card">
          <div className="metric-icon gradient-bg-teal">
            <CheckCircle size={24} />
          </div>
          <div className="metric-content">
            <h3 className="metric-label">Model Accuracy</h3>
            <div className="metric-value">
              {modelInfo ? `${(modelInfo.accuracy * 100).toFixed(1)}%` : '--'}
            </div>
          </div>
        </div>

        <div className="metric-card glass-card">
          <div className="metric-icon gradient-bg-blue">
            <Users size={24} />
          </div>
          <div className="metric-content">
            <h3 className="metric-label">Total Samples</h3>
            <div className="metric-value">
              {stats ? stats.stats.total_samples : '--'}
            </div>
          </div>
        </div>

        <div className="metric-card glass-card">
          <div className="metric-icon gradient-bg-green">
            <Cpu size={24} />
          </div>
          <div className="metric-content">
            <h3 className="metric-label">Model Type</h3>
            <div className="metric-value">Random Forest</div>
          </div>
        </div>

        <div className="metric-card glass-card">
          <div className="metric-icon gradient-bg-cyan">
            <Layers size={24} />
          </div>
          <div className="metric-content">
            <h3 className="metric-label">Estimators</h3>
            <div className="metric-value">100 Trees</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="chart-panel glass-card">
          <h2 className="card-title">Species Distribution</h2>
          <p className="card-description">Dataset class balance overview</p>
          <div className="chart-container">
            <Doughnut data={speciesChartData} options={speciesChartOptions} />
          </div>
        </div>

        <div className="stats-panel glass-card">
          <h2 className="card-title">Feature Statistics</h2>
          <p className="card-description">Dataset measurements summary</p>

          {stats && (
            <div className="stats-content">
              <table className="stats-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Mean</th>
                    <th>Std</th>
                    <th>Min</th>
                    <th>Max</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Sepal Length</td>
                    <td>{stats.stats.features.sepal_length.mean.toFixed(2)} cm</td>
                    <td>{stats.stats.features.sepal_length.std.toFixed(2)}</td>
                    <td>{stats.stats.features.sepal_length.min.toFixed(1)} cm</td>
                    <td>{stats.stats.features.sepal_length.max.toFixed(1)} cm</td>
                  </tr>
                  <tr>
                    <td>Sepal Width</td>
                    <td>{stats.stats.features.sepal_width.mean.toFixed(2)} cm</td>
                    <td>{stats.stats.features.sepal_width.std.toFixed(2)}</td>
                    <td>{stats.stats.features.sepal_width.min.toFixed(1)} cm</td>
                    <td>{stats.stats.features.sepal_width.max.toFixed(1)} cm</td>
                  </tr>
                  <tr>
                    <td>Petal Length</td>
                    <td>{stats.stats.features.petal_length.mean.toFixed(2)} cm</td>
                    <td>{stats.stats.features.petal_length.std.toFixed(2)}</td>
                    <td>{stats.stats.features.petal_length.min.toFixed(1)} cm</td>
                    <td>{stats.stats.features.petal_length.max.toFixed(1)} cm</td>
                  </tr>
                  <tr>
                    <td>Petal Width</td>
                    <td>{stats.stats.features.petal_width.mean.toFixed(2)} cm</td>
                    <td>{stats.stats.features.petal_width.std.toFixed(2)}</td>
                    <td>{stats.stats.features.petal_width.min.toFixed(1)} cm</td>
                    <td>{stats.stats.features.petal_width.max.toFixed(1)} cm</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="features-panel glass-card">
        <h2 className="card-title">Feature Analysis</h2>
        <p className="card-description">Comparison across species</p>

        {stats && (
          <div className="chart-grid">
            <div className="chart-wrapper">
              <Bar
                data={createFeatureBarData(
                  'Sepal Length',
                  stats.stats.features.sepal_length,
                  'rgba(0, 150, 136, 0.8)'
                )}
                options={{ ...barOptions, plugins: { ...barOptions.plugins, title: { ...barOptions.plugins.title, text: 'Sepal Length (cm)' } } }}
              />
            </div>
            <div className="chart-wrapper">
              <Bar
                data={createFeatureBarData(
                  'Sepal Width',
                  stats.stats.features.sepal_width,
                  'rgba(0, 150, 136, 0.8)'
                )}
                options={{ ...barOptions, plugins: { ...barOptions.plugins, title: { ...barOptions.plugins.title, text: 'Sepal Width (cm)' } } }}
              />
            </div>
            <div className="chart-wrapper">
              <Bar
                data={createFeatureBarData(
                  'Petal Length',
                  stats.stats.features.petal_length,
                  'rgba(66, 165, 245, 0.8)'
                )}
                options={{ ...barOptions, plugins: { ...barOptions.plugins, title: { ...barOptions.plugins.title, text: 'Petal Length (cm)' } } }}
              />
            </div>
            <div className="chart-wrapper">
              <Bar
                data={createFeatureBarData(
                  'Petal Width',
                  stats.stats.features.petal_width,
                  'rgba(66, 165, 245, 0.8)'
                )}
                options={{ ...barOptions, plugins: { ...barOptions.plugins, title: { ...barOptions.plugins.title, text: 'Petal Width (cm)' } } }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
