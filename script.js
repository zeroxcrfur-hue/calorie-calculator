document.getElementById('calorieForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const gender = document.getElementById('gender').value;
    const activity = parseFloat(document.getElementById('activity').value);
    
    // Mifflin-St Jeor BMR formula
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    const maintenance = Math.round(bmr * activity);
    const loss = Math.round(maintenance - 500); // For 0.5kg/week loss
    const gain = Math.round(maintenance + 500); // For 0.5kg/week gain
    
    document.getElementById('maintenance').textContent = `Maintenance: ${maintenance} calories/day`;
    document.getElementById('loss').textContent = `To lose weight: ${loss} calories/day`;
    document.getElementById('gain').textContent = `To gain weight: ${gain} calories/day`;
    document.getElementById('result').style.display = 'block';
});