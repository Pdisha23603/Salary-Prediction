document.getElementById('predictForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const experience = parseFloat(document.getElementById('experience').value);
    const education = parseFloat(document.getElementById('education').value);
    const city = parseFloat(document.getElementById('city').value);
    const training_hours = parseInt(document.getElementById('training_hours').value);
    
    const data = { experience, education, city, training_hours };
    
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = 'Predicting...';
    resultDiv.className = '';
    
    try {
        const response = await fetch('http://localhost:5000/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) throw new Error('Prediction failed');
        
        const result = await response.json();
        resultDiv.textContent = `Predicted Salary: $${Math.round(result.predicted_salary).toLocaleString()}`;
        resultDiv.className = 'result-success';
    } catch (error) {
        resultDiv.textContent = 'Error: ' + error.message + '. Make sure backend is running.';
        resultDiv.className = 'result-error';
    }
});

