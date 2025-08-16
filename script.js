const apiKey = 'e16a56a79a01dc70007ebdf58b421450'; 

document.getElementById('getWeather').addEventListener('click', async () => {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) return;

  try {
    const data = await fetchWeather(city);
    updateUI(data);
  } catch (err) {
    alert('Error fetching weather.Please try again.');
    console.error(err);
  }
});

async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('City not found');
  }
  return response.json();
}

function updateUI(data) {
  const weatherInfo = document.getElementById('weatherInfo');
  const cityName = document.getElementById('cityName');
  const description = document.getElementById('description');
  const temperature = document.getElementById('temperature');
  const weatherIcon = document.getElementById('weatherIcon');

  cityName.textContent = data.name;
  description.textContent = data.weather[0].description;
  temperature.textContent = `🌡️ ${data.main.temp}°C`;

  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIcon.alt = data.weather[0].main;

  document.body.style.backgroundImage = getBackground(data.weather[0].main);

  weatherInfo.classList.remove('hidden');
}

function changeBackground(condition) {
  let bgUrl = '';

  switch(condition.toLowerCase()) {
    case 'clear':
      bgUrl = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'; 
      break;
    case 'clouds':
      bgUrl = 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80'; 
      break;
    case 'rain':
    case 'drizzle':
      bgUrl = 'https://images.unsplash.com/photo-1527766833261-b09c3163a791?auto=format&fit=crop&w=800&q=80';
      break;
    case 'thunderstorm':
      bgUrl = 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80'; 
      break;
    case 'snow':
      bgUrl = 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80'; 
      break;
    default:
      bgUrl = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'; 
  }

  document.body.style.backgroundImage = `url(${bgUrl})`;
  document.body.style.backgroundSize = 'cover';
  document.body.style.backgroundPosition = 'center';
}
