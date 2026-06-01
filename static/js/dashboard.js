/**
 * Dashboard Page JavaScript
 * Handles data visualization and model statistics display
 */

document.addEventListener('DOMContentLoaded', async function() {
    // Load all dashboard data
    await Promise.all([
        loadModelInfo(),
        loadDatasetStats()
    ]);
});

async function loadModelInfo() {
    try {
        const response = await fetch('/api/model-info');
        const data = await response.json();

        if (data.success) {
            document.getElementById('accuracyValue').textContent =
                (data.accuracy * 100).toFixed(1) + '%';
        }
    } catch (error) {
        console.error('Error loading model info:', error);
        document.getElementById('accuracyValue').textContent = 'Error';
    }
}

async function loadDatasetStats() {
    try {
        const response = await fetch('/api/dataset-stats');
        const data = await response.json();

        if (data.success) {
            const stats = data.stats;

            // Update total samples
            document.getElementById('totalSamples').textContent = stats.total_samples;

            // Display feature statistics
            displayStatsTable(stats);

            // Create species distribution chart
            createSpeciesChart(stats.species_distribution);

            // Create feature comparison charts
            createFeatureCharts(stats);
        }
    } catch (error) {
        console.error('Error loading dataset stats:', error);
    }
}

function displayStatsTable(stats) {
    const statsContent = document.getElementById('statsContent');
    const features = stats.features;

    const html = `
        <table class="stats-table">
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
                    <td>${features.sepal_length.mean.toFixed(2)} cm</td>
                    <td>${features.sepal_length.std.toFixed(2)}</td>
                    <td>${features.sepal_length.min.toFixed(1)} cm</td>
                    <td>${features.sepal_length.max.toFixed(1)} cm</td>
                </tr>
                <tr>
                    <td>Sepal Width</td>
                    <td>${features.sepal_width.mean.toFixed(2)} cm</td>
                    <td>${features.sepal_width.std.toFixed(2)}</td>
                    <td>${features.sepal_width.min.toFixed(1)} cm</td>
                    <td>${features.sepal_width.max.toFixed(1)} cm</td>
                </tr>
                <tr>
                    <td>Petal Length</td>
                    <td>${features.petal_length.mean.toFixed(2)} cm</td>
                    <td>${features.petal_length.std.toFixed(2)}</td>
                    <td>${features.petal_length.min.toFixed(1)} cm</td>
                    <td>${features.petal_length.max.toFixed(1)} cm</td>
                </tr>
                <tr>
                    <td>Petal Width</td>
                    <td>${features.petal_width.mean.toFixed(2)} cm</td>
                    <td>${features.petal_width.std.toFixed(2)}</td>
                    <td>${features.petal_width.min.toFixed(1)} cm</td>
                    <td>${features.petal_width.max.toFixed(1)} cm</td>
                </tr>
            </tbody>
        </table>
    `;

    statsContent.innerHTML = html;
}

function createSpeciesChart(distribution) {
    const ctx = document.getElementById('speciesChart').getContext('2d');

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Setosa', 'Versicolor', 'Virginica'],
            datasets: [{
                data: [distribution['setosa'] || 50, distribution['versicolor'] || 50, distribution['virginica'] || 50],
                backgroundColor: [
                    'rgba(239, 83, 80, 0.8)',
                    'rgba(102, 187, 106, 0.8)',
                    'rgba(66, 165, 245, 0.8)'
                ],
                borderColor: [
                    'rgba(239, 83, 80, 1)',
                    'rgba(102, 187, 106, 1)',
                    'rgba(66, 165, 245, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#fff',
                        font: {
                            size: 12
                        },
                        padding: 20
                    }
                }
            },
            cutout: '60%'
        }
    });
}

function createFeatureCharts(stats) {
    const features = stats.features;
    const colors = {
        sepal: 'rgba(0, 150, 136, 0.8)',
        petal: 'rgba(66, 165, 245, 0.8)'
    };

    // Sepal Length Chart
    createBarChart('sepalLengthChart', 'Sepal Length', features.sepal_length, colors.sepal);

    // Sepal Width Chart
    createBarChart('sepalWidthChart', 'Sepal Width', features.sepal_width, colors.sepal);

    // Petal Length Chart
    createBarChart('petalLengthChart', 'Petal Length', features.petal_length, colors.petal);

    // Petal Width Chart
    createBarChart('petalWidthChart', 'Petal Width', features.petal_width, colors.petal);
}

function createBarChart(canvasId, label, data, color) {
    const ctx = document.getElementById(canvasId).getContext('2d');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mean', 'Std Dev', 'Min', 'Max'],
            datasets: [{
                label: label,
                data: [data.mean, data.std, data.min, data.max],
                backgroundColor: color,
                borderColor: color.replace('0.8', '1'),
                borderWidth: 1,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: label + ' (cm)',
                    color: '#fff',
                    font: {
                        size: 14,
                        weight: '600'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.6)',
                        font: { size: 10 }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.6)',
                        font: { size: 10 }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}
