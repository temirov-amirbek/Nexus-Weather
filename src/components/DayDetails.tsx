import React from 'react';
import { useTranslation } from 'react-i18next';
import { WeatherData, Language } from '../types/weather';
import { formatTime, formatDate } from '../lib/utils';
import { Sunrise, Sunset, Wind, Cloud, Droplets, Thermometer, Zap, ShieldAlert, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DayDetailsProps {
  data: WeatherData | null;
  selectedDay: any | null;
  onClose: () => void;
}

export const DayDetails: React.FC<DayDetailsProps> = ({ data, selectedDay, onClose }) => {
  const { t, i18n } = useTranslation();
  if (!data || !selectedDay) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        className="fixed inset-x-0 bottom-0 z-[60] bg-[#1e293b]/95 backdrop-blur-2xl rounded-t-[48px] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] p-10 max-h-[90vh] overflow-y-auto border-t border-white/10 text-white"
      >
        <div className="flex justify-between items-start mb-10">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tighter">
              {formatDate(selectedDay.dt, i18n.language)}
            </h2>
            <p className="text-xl text-white/40 font-medium tracking-tight mt-1 capitalize leading-none">
              {selectedDay.description}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group shadow-lg"
          >
            <X className="w-8 h-8 text-white group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <DetailCard
            icon={<Droplets className="w-6 h-6 text-indigo-400" />}
            label={t('rainChance')}
            value={`${selectedDay.pop}%`}
          />
          <DetailCard
            icon={<Wind className="w-6 h-6 text-indigo-400" />}
            label={t('windSpeed')}
            value={`${selectedDay.wind_speed} ${t('unit_m_s')}`}
          />
          <DetailCard
            icon={<Zap className="w-6 h-6 text-indigo-400" />}
            label={t('uvIndex')}
            value={selectedDay.uvi.toFixed(1)}
          />
          <DetailCard
            icon={<Cloud className="w-6 h-6 text-indigo-400" />}
            label={t('clouds')}
            value={`${selectedDay.clouds}%`}
          />
          <DetailCard
            icon={<Sunrise className="w-6 h-6 text-indigo-400" />}
            label={t('sunrise')}
            value={formatTime(selectedDay.sunrise, i18n.language)}
          />
          <DetailCard
            icon={<Sunset className="w-6 h-6 text-indigo-400" />}
            label={t('sunset')}
            value={formatTime(selectedDay.sunset, i18n.language)}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

const DetailCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="bg-white/5 p-6 rounded-[32px] flex items-center gap-6 border border-white/5 hover:border-white/10 transition-all hover:scale-[1.02] transform group shadow-lg">
    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:shadow-xl transition-all">
      {icon}
    </div>
    <div>
      <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.2em] mb-1">{label}</p>
      <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
    </div>
  </div>
);
