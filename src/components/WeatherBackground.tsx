import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface WeatherBackgroundProps {
  condition: string;
  icon: string;
}

const backgrounds: Record<string, { day: string; night: string }> = {
  Clear: {
    day: 'from-blue-400 via-blue-500 to-indigo-600',
    night: 'from-slate-900 via-indigo-950 to-blue-900'
  },
  Clouds: {
    day: 'from-blue-400 via-slate-400 to-slate-500',
    night: 'from-slate-900 via-slate-800 to-indigo-950'
  },
  Rain: {
    day: 'from-blue-600 via-blue-800 to-slate-700',
    night: 'from-slate-950 via-slate-900 to-blue-950'
  },
  Drizzle: {
    day: 'from-blue-500 via-blue-600 to-slate-600',
    night: 'from-slate-900 via-slate-800 to-blue-950'
  },
  Thunderstorm: {
    day: 'from-indigo-700 via-purple-700 to-slate-900',
    night: 'from-slate-950 via-purple-950 to-slate-900'
  },
  Snow: {
    day: 'from-blue-100 via-blue-200 to-slate-300',
    night: 'from-slate-900 via-blue-900 to-slate-800'
  },
  Default: {
    day: 'from-blue-500 via-indigo-500 to-purple-600',
    night: 'from-slate-900 via-slate-900 to-slate-950'
  }
};

export const WeatherBackground: React.FC<WeatherBackgroundProps> = ({ condition, icon }) => {
  const isNight = icon.endsWith('n');
  const bgSet = backgrounds[condition] || backgrounds.Default;
  const gradient = isNight ? bgSet.night : bgSet.day;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${condition}-${isNight ? 'night' : 'day'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className={`absolute inset-0 bg-gradient-to-br transition-all duration-1000 ${gradient}`}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-[#0f172a]/20 backdrop-blur-[1px]" />
    </div>
  );
};
