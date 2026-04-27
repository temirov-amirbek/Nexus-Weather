export interface WeatherData {
  city: string;
  coord: { lat: number; lon: number };
  current: {
    temp: number;
    feels_like: number;
    description: string;
    icon: string;
    humidity: number;
    wind_speed: number;
    pressure: number;
    visibility: number;
    uvi: number;
    clouds: number;
    sunrise: number;
    sunset: number;
    condition: string;
  };
  hourly: {
    dt: number;
    temp: number;
    icon: string;
    pop: number;
  }[];
  daily: {
    dt: number;
    temp: { min: number; max: number };
    icon: string;
    description: string;
    pop: number;
    humidity: number;
    wind_speed: number;
    uvi: number;
    sunrise: number;
    sunset: number;
    clouds: number;
  }[];
  airQuality?: {
    aqi: number;
    pm2_5: number;
    pm10: number;
    no2: number;
    o3: number;
  };
}

export type Language = 'uz' | 'en' | 'ru';
export type Theme = 'light' | 'dark';
