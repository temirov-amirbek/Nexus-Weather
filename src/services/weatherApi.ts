import { WeatherData } from '../../types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '157c243d5a022dabbbcea59df74f864a';
const BASE_URL = 'https://api.openweathermap.org/data/2.5'; // Changed to 2.5 as it's more common for free keys
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export async function getWeatherData(lat: number, lon: number, lang: string = 'uz'): Promise<WeatherData> {
  // Fetch Current Weather
  const currentRes = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=${lang}`
  );

  if (currentRes.status === 401) {
    throw new Error('API kaliti noto\'g\'ri yoki hali faollashmagan. Iltimos, 1-2 soat kuting.');
  }

  if (!currentRes.ok) {
    throw new Error(`Xatolik: ${currentRes.status}. Ma'lumot olib bo'lmadi.`);
  }

  const currentRaw = await currentRes.json();

  // Fetch Forecast (5 days / 3 hours)
  const forecastRes = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=${lang}`
  );
  
  if (!forecastRes.ok) {
    throw new Error('Failed to fetch forecast data');
  }

  const forecastRaw = await forecastRes.json();

  // Fetch Air Quality
  const airQualityRes = await fetch(
    `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
  );
  
  let airQuality;
  if (airQualityRes.ok) {
    const aqData = await airQualityRes.json();
    const list = aqData.list[0];
    airQuality = {
      aqi: list.main.aqi,
      pm2_5: list.components.pm2_5,
      pm10: list.components.pm10,
      no2: list.components.no2,
      o3: list.components.o3,
    };
  }

  // Get City Name from Reverse Geocoding
  const geoRes = await fetch(
    `${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`
  );
  const geoData = await geoRes.json();
  const city = geoData[0]?.name || 'Unknown';

  return {
    city,
    coord: { lat, lon },
    current: {
      temp: Math.round(currentRaw.main.temp),
      feels_like: Math.round(currentRaw.main.feels_like),
      description: currentRaw.weather[0].description,
      icon: currentRaw.weather[0].icon,
      humidity: currentRaw.main.humidity,
      wind_speed: currentRaw.wind.speed,
      pressure: currentRaw.main.pressure,
      visibility: currentRaw.visibility / 1000,
      uvi: 0, // Not available in standard 2.5 API
      clouds: currentRaw.clouds.all,
      sunrise: currentRaw.sys.sunrise,
      sunset: currentRaw.sys.sunset,
      condition: currentRaw.weather[0].main,
    },
    hourly: forecastRaw.list.slice(0, 8).map((h: any) => ({
      dt: h.dt,
      temp: Math.round(h.main.temp),
      icon: h.weather[0].icon,
      pop: Math.round((h.pop || 0) * 100),
    })),
    daily: forecastRaw.list.filter((_: any, i: number) => i % 8 === 0).map((d: any) => ({
      dt: d.dt,
      temp: {
        min: Math.round(d.main.temp_min),
        max: Math.round(d.main.temp_max),
      },
      icon: d.weather[0].icon,
      description: d.weather[0].description,
      pop: Math.round((d.pop || 0) * 100),
      humidity: d.main.humidity,
      wind_speed: d.wind.speed,
      uvi: 0,
      sunrise: currentRaw.sys.sunrise, // Placeholder as 2.5 forecast doesn't give daily sunrise
      sunset: currentRaw.sys.sunset,
      clouds: d.clouds.all,
    })),
    airQuality,
  };
}

export async function searchCities(query: string): Promise<{ name: string; lat: number; lon: number; country: string; state?: string }[]> {
  if (!API_KEY) return [];
  const res = await fetch(`${GEO_URL}/direct?q=${query}&limit=5&appid=${API_KEY}`);
  if (!res.ok) return [];
  return res.json();
}
