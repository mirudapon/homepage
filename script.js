// ─── Clock ───
function updateClock() {
  const now = new Date();
  const timeEl = document.getElementById('current-time');
  const dateEl = document.getElementById('current-date');

  timeEl.textContent = now.toLocaleTimeString('zh-TW', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  dateEl.textContent = now.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
  });
}

updateClock();
setInterval(updateClock, 1000);

// ─── Weather (Open-Meteo, no API key needed) ───
const WEATHER_CODES = {
  0: { icon: 'ti-sun', desc: '晴天' },
  1: { icon: 'ti-cloud-sun', desc: '大致晴朗' },
  2: { icon: 'ti-cloud-sun', desc: '局部多雲' },
  3: { icon: 'ti-cloud', desc: '多雲' },
  45: { icon: 'ti-mist', desc: '霧' },
  48: { icon: 'ti-mist', desc: '霧凇' },
  51: { icon: 'ti-cloud-drizzle', desc: '小毛雨' },
  53: { icon: 'ti-cloud-drizzle', desc: '毛雨' },
  55: { icon: 'ti-cloud-drizzle', desc: '大毛雨' },
  61: { icon: 'ti-cloud-rain', desc: '小雨' },
  63: { icon: 'ti-cloud-rain', desc: '中雨' },
  65: { icon: 'ti-cloud-rain', desc: '大雨' },
  71: { icon: 'ti-cloud-snow', desc: '小雪' },
  73: { icon: 'ti-cloud-snow', desc: '中雪' },
  75: { icon: 'ti-cloud-snow', desc: '大雪' },
  80: { icon: 'ti-cloud-rain', desc: '陣雨' },
  81: { icon: 'ti-cloud-rain', desc: '中陣雨' },
  82: { icon: 'ti-cloud-storm', desc: '大陣雨' },
  95: { icon: 'ti-cloud-storm', desc: '雷暴' },
  96: { icon: 'ti-cloud-storm', desc: '雷暴夾雹' },
  99: { icon: 'ti-cloud-storm', desc: '強雷暴夾雹' },
};

function getWeatherInfo(code) {
  return WEATHER_CODES[code] || { icon: 'ti-thermometer', desc: '未知' };
}

async function fetchWeather() {
  const container = document.getElementById('weather-content');

  try {
    // Step 1: Get user location
    const pos = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        timeout: 8000,
        maximumAge: 300000, // cache for 5 min
      });
    });

    const { latitude, longitude } = pos.coords;

    // Step 2: Fetch weather from Open-Meteo
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
    const res = await fetch(url);
    const data = await res.json();
    const current = data.current;
    const weather = getWeatherInfo(current.weather_code);

    container.innerHTML = `
      <div class="weather-main">
        <span class="weather-temp">${Math.round(current.temperature_2m)}°</span>
        <span class="weather-icon"><i class="ti ${weather.icon}"></i></span>
      </div>
      <div class="weather-desc">${weather.desc}</div>
      <div class="weather-details">
        <span class="weather-detail"><i class="ti ti-droplet"></i> ${current.relative_humidity_2m}%</span>
        <span class="weather-detail"><i class="ti ti-wind"></i> ${current.wind_speed_10m} km/h</span>
      </div>
    `;
  } catch (err) {
    // Fallback: use Taipei as default location
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=25.033&longitude=121.565&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FTaipei`;
      const res = await fetch(url);
      const data = await res.json();
      const current = data.current;
      const weather = getWeatherInfo(current.weather_code);

      container.innerHTML = `
        <div class="weather-main">
          <span class="weather-temp">${Math.round(current.temperature_2m)}°</span>
          <span class="weather-icon"><i class="ti ${weather.icon}"></i></span>
        </div>
        <div class="weather-desc">${weather.desc}（台北）</div>
        <div class="weather-details">
          <span class="weather-detail"><i class="ti ti-droplet"></i> ${current.relative_humidity_2m}%</span>
          <span class="weather-detail"><i class="ti ti-wind"></i> ${current.wind_speed_10m} km/h</span>
        </div>
      `;
    } catch {
      container.innerHTML = `<div class="weather-error">無法取得天氣資訊</div>`;
    }
  }
}

fetchWeather();
