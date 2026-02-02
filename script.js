const apiKey = "505b168d921113c072097920c66bc614";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

function startClock() {
    setInterval(() => {
        document.getElementById('live-clock').innerText = new Date().toLocaleTimeString();
    }, 1000);
}

async function fetchTelemetry(city) {
    if (!city) return;
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        if (!response.ok) throw new Error("Connection Error");
        const data = await response.json();
        
        document.getElementById('main-feed').style.display = 'grid';
        document.getElementById('display-city').innerText = `${data.name}, ${data.sys.country}`;
        document.getElementById('display-date').innerText = new Date().toDateString();
        document.getElementById('current-temp').innerText = `${Math.round(data.main.temp)}°C`;
        document.getElementById('weather-condition').innerText = `STATUS: ${data.weather[0].description.toUpperCase()}`;
        document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        // Telemetry Grid Update
        document.getElementById('val-wind').innerText = `${data.wind.speed} m/s`;
        document.getElementById('val-humidity').innerText = `${data.main.humidity}%`;
        document.getElementById('val-pressure').innerText = `${data.main.pressure} hPa`;
        document.getElementById('val-visibility').innerText = `${(data.visibility / 1000).toFixed(1)} km`;
        document.getElementById('val-feels').innerText = `${Math.round(data.main.feels_like)}°C`;
        document.getElementById('val-clouds').innerText = `${data.clouds.all}%`;

        // Bar Animations
        setTimeout(() => {
            document.getElementById('bar-wind').style.width = `${Math.min(data.wind.speed * 10, 100)}%`;
            document.getElementById('bar-humidity').style.width = `${data.main.humidity}%`;
        }, 100);
    } catch (err) {
        alert("Telemetry Sync Failed: Check city name.");
    }
}

document.getElementById('sync-btn').addEventListener('click', () => {
    fetchTelemetry(document.getElementById('target-city').value);
});

startClock();
fetchTelemetry("Vijayawada");