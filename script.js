const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherDisplay = document.getElementById('weatherDisplay');
const errorMsg = document.getElementById('errorMsg');

searchBtn.addEventListener('click', getWeather);
cityInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

async function getWeather() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    try {
        const response = await fetch(
            `https://wttr.in/${city}?format=j1`
        );
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data = await response.json();
        displayWeather(data, city);
        
    } catch (error) {
        showError('City not found. Please try again.');
    }
}

function displayWeather(data, city) {
    const current = data.current_condition[0];
    
    document.getElementById('cityName').textContent = city;
    document.getElementById('temperature').textContent = current.temp_C + '°C';
    document.getElementById('description').textContent = current.weatherDesc[0].value;
    document.getElementById('humidity').textContent = current.humidity + '%';
    document.getElementById('windSpeed').textContent = current.windspeedKmph + ' km/h';
    weatherDisplay.style.display = 'block';
    errorMsg.style.display = 'none';
}

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
    weatherDisplay.style.display = 'none';
}