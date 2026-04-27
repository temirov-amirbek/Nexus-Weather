import React from 'react';
import { useTranslation } from 'react-i18next';
import { WeatherData } from '../types/weather';
import { formatDate, cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Cloud, Sun, CloudRain, Snowflake, Zap, CloudDrizzle, CloudFog } from 'lucide-react';

interface ForecastProps {
  data: WeatherData;
  onDaySelect: (day: any) => void;
}

const getIcon = (icon: string) => {
  const size = 32;
  const props = { size, className: "text-white" };
  if (icon.startsWith('01')) return <Sun {...props} className="text-yellow-300" />;
  if (icon.startsWith('02') || icon.startsWith('03') || icon.startsWith('04')) return <Cloud {...props} />;
  if (icon.startsWith('09')) return <CloudDrizzle {...props} />;
  if (icon.startsWith('10')) return <CloudRain {...props} />;
  if (icon.startsWith('11')) return <Zap {...props} />;
  if (icon.startsWith('13')) return <Snowflake {...props} />;
  if (icon.startsWith('50')) return <CloudFog {...props} />;
  return <Cloud {...props} />;
};

export const Forecast: React.FC<ForecastProps> = ({ data, onDaySelect }) => {
  const { t, i18n } = useTranslation();

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-4 px-2">
        <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">{t('forecast15')}</h3>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
        {data.daily.map((day, idx) => (
          <motion.button
            key={day.dt}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onDaySelect(day)}
            className={cn(
              "flex-shrink-0 min-w-[140px] rounded-[24px] p-6 flex flex-col items-center gap-4 transition-all duration-300 group shadow-lg",
              idx === 0 
                ? "bg-indigo-600/30 border-2 border-indigo-500/50" 
                : "bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95"
            )}
          >
            <span className={cn(
              "text-[10px] font-black uppercase tracking-widest",
              idx === 0 ? "text-indigo-400" : "text-white/40"
            )}>
              {idx === 0 ? 'Bugun' : formatDate(day.dt, i18n.language)}
            </span>
            
            <div className="group-hover:scale-110 transition-transform duration-500 drop-shadow-xl">
              {getIcon(day.icon)}
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-black text-white">{day.temp.max}°</p>
              <p className="text-xs font-bold text-white/30 uppercase mt-0.5">{day.temp.min}°</p>
            </div>

            {day.pop > 0 && (
              <span className="text-[9px] font-black bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full uppercase tracking-tighter">
                {day.pop}%
              </span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
