import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './i18n/index';
import { useWeatherStore } from './store/useWeatherStore';
import { getWeatherData } from './services/weatherApi';
import { WeatherBackground } from './components/WeatherBackground';
import { Navbar } from './components/Navbar';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { DayDetails } from './components/DayDetails';
import { Loader } from './components/Loader';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, WifiOff } from 'lucide-react';
import { cn } from './lib/utils';

// Default: Tashkent coordinates
const DEFAULT_COORDS = { lat: 41.2995, lon: 69.2401 };

export default function App() {
  const { t, i18n } = useTranslation();
  const { 
    weatherData, setWeatherData, 
    isLoading, setIsLoading, 
    error, setError,
    theme, language,
    addRecentCity,
    recentCities
  } = useWeatherStore();

  const [selectedDay, setSelectedDay] = useState<any | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const fetchWeather = async (lat: number, lon: number, cityName?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getWeatherData(lat, lon, language);
      if (cityName) data.city = cityName;
      setWeatherData(data);
      if (cityName) addRecentCity(cityName);
    } catch (err: any) {
      setError(err.message || t('errorLoading'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!weatherData) {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            fetchWeather(position.coords.latitude, position.coords.longitude);
          },
          () => {
            fetchWeather(DEFAULT_COORDS.lat, DEFAULT_COORDS.lon, 'Tashkent');
          }
        );
      } else {
        fetchWeather(DEFAULT_COORDS.lat, DEFAULT_COORDS.lon, 'Tashkent');
      }
    }
  }, []);

  // Update data when language changes
  useEffect(() => {
    if (weatherData) {
      fetchWeather(weatherData.coord.lat, weatherData.coord.lon, weatherData.city);
    }
  }, [language]);

  const handleDaySelect = (day: any) => {
    setSelectedDay(day);
  };

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-transparent transition-colors duration-500 overflow-x-hidden relative">
        <WeatherBackground 
          condition={weatherData?.current.condition || 'Default'} 
          icon={weatherData?.current.icon || '01d'}
        />
        
        <main className="max-w-7xl mx-auto pb-20 relative">
          <Navbar onSearch={(lat, lon, name) => fetchWeather(lat, lon, name)} />

          <div className="mt-8 px-4">
            {!isOnline && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/80 backdrop-blur-md text-white p-3 rounded-2xl mb-6 flex items-center justify-center gap-2"
              >
                <WifiOff className="w-5 h-5" />
                <span>{t('noInternet')}</span>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-yellow-500/80 backdrop-blur-md text-white p-4 rounded-3xl mb-6 flex items-center gap-3"
              >
                <AlertCircle className="w-6 h-6 flex-shrink-0" />
                <p className="font-medium">{error}</p>
              </motion.div>
            )}

            {isLoading ? (
              <Loader />
            ) : weatherData ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col lg:flex-row gap-8 p-8"
              >
                {/* Left Column */}
                <div className="flex-[1.2] flex flex-col gap-8">
                  <CurrentWeather data={weatherData} />

                  <div className="bg-white/5 rounded-[32px] p-8 border border-white/10 backdrop-blur-sm shadow-xl">
                    <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-6">
                      {t('appName')} Tafsilotlari
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <DetailBox label={t('uvIndex')} value={weatherData.current.uvi.toString()} color="text-orange-400" />
                      <DetailBox label={t('visibility')} value={`${weatherData.current.visibility} ${t('unit_km')}`} />
                      <DetailBox label={t('sunrise')} value={formatTime(weatherData.current.sunrise, language)} />
                      <DetailBox label={t('sunset')} value={formatTime(weatherData.current.sunset, language)} />
                      {weatherData.airQuality && (
                        <div className="bg-white/5 p-6 rounded-3xl col-span-1 sm:col-span-2 border border-white/5">
                          <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-2">{t('airQuality')}</p>
                          <p className="text-lg font-bold text-emerald-400">
                            {t(`aqi_${weatherData.airQuality.aqi}`)} (AQI {weatherData.airQuality.aqi})
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="flex-1 flex flex-col gap-8">
                  <Forecast data={weatherData} onDaySelect={handleDaySelect} />
                  
                  <div className="bg-white/5 rounded-[32px] p-8 border border-white/10 backdrop-blur-sm shadow-xl flex flex-col flex-1">
                    <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-8">{t('hourlyForecast')}</h3>
                    <div className="flex-1 flex gap-2 items-end pb-4 overflow-x-auto no-scrollbar">
                      {weatherData.hourly.map((h, i) => (
                        <div key={i} className="flex-1 min-w-[50px] flex flex-col items-center gap-3 group">
                          <span className="text-[10px] opacity-40 font-bold uppercase tracking-tighter">{formatTime(h.dt, language)}</span>
                          <div 
                            className="w-full bg-indigo-500/30 rounded-t-xl group-hover:bg-indigo-500 transition-all duration-300 shadow-[0_-4px_10px_rgba(99,102,241,0)] group-hover:shadow-[0_-4px_10px_rgba(99,102,241,0.5)]" 
                            style={{ height: `${(h.temp / Math.max(...weatherData.hourly.map(x => x.temp))) * 100}%`, minHeight: '10%' }}
                          />
                          <span className="text-xs font-black text-white">{h.temp}°</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </div>
        </main>

        <DayDetails
          data={weatherData}
          selectedDay={selectedDay}
          onClose={() => setSelectedDay(null)}
        />

        <AnimatePresence>
          {selectedDay && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDay(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 pointer-events-auto"
            />
          )}
        </AnimatePresence>

        <footer className="px-10 py-6 bg-black/40 text-[10px] flex flex-col sm:flex-row justify-between items-center text-white/30 border-t border-white/5 gap-4 relative z-10">
          <div className="flex flex-wrap gap-6 uppercase tracking-[0.2em] font-bold">
            <span className="opacity-100">{t('lastSearched')}: {recentCities.join(', ')}</span>
            <span>Tizim: Onlayn</span>
            <span>{t('appName')} v2.0</span>
          </div>
          <p className="uppercase tracking-[0.1em] font-medium text-center">© {new Date().getFullYear()} Nexus Digital Weather — Toshkent vaqti bilan {new Date().getHours()}:{new Date().getMinutes().toString().padStart(2, '0')}</p>
        </footer>
      </div>
    </div>
  );
}

const DetailBox: React.FC<{ label: string; value: string; color?: string }> = ({ label, value, color }) => (
  <div className="bg-white/5 p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
    <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">{label}</p>
    <p className={cn("text-xl font-bold text-white", color)}>{value}</p>
  </div>
);

function formatTime(ts: number, lang: string) {
  return new Intl.DateTimeFormat(lang, { hour: '2-digit', minute: '2-digit', hour12: false }).format(ts * 1000);
}
