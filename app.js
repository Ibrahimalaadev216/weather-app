const API_KEY = 'd25d05cfeacbc8ad909dd6955cc60672';

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById('error').style.display = 'block';
      document.getElementById('weather').style.display = 'none';
      return;
    }

    document.getElementById('error').style.display = 'none';
    document.getElementById('weather').style.display = 'block';

    const icons = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️'
    };

    document.getElementById('icon').textContent = icons[data.weather[0].main] || '🌡️';
    document.getElementById('temp').textContent = Math.round(data.main.temp) + '°C';
    document.getElementById('desc').textContent = data.weather[0].description;
    document.getElementById('city').textContent = data.name + ', ' + data.sys.country;
    document.getElementById('humidity').textContent = data.main.humidity + '%';
    document.getElementById('wind').textContent = data.wind.speed + ' m/s';
    document.getElementById('feels').textContent = Math.round(data.main.feels_like) + '°C';

  } catch (err) {
    document.getElementById('error').style.display = 'block';
  }
}

document.getElementById('cityInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') getWeather();
});