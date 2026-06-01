/**
 * Prediction Page JavaScript
 * Handles form submission and displays prediction results
 */

document.addEventListener('DOMContentLoaded', function() {
    const predictionForm = document.getElementById('predictionForm');
    const predictBtn = document.getElementById('predictBtn');
    const resultPlaceholder = document.getElementById('resultPlaceholder');
    const resultContent = document.getElementById('resultContent');
    const errorContent = document.getElementById('errorContent');

    if (predictionForm) {
        predictionForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            await makePrediction();
        });
    }

    async function makePrediction() {
        // Get form values
        const sepalLength = parseFloat(document.getElementById('sepal_length').value);
        const sepalWidth = parseFloat(document.getElementById('sepal_width').value);
        const petalLength = parseFloat(document.getElementById('petal_length').value);
        const petalWidth = parseFloat(document.getElementById('petal_width').value);

        // Validate inputs
        if (!sepalLength || !sepalWidth || !petalLength || !petalWidth) {
            showError('Please fill in all fields with valid numbers.');
            return;
        }

        // Show loading state
        setLoadingState(true);

        try {
            // Make API call
            const response = await fetch('/api/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    sepal_length: sepalLength,
                    sepal_width: sepalWidth,
                    petal_length: petalLength,
                    petal_width: petalWidth
                })
            });

            const data = await response.json();

            if (data.success) {
                displayResult(data);
            } else {
                showError(data.error || 'An error occurred during prediction.');
            }
        } catch (error) {
            showError('Failed to connect to the server. Please try again.');
            console.error('Prediction error:', error);
        } finally {
            setLoadingState(false);
        }
    }

    function displayResult(data) {
        // Hide placeholder and error, show result
        resultPlaceholder.classList.add('hidden');
        errorContent.classList.add('hidden');
        resultContent.classList.remove('hidden');

        // Display species
        const speciesIcon = document.getElementById('speciesIcon');
        const speciesName = document.getElementById('speciesName');

        speciesName.textContent = capitalizeFirst(data.species);
        speciesIcon.className = 'species-icon ' + data.species.toLowerCase();

        // Add flower emoji based on species
        const emojis = {
            'setosa': '🌸',
            'versicolor': '🌺',
            'virginica': '🌷'
        };
        speciesIcon.textContent = emojis[data.species.toLowerCase()] || '🌸';

        // Display confidence
        const confidencePercent = (data.confidence * 100).toFixed(1);
        document.getElementById('confidenceValue').textContent = confidencePercent + '%';
        document.getElementById('confidenceFill').style.width = confidencePercent + '%';

        // Display probabilities
        const probs = data.probabilities;
        updateProbabilityBar('setosa', probs['setosa'] || 0);
        updateProbabilityBar('versicolor', probs['versicolor'] || 0);
        updateProbabilityBar('virginica', probs['virginica'] || 0);
    }

    function updateProbabilityBar(species, probability) {
        const percent = (probability * 100).toFixed(1);
        document.getElementById(species + 'Bar').style.width = percent + '%';
        document.getElementById(species + 'Prob').textContent = percent + '%';
    }

    function showError(message) {
        resultPlaceholder.classList.add('hidden');
        resultContent.classList.add('hidden');
        errorContent.classList.remove('hidden');
        document.getElementById('errorMessage').textContent = message;
    }

    function setLoadingState(isLoading) {
        if (isLoading) {
            predictBtn.disabled = true;
            predictBtn.innerHTML = `
                <div class="loading-spinner" style="width: 20px; height: 20px; border-width: 2px;"></div>
                <span>Predicting...</span>
            `;
        } else {
            predictBtn.disabled = false;
            predictBtn.innerHTML = `
                <span>Predict Species</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
            `;
        }
    }

    function capitalizeFirst(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    // Add input validation feedback
    const inputs = document.querySelectorAll('.input-field input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const value = parseFloat(this.value);
            const min = parseFloat(this.min);
            const max = parseFloat(this.max);

            if (value < min || value > max) {
                this.style.borderColor = '#ef5350';
            } else {
                this.style.borderColor = '';
            }
        });
    });
});
