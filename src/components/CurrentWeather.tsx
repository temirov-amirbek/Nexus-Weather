import React from 'react';
import { useTranslation } from 'react-i18next';
import { WeatherData } from '../types/weather';
import { Droplets, Wind, Gauge, Eye, Sun, Snowflake, CloudRain, Cloud, CloudFog, Zap, CloudDrizzle } from 'lucide-react';
import { motion } from 'motion/react';

interface CurrentWeatherProps {
  data: WeatherData;
}

const getIcon = (condition: string, size: number = 64) => {
  const props = { size, className: "text-white" };
  switch (condition) {
    case 'Clear': return <Sun {...props} className="text-yellow-300" />;
    case 'Clouds': return <Cloud {...props} />;
    case 'Rain': return <CloudRain {...props} />;
    case 'Drizzle': return <CloudDrizzle {...props} />;
    case 'Thunderstorm': return <Zap {...props} />;
    case 'Snow': return <Snowflake {...props} />;
    case 'Mist':
    case 'Smoke':
    case 'Haze':
    case 'Dust':
    case 'Fog':
    case 'Sand':
    case 'Ash': return <CloudFog {...props} />;
    default: return <Cloud {...props} />;
  }
};

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const { current } = data;

  const today = new Intl.DateTimeFormat(i18n.language, {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).format(new Date());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 rounded-[32px] p-8 border border-white/10 backdrop-blur-md relative overflow-hidden group shadow-2xl"
    >
      <div className="absolute top-0 right-0 p-8 transform group-hover:scale-110 transition-transform duration-700 opacity-20 pointer-events-none">
        {getIcon(current.condition, 160)}
      </div>

      <div className="flex flex-col relative z-10">
        <h2 className="text-4xl font-bold tracking-tight text-white mb-1 uppercase">{data.city}</h2>
        <p className="text-white/40 mb-10 font-medium tracking-widest text-sm uppercase">{today}</p>
        
        <div className="flex items-center gap-6 mb-12">
          <span className="text-9xl font-extrabold tracking-tighter text-white drop-shadow-2xl">
            {current.temp}°
          </span>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-indigo-400 capitalize tracking-tight">
              {current.description}
            </span>
            <span className="text-sm font-bold text-white/40 uppercase tracking-widest mt-1">
              {t('feelsLike')}: {current.feels_like}°C
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
          <div className="flex flex-col">
            <span className="text-[10px] text-white/40 uppercase font-black tracking-[0.2em] mb-2">{t('humidity')}</span>
            <span className="text-2xl font-bold text-white">{current.humidity}%</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-white/40 uppercase font-black tracking-[0.2em] mb-2">{t('windSpeed')}</span>
            <span className="text-2xl font-bold text-white whitespace-nowrap">{current.wind_speed} {t('unit_m_s')}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-white/40 uppercase font-black tracking-[0.2em] mb-2">{t('pressure')}</span>
            <span className="text-2xl font-bold text-white">{current.pressure}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
