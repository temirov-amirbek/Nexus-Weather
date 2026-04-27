import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  uz: {
    translation: {
      appName: 'Nexus Digital Weather',
      searchCity: 'Shahar qidirish...',
      feelsLike: 'His qilinishi',
      humidity: 'Namlik',
      windSpeed: 'Shamal tezligi',
      pressure: 'Bosim',
      visibility: 'Ko\'rinish',
      uvIndex: 'UV indeks',
      sunrise: 'Quyosh chiqishi',
      sunset: 'Quyosh botishi',
      clouds: 'Bulutlar',
      rainChance: 'Yomg\'ir ehtimoli',
      forecast15: '15 kunlik prognoz',
      hourlyForecast: 'Soatlik prognoz',
      airQuality: 'Havo sifati',
      aqi: 'AQI',
      tashkent: 'Toshkent',
      errorLoading: 'Ma\'lumot yuklanmadi',
      noInternet: 'Internet bilan bog\'lanish yo\'q',
      allowLocation: 'Iltimos, joylashuvga ruxsat bering',
      loading: 'Yuklanmoqda...',
      lastSearched: 'Oxirgi qidirilganlar',
      unit_m_s: 'm/s',
      unit_hPa: 'hPa',
      unit_km: 'km',
      aqi_1: 'A\'lo',
      aqi_2: 'Yaxshi',
      aqi_3: 'O\'rtacha',
      aqi_4: 'Yomon',
      aqi_5: 'Juda yomon',
    }
  },
  en: {
    translation: {
      appName: 'Nexus Digital Weather',
      searchCity: 'Search city...',
      feelsLike: 'Feels like',
      humidity: 'Humidity',
      windSpeed: 'Wind speed',
      pressure: 'Pressure',
      visibility: 'Visibility',
      uvIndex: 'UV index',
      sunrise: 'Sunrise',
      sunset: 'Sunset',
      clouds: 'Clouds',
      rainChance: 'Rain chance',
      forecast15: '15-day forecast',
      hourlyForecast: 'Hourly forecast',
      airQuality: 'Air Quality',
      aqi: 'AQI',
      tashkent: 'Toshkent',
      errorLoading: 'Failed to load data',
      noInternet: 'No internet connection',
      allowLocation: 'Please allow geolocation',
      loading: 'Loading...',
      lastSearched: 'Recent searches',
      unit_m_s: 'm/s',
      unit_hPa: 'hPa',
      unit_km: 'km',
      aqi_1: 'Excellent',
      aqi_2: 'Good',
      aqi_3: 'Fair',
      aqi_4: 'Poor',
      aqi_5: 'Very Poor',
    }
  },
  ru: {
    translation: {
      appName: 'Nexus Digital Weather',
      searchCity: 'Поиск города...',
      feelsLike: 'Ощущается как',
      humidity: 'Влажность',
      windSpeed: 'Скорость ветра',
      pressure: 'Давление',
      visibility: 'Видимость',
      uvIndex: 'УФ-индекс',
      sunrise: 'Восход',
      sunset: 'Закат',
      clouds: 'Облачность',
      rainChance: 'Вероятность дождя',
      forecast15: 'Прогноз на 15 дней',
      hourlyForecast: 'Почасовой прогноз',
      airQuality: 'Качество воздуха',
      aqi: 'Индекс качества воздуха',
      tashkent: 'Ташкент',
      errorLoading: 'Ошибка загрузки данных',
      noInternet: 'Нет соединения с интернетом',
      allowLocation: 'Пожалуйста, разрешите доступ к геопозиции',
      loading: 'Загрузка...',
      lastSearched: 'Последние поиски',
      unit_m_s: 'м/с',
      unit_hPa: 'гПа',
      unit_km: 'км',
      aqi_1: 'Отлично',
      aqi_2: 'Хорошо',
      aqi_3: 'Средне',
      aqi_4: 'Плохо',
      aqi_5: 'Очень плохо',
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'uz',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    }
  });

export default i18n;
